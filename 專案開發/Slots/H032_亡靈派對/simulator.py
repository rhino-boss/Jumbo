"""H032 亡靈派對 (Calavera Party) simulator.

盤面 5x4、1024 Ways、Cascade（消除後原地補牌，2026-11-25 起；原為重力掉落）；黃底（金色符號，出現軸依 Config；2026-11-17 起為 R2~R5，不帶倍數）中獎時變成 WW，
原格沒有框就留下新框（初始倍數依該表 Yellow_Value_Weight 抽：1/2/3/5/10/20/30/50/100）；框留在格子上，每一段連消全盤所有框 +1（本消新留的框從下一消起才 +1）；
每一消得分 ×（1 ＋ 消除前的框倍數總和），算完分才更新框（2026-11-11 規則改版）。
FG 開場沒有框、框整場保留到 FG 結束（BG 每轉清空）；每場 FG 依 FG 隱性控制（Good Spin Slots、Retrigger Boost、Dead Streak、
Frame Tier）決定抽表權重。玩法定義見 ``game_rule.md``；執行參數一律來自 Config，不在本程式內重複維護輪帶、權重、
Paytable 或 Feature 參數。

Runner、BATCH_RUNS、Console 欄位與 Excel 報表版面依 ``專案需知/開發規範/模擬程式規範.md``。
"""

from __future__ import annotations

import argparse
import bisect
import json
import math
import os
import random
import re
import sys
import time
from collections import Counter
from concurrent.futures import ProcessPoolExecutor
from dataclasses import dataclass, field
from datetime import datetime
from pathlib import Path
from typing import Any

import numpy as np
import pandas as pd

# 2026-12-02 熱迴圈改 numba（使用者要求，同 H026／H050）；不開編譯快取（多程序／對拍時模組名不同，快取會對不上），每個程序各自編譯約 20～30 秒。
# H032_ENGINE=python 改用純 Python 版（CalaveraParty，對拍用，結果逐局相同）；沒有 numba 時自動退回純 Python。
os.environ.setdefault("NUMBA_CACHE_DIR", os.path.join(os.environ.get("TEMP") or os.environ.get("TMPDIR") or "/tmp", "h032_numba_cache"))
ENGINE = os.environ.get("H032_ENGINE", "numba").strip().lower()
try:
    if ENGINE == "python":
        raise ImportError
    from numba import njit
    HAS_NUMBA = True
except ImportError:
    HAS_NUMBA = False

    def njit(*args, **kwargs):   # 退回純 Python 的替身裝飾器
        if args and callable(args[0]):
            return args[0]
        return lambda func: func

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace", line_buffering=True)

# ===== User Settings =====

CONFIG_FILE = "config_01A.js"   # 一個市場一份 config：config_<產線><系列>.js（base＋tiers，模擬程式規範 §2.1）
CONFIG_TIER = "AUTO"   # AUTO＝依押注檔位自動選層級（模擬程式規範 §1.2.3）；明寫層級代號（97A_Bet1／97A_Bet2／97A_Bet300）即 override
# 檔位對應表（2026-11-26 改新分級，天花板說明 §1.1）：老手 小 Bet <= $1 → 97A_Bet1、中 Bet $1 < x <= $300 → 97A_Bet2、大 Bet > $300 → 97A_Bet300（2026-11-26 層級代號改名，原 94A／92A／92A_Bet100）；
# 小 Bet：NB／EB 用實際押注判；大 Bet：一律用基礎押注判（對齊 SPS isHighBet()，2026-10-27）；BF 皆用基礎押注。Newbie 各版共用 → 固定 97A_Bet2。最大押注 $5000。
RTP_SERIES = os.environ.get("H032_RTP_SERIES", "")   # A／B 版（2026-10-27 加 B 版）：有設（或 --series）時改用 config_01<系列>.js；空白＝照 config_file
TIER_CODE = {"small_bet": "97{s}_Bet1", "medium_bet": "97{s}_Bet2", "big_bet": "97{s}_Bet300"}   # {s}＝config 的 series
NEWBIE_TIER = "97{s}_Bet2"
TOTAL_ROUNDS = 100_000
BASE_BET_SETTING = 1.0
BET_MODE = 0  # 0 = Normal Bet, 1 = Extra Bet, 2 = Buy Feature, 3 = Super Feature
CARD_SYSTEM_ENABLED = False
CARD_SYSTEM_IS_NEWBIE = False

RUN_ALL_COMBINATIONS = True
BATCH_RUNS = [
    # --- 階段 7：小場次 Debug ---
    {"config_file": "config_01A.js", "tier": "AUTO", "bet_mode": 0,
     "total_rounds": 10**5, "card_system_enabled": False, "card_system_is_newbie": False, "base_bet": 1.0},
    # --- 階段 8：自然機率正式報表（卡片權重校準用）---
    # 2026-12-02 起熱迴圈改 numba（見檔頭 ENGINE）；場次依模擬程式規範 §1.2.2（NB／EB 1e9、BF／SF 1e8）
    # {"config_file": "config_01A.js", "tier": "AUTO", "bet_mode": 0,
    #  "total_rounds": 10**8, "card_system_enabled": False, "card_system_is_newbie": False, "base_bet": 1.0},
    # {"config_file": "config_01A.js", "tier": "AUTO", "bet_mode": 2,
    #  "total_rounds": 10**7, "card_system_enabled": False, "card_system_is_newbie": False, "base_bet": 1.0},
]
THREADS = max(1, min(12, os.cpu_count() or 1))   # 多程序；本機 i7-12700H 20 執行緒
OUTPUT_REPORT = True
SHOW_CONSOLE_SUMMARY = True
RUN_SINGLE_SPIN_DEBUG = False
DEBUG_ROUNDS = 1
CARD_RETRY_LIMIT = 10_000
JACKPOT_ENABLED = True                 # OP 彩金總開關（config 有 jackpot 區塊才生效）；False＝全部只算 Game RTP
JACKPOT_ACTIVE = JACKPOT_ENABLED       # 本批是否模擬彩金（規範 §1.2.4）：預設 Card-On 正式模擬開、Card-Off 自然機率／SCR 關；BATCH_RUNS 的 "jackpot" 或 --jackpot 可覆寫
RNG_SEED = 45_045

COIN_BASE = 100.0                      # Credit 基準，與 Overview!A7 一致
MODE_NORMALBET = 0
MODE_EXTRABET = 1                      # Extra Bet（2026-11-12）：押注 2 倍、玩法同 NB，FG 週期由卡組 eb_base_game／eb_free_game 控制（NB 的 1/5）
MODE_FEATUREBUY = 2
MODE_SUPERFEATURE = 3                  # Super Feature（2026-11-12）：300 倍購買，FG 改用 sf_* 表（金色符號留下的框必定有倍數；2026-11-18 起至少 5X）
SUPPORTED_BET_MODES = (MODE_NORMALBET, MODE_EXTRABET, MODE_FEATUREBUY, MODE_SUPERFEATURE)
BUY_MODES = (MODE_FEATUREBUY, MODE_SUPERFEATURE)
MODE_KEY = {MODE_NORMALBET: "normal", MODE_EXTRABET: "extra_bet", MODE_FEATUREBUY: "buy_feature", MODE_SUPERFEATURE: "super_feature"}

WW = 0                                 # 實際值由 config 的 wild_ids／scatter_id／symbol_names 決定（bind_symbols）
C1 = 1
SCORE_SYMBOLS = tuple(range(2, 10))


def bind_symbols(cfg: dict) -> None:
    """符號 ID 一律取自 config（2026-11-17 起 C1＝1、其餘依序），程式不寫死。"""
    global WW, C1, SCORE_SYMBOLS
    WW = int(cfg["wild_ids"][0])
    C1 = int(cfg["scatter_id"])
    SCORE_SYMBOLS = tuple(sorted(int(k) for k in cfg["symbol_names"] if int(k) not in (WW, C1)))
EMPTY = -1

YELLOW_RATE_SCALE = 100_000            # Yellow_Rate／Yellow_Drop_Rate 單位：/100,000
BIG_FRAME_TOTAL = 10                   # 觀察指標：開局框總和 ≥ 10 視為「大框」
RETRIGGER_WATCH_SPINS = 2              # 觀察指標：retrigger 後幾局的得分

MULTIPLIER_THRESHOLDS = (
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 35, 40, 45, 50,
    60, 70, 80, 90, 100, 120, 140, 160, 180, 200, 250, 300, 350, 400, 450,
    500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000,
    2000, 3000, 4000, 5000, 6000, 7000, 8000, 9000, 10000,
    20000, 30000, 40000, 50000, 60000, 70000, 80000, 90000, 100000, 9999999,
)

CFG: dict[str, Any] = {}
CFG_RTP: dict[str, Any] = {}


# ===== Config =====

def _env_bool(name: str, default: bool) -> bool:
    value = os.environ.get(name)
    if value is None:
        return default
    return value.strip().lower() in {"1", "true", "yes", "on"}


def resolve_base_dir() -> Path:
    base = Path(__file__).resolve().parent
    if not (base / CONFIG_FILE).exists():
        raise FileNotFoundError(f"找不到 {CONFIG_FILE}，請在 H032 專案資料夾執行。")
    return base


BASE_DIR = resolve_base_dir()


def load_js_config(path: Path) -> dict[str, Any]:
    text = path.read_text(encoding="utf-8")
    start = text.index("{")
    end = text.rindex("}") + 1
    return json.loads(text[start:end])


def _version_major(value: Any) -> str:
    return str(value).split(".")[0]


def validate_config_pair(natural: dict[str, Any], rtp: dict[str, Any] | None,
                         natural_name: str, rtp_name: str) -> None:
    if natural.get("game_id") != "H032":
        raise ValueError(f"{natural_name} 的 game_id 必須為 H032")
    version = str(natural.get("excel_version", ""))
    if not version.isdigit() or len(version) != 1:
        raise ValueError(f"{natural_name} 的 excel_version 必須為 1 碼，目前為 {version!r}")
    if rtp is None:
        return
    if not str(rtp.get("game_id", "")).startswith(str(natural.get("game_id"))):
        raise ValueError(f"{rtp_name} 的 game_id 不屬於 {natural.get('game_id')}")
    rtp_version = str(rtp.get("excel_version", ""))
    parts = rtp_version.split(".")
    if len(parts) != 4 or not all(p.isdigit() for p in parts):
        raise ValueError(f"{rtp_name} 的 excel_version 必須為 4 碼，目前為 {rtp_version!r}")
    if parts[0] != version:
        raise ValueError(
            f"{rtp_name} 的版本第 1 碼 {parts[0]} 必須等於基礎模型版本 {version}")


# ===== 遊戲核心 =====

@dataclass
class Reel:
    symbols: list[int]
    cumulative: list[float]
    total: float

    def stop(self, rng: random.Random) -> int:
        position = rng.random() * self.total
        return min(bisect.bisect_right(self.cumulative, position), len(self.cumulative) - 1)

    def window(self, rng: random.Random, size: int) -> list[int]:
        start = self.stop(rng)
        length = len(self.symbols)
        return [self.symbols[(start + offset) % length] for offset in range(size)]


@dataclass
class Table:
    reels: list[Reel]
    drop_values: list[list[int]]
    drop_cumulative: list[list[float]]
    drop_total: list[float]
    yellow_rate: list[float]                 # 初始盤面每格成為黃底的機率（各軸）
    yellow_drop_rate: list[float]            # 補牌符號成為黃底的機率（各軸）
    yellow_values: list[int]
    yellow_cumulative: list[float]
    yellow_total: float
    yellow_symbol_factor: dict[int, float]   # 各符號係數（1.0＝軸機率）


def _cumulative(weights: list[float]) -> tuple[list[float], float]:
    out, running = [], 0.0
    for weight in weights:
        running += max(0.0, float(weight))
        out.append(running)
    return out, running


def _pick(rng: random.Random, values: list[Any], cumulative: list[float], total: float) -> Any:
    if total <= 0:
        raise ValueError("權重總和必須大於 0")
    position = rng.random() * total
    return values[min(bisect.bisect_right(cumulative, position), len(values) - 1)]


def prepare_table(raw: dict[str, Any]) -> Table:
    reels = []
    for symbols, weights in zip(raw["reels"], raw["symbol_weight"]):
        cumulative, total = _cumulative(weights)
        reels.append(Reel(list(map(int, symbols)), cumulative, total))

    drop_values, drop_cumulative, drop_total = [], [], []
    drop = {int(k): v for k, v in raw["drop_weight"].items()}
    for reel in range(5):
        values = [sid for sid in sorted(drop) if float(drop[sid][reel]) > 0]
        cumulative, total = _cumulative([float(drop[sid][reel]) for sid in values])
        drop_values.append(values)
        drop_cumulative.append(cumulative)
        drop_total.append(total)

    yw = raw.get("yellow_value_weight") or {"1": 1}   # 2026-11-20 起新框倍數權重改放 config.yellow_value（Parameter），表內沒有時只是佔位
    y_values = sorted(int(k) for k in yw)
    y_cumulative, y_total = _cumulative([float(yw[str(v)]) for v in y_values])
    return Table(reels, drop_values, drop_cumulative, drop_total,
                 [float(v) / YELLOW_RATE_SCALE for v in raw["yellow_rate"]],
                 [float(v) / YELLOW_RATE_SCALE for v in raw["yellow_drop_rate"]],
                 y_values, y_cumulative, y_total,
                 {int(k): float(v) / 100.0 for k, v in raw["yellow_symbol_weight"].items()})


@dataclass
class SpinResult:
    pay: float = 0.0
    scatter_count: int = 0
    cascades: int = 0
    yellow_seen: bool = False                    # 初始或補牌出現過黃底
    yellow_used: int = 0                         # 中獎留框、變 WILD 的黃底顆數
    yellow_values: Counter = field(default_factory=Counter)   # 被使用黃底的倍數分布
    peak_frame: int = 0                          # 本轉框倍數總和的最大值
    end_frame: int = 0
    max_mult: int = 1                            # 本轉計分用過的最大框總和
    symbol_hits: Counter = field(default_factory=Counter)
    symbol_pay: Counter = field(default_factory=Counter)
    symbol_length_hits: Counter = field(default_factory=Counter)
    symbol_length_pay: Counter = field(default_factory=Counter)
    initial_symbols: Counter = field(default_factory=Counter)
    drop_symbols: Counter = field(default_factory=Counter)
    initial_board: list[list[int]] = field(default_factory=list)
    final_board: list[list[int]] = field(default_factory=list)


@dataclass
class RoundResult:
    pay_bg: float = 0.0
    pay_fg: float = 0.0
    fg_triggered: bool = False
    fg_spins: int = 0
    retriggers: int = 0
    cascades_bg: int = 0
    cascades_fg: int = 0
    capped: bool = False
    bg_hit_spins: int = 0
    fg_hit_spins: int = 0
    bg_yellow_seen: int = 0
    fg_yellow_seen: int = 0
    bg_yellow_used: int = 0
    fg_yellow_used: int = 0
    yellow_values: Counter = field(default_factory=Counter)
    bg_peak_frame: int = 0
    fg_end_frame: int = 0                         # FG 結束時框總和
    max_mult: int = 1
    special_symbol_cnt: int = 0
    bg_trigger_fg_cnt: int = 0
    bg_trigger_fg_pay: float = 0.0
    bg_cascade_count: int = 0
    combo_fg: Counter = field(default_factory=Counter)
    # FG 隱性控制觀察（同一份統計輸出到 Console 與報表）
    fg_index_spins: Counter = field(default_factory=Counter)   # 第 i 局（1 起算）
    fg_index_hits: Counter = field(default_factory=Counter)
    fg_index_pay: Counter = field(default_factory=Counter)
    fg_rule_spins: Counter = field(default_factory=Counter)    # 本局採用的規則
    fg_rule_hits: Counter = field(default_factory=Counter)
    fg_rule_pay: Counter = field(default_factory=Counter)
    fg_table_spins: Counter = field(default_factory=Counter)
    fg_bigframe_spins: int = 0                    # 開局框總和 ≥ BIG_FRAME_TOTAL 的局
    fg_bigframe_dead: int = 0
    fg_dead_runs: Counter = field(default_factory=Counter)     # 連續未中的長度分布
    fg_post_retrigger_spins: int = 0              # retrigger 後 RETRIGGER_WATCH_SPINS 局內
    fg_post_retrigger_hits: int = 0
    fg_post_retrigger_pay: float = 0.0
    symbol_hits: Counter = field(default_factory=Counter)
    symbol_pay: Counter = field(default_factory=Counter)
    bg_symbol_length_hits: Counter = field(default_factory=Counter)
    fg_symbol_length_hits: Counter = field(default_factory=Counter)
    bg_symbol_length_pay: Counter = field(default_factory=Counter)
    fg_symbol_length_pay: Counter = field(default_factory=Counter)
    bg_initial_symbols: Counter = field(default_factory=Counter)
    bg_drop_symbols: Counter = field(default_factory=Counter)
    fg_initial_symbols: Counter = field(default_factory=Counter)
    fg_drop_symbols: Counter = field(default_factory=Counter)

    pay_jp: float = 0.0                           # OP 彩金（Link），不算進 Game RTP、不受 Max Win 截斷
    jp_hits: list = field(default_factory=list)   # 本局中的彩金（0 GRAND／1 MAJOR／2 MINOR／3 MINI，可能不只一個），(k, 獎金)
    jp_events: int = 0                            # 本局彩金判定次數＝出現 C1 的轉數（BG／進場盤＋FG 各轉，同 SCR 口徑）

    @property
    def pay(self) -> float:
        return self.pay_bg + self.pay_fg


def _grid(value: int = 0) -> list[list[int]]:
    return [[value] * 4 for _ in range(5)]


def _frame_sum(frames: list[list[int]]) -> int:
    return sum(sum(column) for column in frames)


class CalaveraParty:
    """H032 遊戲核心。單一實例持有自己的 RNG，供單一 Worker 使用。"""

    def __init__(self, config: dict[str, Any], rtp_config: dict[str, Any] | None,
                 seed: int, bet_amount: float, card_enabled: bool, newbie: bool):
        self.config = config
        self.rtp_config = rtp_config or {}
        self.rng = random.Random(seed)
        self.bet = bet_amount
        self.card_enabled = bool(card_enabled and (self.rtp_config.get("card_system") or {}).get("enabled"))
        self.profile = "newbie" if newbie else "oldhand"
        # OP 彩金（2026-11-17）：參數讀 config_01A.js 各層級的 jackpot（數學模型 OP Jackpot 頁，JP0100 第 28 組）
        self.jp = (self.rtp_config.get("jackpot") or config.get("jackpot") or {}) if JACKPOT_ACTIVE else {}
        self.jp_on = bool(self.jp.get("enabled"))
        if self.jp_on:
            self.jp_pool = [float(v) for v in self.jp["seed"]]
        self.tables = {name: prepare_table(raw) for name, raw in config["tables"].items()}
        # 新框倍數權重（Parameter，2026-11-20）：BG／BG 觸發表／FG／SF 各一組；FG、SF 最後五把（剩餘場數 5～1，含當把）各一組
        yv = config.get("yellow_value") or {}

        def _vw(w):
            vals = sorted(int(k) for k in w)
            return (vals, *_cumulative([float(w[str(v)]) for v in vals]))
        self.value_sets = {k: _vw(yv[k]) for k in ("bg", "bg_trigger", "fg", "sf") if k in yv}
        self.value_last = {k: {int(n): _vw(w) for n, w in yv.get(k + "_last", {}).items()} for k in ("fg", "sf")}
        self.value_trigger_tables = set(yv.get("bg_trigger_tables", []))
        self._value = None        # 這一轉用的倍數權重（None＝沿用輪帶表內的 yellow_value_weight，舊版 config）
        self._fg_left = 0         # FG 這一把的剩餘場數（含當把）
        self.pays = {int(k): v for k, v in config["pays"].items()}
        self.max_fs = int(config["max_free_spins"])
        self.fs_retrigger = int(config["free_spins_retrigger"])
        self.min_scatter = int(config["min_scatter"])
        self.weights = {group: (list(w), *_cumulative([float(w[n]) for n in w]))
                        for group, w in config["table_weight"].items()}
        self.good_slots = config["fg_good_slots"]
        self.boost_spins = int(config["retrigger_boost"]["spins"])
        self.frame_tiers = config["fg_frame_tier_weight"]
        self.dead_tiers = config["fg_dead_streak_weight"]
        self.priority = list(config["fg_weight_priority"])
        # Max Win 由卡片系統的倍率上限決定；Card System Off 時不套上限
        self.max_win = self._card_multiplier_cap()
        self.fs_table = {int(k): v for k, v in config["free_spins"].items()}
        self.retry_total = 0
        self.retry_limit_exceeded = 0
        self.retry_limit_bg_range = 0
        self.retry_limit_bg_freegame = 0
        self.retry_limit_fg = 0
        self.card_draws: Counter = Counter()
        # 天花板（天花板說明 §1.1 新配置，2026-12-02）：單把 BG 派彩／單場 FG 派彩超過金額上限就重骰，等於上限可接受。
        # 金額上限在 config base 的 ceiling；驗算押注用該層級的 ceiling_bet（該層最大底注），倍數以底注為分母。
        # 只在 Card-On、結果要被接受時判定（卡片命中，或重抽到上限要用最後一次結果時），卡片重抽次數的算法不變。
        ceiling = self.rtp_config.get("ceiling") or {}
        ceiling_bet = float(self.rtp_config.get("ceiling_bet") or 0)
        self.ceiling_on = self.card_enabled and bool(ceiling) and ceiling_bet > 0
        self.ceiling_bg_x = float(ceiling.get("bg_pay_limit", 0)) / ceiling_bet if self.ceiling_on else math.inf
        self.ceiling_fg_x = float(ceiling.get("fg_pay_limit", 0)) / ceiling_bet if self.ceiling_on else math.inf
        self.ceiling_reroll_bg = 0
        self.ceiling_reroll_fg = 0
        self.bf_entry_win = 0   # BF／SF 進場盤有得分的次數（輪帶設計上必須為 0）

    def over_ceiling_bg(self, pay: float) -> bool:
        if pay / self.bet > self.ceiling_bg_x:
            self.ceiling_reroll_bg += 1
            return True
        return False

    def over_ceiling_fg(self, pay: float) -> bool:
        if pay / self.bet > self.ceiling_fg_x:
            self.ceiling_reroll_fg += 1
            return True
        return False

    def _profile_for(self, section: str) -> str:
        """新手沒有 BF／SF 表（數學模型規範 §2.2，2026-12-01）：新手購買時照該押注層級 oldhand 的卡組。"""
        return "oldhand" if section in ("buy_feature", "super_feature") else self.profile

    def _card_section_cap(self, section: str) -> float:
        """該 Profile 某卡組「最高有權重 range 卡」的上限；Card System Off 回傳無限大。"""
        if not self.card_enabled:
            return math.inf
        cards = ((self.rtp_config.get("card_system") or {}).get("profiles") or {}) \
            .get(self._profile_for(section), {}).get(section) or []
        caps = [float(c["max"]) for c in cards
                if str(c.get("type")) == "range" and float(c.get("weight", 0)) > 0 and "max" in c]
        return max(caps) if caps else math.inf

    def _card_multiplier_cap(self) -> float:
        """Max Win（單局上限）取 base_game／free_game 卡組最高有權重區間上限的較大者；BG Trigger Cap 由 base_game 卡組決定。"""
        self.bg_trigger_cap = self._card_section_cap("base_game")
        self.fg_cap = self._card_section_cap("free_game")
        self.bf_cap = self._card_section_cap("buy_feature")
        self.sf_cap = self._card_section_cap("super_feature")
        self.eb_trigger_cap = self._card_section_cap("eb_base_game")
        self.eb_fg_cap = self._card_section_cap("eb_free_game")
        self.trigger_cap = self.bg_trigger_cap
        return max(self.fg_cap, self.bg_trigger_cap)

    # --- 盤面 ---

    def _pick_table(self, group: str) -> str:
        names, cumulative, total = self.weights[group]
        return str(_pick(self.rng, names, cumulative, total))

    def _pick_from(self, weights: dict[str, Any]) -> str:
        names = list(weights)
        cumulative, total = _cumulative([float(weights[n]) for n in names])
        return str(_pick(self.rng, names, cumulative, total))

    def roll_yellow(self, table: Table, reel: int, symbol: int, refill: bool) -> int:
        """黃底只套在一般符號（不套 C1／WW）；機率＝該表該軸機率 × 符號係數，倍數依 Yellow_Value_Weight。"""
        if symbol in (WW, C1):
            return 0
        rate = (table.yellow_drop_rate if refill else table.yellow_rate)[reel] * table.yellow_symbol_factor.get(symbol, 0.0)
        if rate <= 0 or self.rng.random() >= rate:
            return 0
        if self._value is not None:
            return int(_pick(self.rng, *self._value))
        return int(_pick(self.rng, table.yellow_values, table.yellow_cumulative, table.yellow_total))

    def _value_for(self, table_name: str, free_game: bool):
        """這一轉的新框倍數權重：BG 依是否觸發表；FG／SF 依剩餘場數（最後五把各一組）。"""
        if not self.value_sets:
            return None
        if not free_game:
            return self.value_sets.get("bg_trigger" if table_name in self.value_trigger_tables else "bg")
        key = "sf" if table_name.startswith("sf_") else "fg"
        return self.value_last.get(key, {}).get(self._fg_left) or self.value_sets.get(key)

    def evaluate(self, symbols: list[list[int]]):
        """1024 Ways：WW 替代除 C1 外所有符號。回傳 (raw_pay, hit_positions, details)。"""
        total = 0.0
        hits: set[tuple[int, int]] = set()
        details: list[tuple[int, int, int, float]] = []
        for target in SCORE_SYMBOLS:
            counts: list[int] = []
            positions: list[list[tuple[int, int]]] = []
            for reel in range(5):
                matched = [(reel, row) for row, symbol in enumerate(symbols[reel]) if symbol == WW or symbol == target]
                if not matched:
                    break
                counts.append(len(matched))
                positions.append(matched)
            length = len(counts)
            if length < 3:
                continue
            ways = 1
            for count in counts:
                ways *= count
            raw = float(self.pays[target][length - 3]) * ways
            if raw <= 0:
                continue
            for group in positions:
                hits.update(group)
            total += raw
            details.append((target, length, ways, raw))
        return total, hits, details

    def spin(self, table_name: str, frames: list[list[int]], free_game: bool = False) -> SpinResult:
        """一轉（BG 局或一場 FG）。frames 由呼叫端傳入並就地更新（FG 整場保留、BG 每轉新的空盤）。

        game_rule §5：每一消先以「更新前」的框總和計分（乘數＝1＋框總和），再更新框
        （全盤所有框 +1；黃底在沒有框的格子消除時留下 1X 新框，新框本消不 +1）；黃底符號變 WW 不消除，其餘中獎符號消除後在原格補牌（2026-11-25 起，同幸運王牌）。
        """
        self._value = self._value_for(table_name, free_game)
        table = self.tables[table_name]
        symbols = [table.reels[reel].window(self.rng, 4) for reel in range(5)]
        yellow = [[self.roll_yellow(table, reel, symbols[reel][row], False) for row in range(4)] for reel in range(5)]
        result = SpinResult(initial_board=[reel[:] for reel in symbols])
        result.initial_symbols.update((reel, symbol) for reel, column in enumerate(symbols) for symbol in column)
        result.yellow_seen = any(any(column) for column in yellow)
        result.peak_frame = _frame_sum(frames)
        cap = self.max_win * self.bet
        while True:
            raw_pay, hits, details = self.evaluate(symbols)
            if raw_pay <= 0:
                break
            # 2026-11-10：先算分再更新框（對齊 DJ Boom Boom 封包實測）——乘數＝1＋本消「更新前」的框總和
            mult = 1 + _frame_sum(frames)
            # 2026-11-11 規則改版：每一段連消，全盤所有框 +1；
            # 黃底在沒有框的格子消除 → 留下新框（本消新留的框從下一消起才 +1）
            # 2026-11-12：新框帶初始倍數（1/2/3/5/10/20/30/50/100，依 Yellow_Value_Weight 隨機，對標 DJ Boom Boom）
            for reel in range(5):
                for row in range(4):
                    if frames[reel][row] > 0:
                        frames[reel][row] += 1
            for reel, row in hits:
                if yellow[reel][row] > 0 and frames[reel][row] == 0:
                    frames[reel][row] = yellow[reel][row]
            total_frame = _frame_sum(frames)
            gained = raw_pay * mult * self.bet
            result.pay += gained
            result.max_mult = max(result.max_mult, mult)
            result.cascades += 1
            for symbol, length, ways, symbol_raw in details:
                result.symbol_hits[symbol] += ways
                result.symbol_pay[symbol] += symbol_raw * mult * self.bet
                result.symbol_length_hits[(symbol, length)] += 1
                result.symbol_length_pay[(symbol, length)] += symbol_raw * mult * self.bet
            for reel, row in hits:
                if yellow[reel][row] > 0:
                    result.yellow_used += 1
                    result.yellow_values[yellow[reel][row]] += 1
                    yellow[reel][row] = 0
                    symbols[reel][row] = WW
                else:
                    symbols[reel][row] = EMPTY
            result.peak_frame = max(result.peak_frame, total_frame)
            # 2026-11-25 規則改版：原地補牌（同幸運王牌）——消掉的格子在原格補新符號，其餘符號（含黃底、WW、C1）不動；框留在原格
            for reel in range(5):
                if EMPTY not in symbols[reel]:
                    continue
                # 2026-11-12：該軸已有 C1 時補牌不補 C1（每軸最多一顆 C1）
                has_c1 = C1 in symbols[reel]
                for row in range(4):
                    if symbols[reel][row] != EMPTY:
                        continue
                    symbol = int(_pick(self.rng, table.drop_values[reel], table.drop_cumulative[reel], table.drop_total[reel]))
                    while has_c1 and symbol == C1:
                        symbol = int(_pick(self.rng, table.drop_values[reel], table.drop_cumulative[reel], table.drop_total[reel]))
                    has_c1 |= symbol == C1
                    symbols[reel][row] = symbol
                    yellow[reel][row] = self.roll_yellow(table, reel, symbol, True)
                    result.yellow_seen |= yellow[reel][row] > 0
                    result.drop_symbols[(reel, symbol)] += 1
            if result.pay >= cap:
                break
        result.scatter_count = sum(symbol == C1 for column in symbols for symbol in column)
        result.end_frame = _frame_sum(frames)
        result.final_board = [reel[:] for reel in symbols]
        return result

    # --- Card System ---

    def pick_card(self, section: str) -> dict[str, Any]:
        profile = self._profile_for(section)
        cards = self.rtp_config["card_system"]["profiles"][profile][section]
        weights = [float(card["weight"]) for card in cards]
        cumulative, total = _cumulative(weights)
        index = min(bisect.bisect_right(cumulative, self.rng.random() * total), len(cards) - 1)
        self.card_draws[(profile, section, index)] += 1
        return dict(cards[index])

    def card_matches(self, card: dict[str, Any], pay: float) -> bool:
        ratio = pay / self.bet
        return float(card["min"]) < ratio <= float(card["max"])

    # --- Round ---

    def natural_base_spin(self) -> SpinResult:
        return self.spin(self._pick_table("bg"), _grid(0))

    def card_spin(self, card: dict[str, Any]) -> SpinResult:
        want_fg = card.get("type") == "free_game"
        spin = None
        for _ in range(CARD_RETRY_LIMIT):
            spin = self.natural_base_spin()
            if want_fg:
                # 數學模型規範 §2.3：free_game 卡須同時滿足「觸發 FG」且 BG 得分 ≤ BG Trigger Cap，否則整把重骰
                if spin.scatter_count >= self.min_scatter and spin.pay / self.bet <= self.trigger_cap:
                    if not self.over_ceiling_bg(spin.pay):
                        return spin
                    continue
            elif spin.scatter_count < self.min_scatter and self.card_matches(card, spin.pay):
                if not self.over_ceiling_bg(spin.pay):
                    return spin
                continue
            self.retry_total += 1
        self.retry_limit_exceeded += 1
        if want_fg:
            self.retry_limit_bg_freegame += 1
        else:
            self.retry_limit_bg_range += 1
        while self.over_ceiling_bg(spin.pay):   # 重抽到上限用最後一次結果時，超過天花板仍要重骰
            spin = self.natural_base_spin()
        return spin

    def _draw_slot(self, slot: dict[str, Any], total: int, after: int = 0) -> set[int]:
        """依 FG Good Spin Slots 抽好局位置（1 起算）；只抽 after 之後的局。"""
        lo, hi = int(slot["from"]), int(slot["to"])
        if slot["anchor"] == "end":
            lo, hi = total - hi + 1, total - lo + 1
        candidates = [i for i in range(max(1, lo, after + 1), min(total, hi) + 1)]
        self.rng.shuffle(candidates)
        return set(candidates[:int(slot["count"])])

    @staticmethod
    def _tier(rows: list[dict[str, Any]], value: int) -> dict[str, Any] | None:
        for row in rows:
            if int(row["min"]) <= value <= int(row["max"]):
                return row["weights"]
        return None

    def _fg_weights(self, index: int, good: set[int], boost_left: int, dead: int, frame_total: int,
                    buy: bool) -> tuple[str, dict[str, Any] | str]:
        """FG 隱性控制：依 fg_weight_priority 取第一個成立的規則；回傳 (規則, 權重群組名或權重表)。"""
        for rule in self.priority:
            if rule == "good_slot" and index in good:
                return rule, "fg_good"            # BF／SF 的 FG 與 NB／EB 共用同一組權重（2026-11-17）
            if rule == "retrigger_boost" and boost_left > 0:
                return rule, "fg_retrigger_boost"
            if rule == "dead_streak":
                weights = self._tier(self.dead_tiers, dead)
                if weights:
                    return rule, weights
            if rule == "frame_tier":
                weights = self._tier(self.frame_tiers, frame_total)
                if weights:
                    return rule, weights
            if rule == "normal":
                return rule, "fg_normal"
        return "normal", "fg_normal"

    def free_session(self, initial_spins: int, budget: float, buy: bool = False, super_: bool = False) -> RoundResult:
        result = RoundResult(fg_triggered=True)
        frames = _grid(0)                         # game_rule §6：FG 開場沒有框（2026-11-11 起），框整場保留到結束
        total = min(int(initial_spins), self.max_fs)
        good: set[int] = set()
        for slot in self.good_slots:
            good |= self._draw_slot(slot, total)
        boost_left, dead, watch_left, index = 0, 0, 0, 0
        cap = self.max_win * self.bet
        while index < total:
            index += 1
            frame_total = _frame_sum(frames)
            rule, weights = self._fg_weights(index, good, boost_left, dead, frame_total, buy)
            table_name = self._pick_table(weights) if isinstance(weights, str) else self._pick_from(weights)
            if super_:   # SF：FG 隱性控制照舊選 fg_N，實際改轉同編號的 sf_N（另一組自然機率參數）
                table_name = "sf_" + table_name[3:]
            boost_left = max(0, boost_left - 1)
            # 剩餘場數（含這一把）：最後五把換新框倍數權重；再觸發之後的每一把一律用 Last 1（2026-11-20）
            self._fg_left = 1 if result.retriggers else total - index + 1
            spin = self.spin(table_name, frames, free_game=True)
            hit = spin.pay > 0
            result.pay_fg += spin.pay
            result.fg_spins += 1
            result.cascades_fg += spin.cascades
            result.fg_hit_spins += int(hit)
            result.fg_yellow_seen += int(spin.yellow_seen)
            result.fg_yellow_used += spin.yellow_used
            result.yellow_values.update(spin.yellow_values)
            result.max_mult = max(result.max_mult, spin.max_mult)
            result.special_symbol_cnt += int(spin.scatter_count > 0)
            result.combo_fg[min(spin.cascades, 5)] += 1
            result.fg_index_spins[index] += 1
            result.fg_index_hits[index] += int(hit)
            result.fg_index_pay[index] += spin.pay
            result.fg_rule_spins[rule] += 1
            result.fg_rule_hits[rule] += int(hit)
            result.fg_rule_pay[rule] += spin.pay
            result.fg_table_spins[table_name] += 1
            if frame_total >= BIG_FRAME_TOTAL:
                result.fg_bigframe_spins += 1
                result.fg_bigframe_dead += int(not hit)
            if watch_left > 0:
                watch_left -= 1
                result.fg_post_retrigger_spins += 1
                result.fg_post_retrigger_hits += int(hit)
                result.fg_post_retrigger_pay += spin.pay
            if hit:
                if dead:
                    result.fg_dead_runs[dead] += 1
                dead = 0
            else:
                dead += 1
            result.symbol_hits.update(spin.symbol_hits)
            result.symbol_pay.update(spin.symbol_pay)
            result.fg_symbol_length_hits.update(spin.symbol_length_hits)
            result.fg_symbol_length_pay.update(spin.symbol_length_pay)
            result.fg_initial_symbols.update(spin.initial_symbols)
            result.fg_drop_symbols.update(spin.drop_symbols)
            if budget + result.pay_fg >= cap:
                result.capped = True
                break
            if spin.scatter_count >= self.min_scatter and total < self.max_fs:
                add = min(self.fs_retrigger, self.max_fs - total)
                total += add
                result.retriggers += 1
                boost_left = self.boost_spins
                watch_left = RETRIGGER_WATCH_SPINS
                late = [slot for slot in self.good_slots if slot["anchor"] == "end"]
                for slot in late:                 # 新增的局數再抽一次尾段好局
                    good |= self._draw_slot(slot, total, after=index)
        if dead:
            result.fg_dead_runs[dead] += 1
        result.fg_end_frame = _frame_sum(frames)
        return result

    def card_feature(self, section: str, initial_spins: int, budget: float, buy: bool = False,
                     super_: bool = False) -> RoundResult:
        card = self.pick_card(section)
        result = None
        for _ in range(CARD_RETRY_LIMIT):
            result = self.free_session(initial_spins, budget, buy, super_)
            if self.card_matches(card, result.pay_fg):
                if not self.over_ceiling_fg(result.pay_fg):
                    return result
                continue
            self.retry_total += 1
        self.retry_limit_exceeded += 1
        self.retry_limit_fg += 1
        while self.over_ceiling_fg(result.pay_fg):   # 重抽到上限用最後一次結果時，超過天花板仍要重骰
            result = self.free_session(initial_spins, budget, buy, super_)
        return result

    @staticmethod
    def merge(target: RoundResult, source: RoundResult) -> None:
        for name in ("pay_fg", "fg_spins", "retriggers", "cascades_fg", "fg_hit_spins", "fg_yellow_seen", "fg_yellow_used",
                     "special_symbol_cnt", "fg_bigframe_spins", "fg_bigframe_dead", "fg_post_retrigger_spins",
                     "fg_post_retrigger_hits", "fg_post_retrigger_pay"):
            setattr(target, name, getattr(target, name) + getattr(source, name))
        target.fg_triggered |= source.fg_triggered
        target.capped |= source.capped
        target.max_mult = max(target.max_mult, source.max_mult)
        target.fg_end_frame = source.fg_end_frame
        for name in ("yellow_values", "combo_fg", "fg_index_spins", "fg_index_hits", "fg_index_pay", "fg_rule_spins",
                     "fg_rule_hits", "fg_rule_pay", "fg_table_spins", "fg_dead_runs", "symbol_hits", "symbol_pay",
                     "fg_symbol_length_hits", "fg_symbol_length_pay", "fg_initial_symbols", "fg_drop_symbols"):
            getattr(target, name).update(getattr(source, name))

    def round(self, bet_mode: int) -> RoundResult:
        eb = bet_mode == MODE_EXTRABET
        sec_bg, sec_fg = ("eb_base_game", "eb_free_game") if eb else ("base_game", "free_game")
        if self.card_enabled:   # Max Win 依模式取 buy／super 卡組上限，或 base_game／free_game（EB 用 eb_*）兩者上限的較大者
            if bet_mode in BUY_MODES:
                self.max_win = self.sf_cap if bet_mode == MODE_SUPERFEATURE else self.bf_cap
            else:
                self.max_win = max(self.eb_fg_cap, self.eb_trigger_cap) if eb else max(self.fg_cap, self.bg_trigger_cap)
            self.trigger_cap = self.eb_trigger_cap if eb else self.bg_trigger_cap
        if bet_mode in BUY_MODES:
            sup = bet_mode == MODE_SUPERFEATURE
            entry = self.tables[self.config["bet_modes"][MODE_KEY[bet_mode]]["entry_table"]]
            entry_symbols = [entry.reels[reel].window(self.rng, 4) for reel in range(5)]
            scatter = sum(symbol == C1 for column in entry_symbols for symbol in column)
            if scatter < self.min_scatter:
                raise RuntimeError("BF_Symbol 權重必須保證進場盤至少 3 顆 C1")
            # 進場盤照常判獎（數學模型規範 §2.8.1，2026-12-02）：不得分要靠 BF_Symbol 輪帶本身保證，不可跳過判獎
            entry_pay = self.evaluate(entry_symbols)[0] * self.bet
            if entry_pay > 0:
                self.bf_entry_win += 1
            spins = int(self.fs_table[min(scatter, max(self.fs_table))]["initial"])
            result = (self.card_feature(MODE_KEY[bet_mode], spins, 0.0, buy=True, super_=sup)
                      if self.card_enabled else self.free_session(spins, 0.0, buy=True, super_=sup))
            result.pay_bg += entry_pay
            result.special_symbol_cnt += 1   # 進場盤本身含 SC
            result.pay_fg = min(result.pay_fg, self.max_win * self.bet)
            self.jackpot(result, bet_mode)
            return result

        result = RoundResult()
        spin = self.card_spin(self.pick_card(sec_bg)) if self.card_enabled else self.natural_base_spin()
        result.pay_bg = spin.pay
        result.cascades_bg = spin.cascades
        result.bg_cascade_count = spin.cascades
        result.bg_hit_spins = int(spin.pay > 0)
        result.bg_yellow_seen = int(spin.yellow_seen)
        result.bg_yellow_used = spin.yellow_used
        result.yellow_values.update(spin.yellow_values)
        result.bg_peak_frame = spin.peak_frame
        result.max_mult = spin.max_mult
        result.special_symbol_cnt = int(spin.scatter_count > 0)
        result.symbol_hits.update(spin.symbol_hits)
        result.symbol_pay.update(spin.symbol_pay)
        result.bg_symbol_length_hits.update(spin.symbol_length_hits)
        result.bg_symbol_length_pay.update(spin.symbol_length_pay)
        result.bg_initial_symbols.update(spin.initial_symbols)
        result.bg_drop_symbols.update(spin.drop_symbols)

        if spin.scatter_count >= self.min_scatter:
            result.bg_trigger_fg_cnt = 1
            result.bg_trigger_fg_pay = spin.pay
            initial = self.fs_table[min(spin.scatter_count, max(self.fs_table))]["initial"]
            feature = (self.card_feature(sec_fg, initial, result.pay_bg)
                       if self.card_enabled else self.free_session(initial, result.pay_bg))
            self.merge(result, feature)

        cap = self.max_win * self.bet
        if result.pay > cap:                      # 達上限即截斷
            overflow = result.pay - cap
            result.pay_fg = max(0.0, result.pay_fg - overflow)
            if result.pay > cap:
                result.pay_bg = min(result.pay_bg, cap)
            result.capped = True
        self.jackpot(result, bet_mode)
        return result

    # --- OP Jackpot ---

    def jp_series(self, bet_mode: int) -> tuple[str, bool]:
        """檔位同模擬程式規範 §1.2.3：NB／EB 看實際押注、BF／SF 看底注；新手或卡片系統關閉 → A，未滿 Unlock Bet → C，否則 B。"""
        cost = float(self.config["bet_modes"][MODE_KEY[bet_mode]]["cost_multiplier"])
        tier = self.bet if bet_mode in BUY_MODES else self.bet * cost
        unlocked = tier >= float(self.jp["unlock_bet"])
        if not self.card_enabled or self.profile == "newbie":
            return "A", False                      # 數學模型規範 §1.6.1：新手不得觸發 Link（GRAND／MAJOR），Link RTP 0%
        return ("B" if unlocked else "C"), unlocked

    def jackpot(self, result: RoundResult, bet_mode: int) -> None:
        """每局押注先累進 GRAND／MAJOR；本局每一轉出現 C1（BG 或進場盤、FG 每轉，同 SCR 口徑）各判定一次：
        每次中 k 的機率 ＝ RTP_k × 押注 ÷ 獎金_k ÷（SCR ÷ Threshold）；中 GRAND／MAJOR 後彩池回起始值。"""
        if not self.jp_on:
            return
        jp = self.jp
        cost = float(self.config["bet_modes"][MODE_KEY[bet_mode]]["cost_multiplier"])
        wager = self.bet * cost
        series, unlocked = self.jp_series(bet_mode)
        cfg = jp["series"][series]
        key = str(jp["bet_key"][bet_mode])
        for k in (0, 1):
            self.jp_pool[k] += wager * float(cfg["inc"][k])
        events = int(result.special_symbol_cnt)
        result.jp_events = events
        if events <= 0:
            return
        name = ["NB", "EB", "BF", "SF"][bet_mode]
        scr = jp["scr"].get(f"{name}_Newbie" if self.profile == "newbie" else name) or jp["scr"][name]
        per_round = float(scr) / float(jp["threshold"])          # 每局平均判定次數
        fixed = jp["fixed_x"][key]
        rtp = cfg["rtp"][key]
        for _ in range(events):
            prizes = [self.jp_pool[0], self.jp_pool[1], fixed[0] * self.bet, fixed[1] * self.bet]
            p = [0.0 if (k < 2 and not unlocked) else float(rtp[k]) * wager / prizes[k] / per_round for k in range(4)]
            u = self.rng.random()
            for k in range(4):
                u -= p[k]
                if u < 0:
                    result.pay_jp += prizes[k]
                    result.jp_hits.append((k, prizes[k]))
                    if k < 2:
                        self.jp_pool[k] = float(jp["seed"][k])
                    break


# ===== Numba 核心（2026-12-02）=====
# 熱迴圈（盤面、判獎、連消補牌、金色符號、FG 隱性控制、卡片重抽、天花板、彩金、統計）以 numba njit 編譯；
# 亂數用與 CPython random.Random 同序列的 MT19937（_mt_*），浮點加總的巢狀順序也照純 Python 版（CalaveraParty），
# 同種子、同局數時兩版逐局結果與統計完全一致（H032_ENGINE=python 可切回純 Python 版對拍）。

_MASK32 = 0xFFFFFFFF
RULE_NAMES = ("good_slot", "retrigger_boost", "dead_streak", "frame_tier", "normal")
NB_SYM = 10          # 符號 ID 0～9
NB_VAL = 101         # 新框倍數 0～100
NB_GROUP_FIXED = ("bg", "fg_normal", "fg_good", "fg_retrigger_boost")


def _mt_key(seed: int):
    n = abs(int(seed)); key = []
    while n:
        key.append(n & _MASK32); n >>= 32
    return np.array(key or [0], dtype=np.int64)


@njit(cache=False)
def _mt_seed(key):
    mt = np.zeros(625, dtype=np.int64)   # mt[624]＝index
    mt[0] = 19650218
    for i in range(1, 624):
        x = mt[i - 1]
        mt[i] = (1812433253 * (x ^ (x >> 30)) + i) & 0xFFFFFFFF
    i = 1; j = 0; klen = key.shape[0]
    k = 624 if 624 > klen else klen
    while k > 0:
        x = mt[i - 1]
        mt[i] = ((mt[i] ^ ((x ^ (x >> 30)) * 1664525)) + key[j] + j) & 0xFFFFFFFF
        i += 1; j += 1
        if i >= 624:
            mt[0] = mt[623]; i = 1
        if j >= klen:
            j = 0
        k -= 1
    k = 623
    while k > 0:
        x = mt[i - 1]
        mt[i] = ((mt[i] ^ ((x ^ (x >> 30)) * 1566083941)) - i) & 0xFFFFFFFF
        i += 1
        if i >= 624:
            mt[0] = mt[623]; i = 1
        k -= 1
    mt[0] = 0x80000000
    mt[624] = 624
    return mt


@njit(cache=False)
def _mt_u32(mt):
    if mt[624] >= 624:
        for kk in range(624):
            y = (mt[kk] & 0x80000000) | (mt[(kk + 1) % 624] & 0x7FFFFFFF)
            v = mt[(kk + 397) % 624] ^ (y >> 1)
            if y & 1:
                v ^= 0x9908B0DF
            mt[kk] = v
        mt[624] = 0
    y = mt[mt[624]]
    mt[624] += 1
    y ^= (y >> 11)
    y ^= (y << 7) & 0x9D2C5680
    y ^= (y << 15) & 0xEFC60000
    y ^= (y >> 18)
    return y & 0xFFFFFFFF


@njit(cache=False)
def _mt_random(mt):
    a = _mt_u32(mt) >> 5
    b = _mt_u32(mt) >> 6
    return (a * 67108864.0 + b) * (1.0 / 9007199254740992.0)


@njit(cache=False)
def _mt_shuffle(mt, arr, n):
    for i in range(n - 1, 0, -1):
        m = i + 1; k = 0; t = m
        while t > 0:
            k += 1; t >>= 1
        r = _mt_u32(mt) >> (32 - k)
        while r >= m:
            r = _mt_u32(mt) >> (32 - k)
        tmp = arr[i]; arr[i] = arr[r]; arr[r] = tmp


@njit(cache=False)
def _nb_pick(mt, cum, n, total):
    """同 _pick：random()×total 後 bisect_right，取 min(index, n−1)。"""
    x = _mt_random(mt) * total
    lo = 0; hi = n
    while lo < hi:
        mid = (lo + hi) // 2
        if x < cum[mid]:
            hi = mid
        else:
            lo = mid + 1
    return lo if lo < n - 1 else n - 1


@njit(cache=False)
def _nb_frame_sum(frames):
    s = 0
    for r in range(5):
        for w in range(4):
            s += frames[r, w]
    return s


@njit(cache=False)
def _nb_roll_yellow(mt, G, tab, reel, symbol, refill, vset):
    (R_sym, R_len, R_cum, R_tot, D_val, D_cum, D_n, D_tot, Y_rate, Y_drop, Y_fac, trig_tab, sf_of, is_sf,
     V_val, V_cum, V_n, V_tot, V_last, pays, score, WW, C1) = G
    if symbol == WW or symbol == C1:
        return 0
    rate = (Y_drop[tab, reel] if refill else Y_rate[tab, reel]) * Y_fac[tab, symbol]
    if rate <= 0.0 or _mt_random(mt) >= rate:
        return 0
    return V_val[vset, _nb_pick(mt, V_cum[vset], V_n[vset], V_tot[vset])]


@njit(cache=False)
def _nb_evaluate(G, sym, hits, det):
    """1024 Ways；hits[5,4] 標記中獎格，det[i]＝(symbol, length, ways)，回傳 (raw_pay, 明細筆數)；det_raw 另存。"""
    pays = G[19]; score = G[20]; WW = G[21]
    total = 0.0; nd = 0
    for r in range(5):
        for w in range(4):
            hits[r, w] = 0
    for si in range(score.shape[0]):
        target = score[si]
        ways = 1; length = 0
        for r in range(5):
            c = 0
            for w in range(4):
                if sym[r, w] == WW or sym[r, w] == target:
                    c += 1
            if c == 0:
                break
            ways *= c; length += 1
        if length < 3:
            continue
        raw = pays[target, length - 3] * ways
        if raw <= 0.0:
            continue
        for r in range(length):
            for w in range(4):
                if sym[r, w] == WW or sym[r, w] == target:
                    hits[r, w] = 1
        total += raw
        det[nd, 0] = target; det[nd, 1] = length; det[nd, 2] = ways
        nd += 1
    return total, nd


@njit(cache=False)
def _nb_spin(mt, G, W, tab, free_game, fg_left, frames, cap, bet):
    """同 CalaveraParty.spin；結果寫進 W 的 sp_* 暫存。回傳 pay。"""
    (R_sym, R_len, R_cum, R_tot, D_val, D_cum, D_n, D_tot, Y_rate, Y_drop, Y_fac, trig_tab, sf_of, is_sf,
     V_val, V_cum, V_n, V_tot, V_last, pays, score, WW, C1) = G
    (sym, yel, hits, det, sp_i, sp_f, sp_yv, sp_sh, sp_spay, sp_lh, sp_lp, sp_init, sp_drop) = W[0:13]
    # 這一轉的新框倍數權重（_value_for）
    if not free_game:
        vset = 1 if trig_tab[tab] else 0
    else:
        base = 3 if is_sf[tab] else 2
        vset = base
        if 1 <= fg_left <= 5 and V_last[base - 2, fg_left] >= 0:
            vset = V_last[base - 2, fg_left]
    sp_yv[:] = 0; sp_sh[:] = 0; sp_spay[:] = 0.0; sp_lh[:, :] = 0; sp_lp[:, :] = 0.0; sp_init[:, :] = 0; sp_drop[:, :] = 0
    for r in range(5):
        n = R_len[tab, r]
        start = _nb_pick(mt, R_cum[tab, r], n, R_tot[tab, r])
        for w in range(4):
            sym[r, w] = R_sym[tab, r, (start + w) % n]
    for r in range(5):
        for w in range(4):
            yel[r, w] = _nb_roll_yellow(mt, G, tab, r, sym[r, w], False, vset)
    yseen = 0
    for r in range(5):
        for w in range(4):
            sp_init[r, sym[r, w]] += 1
            if yel[r, w] > 0:
                yseen = 1
    pay = 0.0; cascades = 0; yused = 0; max_mult = 1
    peak = _nb_frame_sum(frames)
    while True:
        raw_pay, nd = _nb_evaluate(G, sym, hits, det)
        if raw_pay <= 0.0:
            break
        mult = 1 + _nb_frame_sum(frames)
        for r in range(5):
            for w in range(4):
                if frames[r, w] > 0:
                    frames[r, w] += 1
        for r in range(5):
            for w in range(4):
                if hits[r, w] and yel[r, w] > 0 and frames[r, w] == 0:
                    frames[r, w] = yel[r, w]
        total_frame = _nb_frame_sum(frames)
        gained = raw_pay * mult * bet
        pay += gained
        if mult > max_mult:
            max_mult = mult
        cascades += 1
        for i in range(nd):
            s = det[i, 0]; ln = det[i, 1]; ways = det[i, 2]
            symbol_raw = pays[s, ln - 3] * ways
            sp_sh[s] += ways
            sp_spay[s] += symbol_raw * mult * bet
            sp_lh[s, ln] += 1
            sp_lp[s, ln] += symbol_raw * mult * bet
        for r in range(5):
            for w in range(4):
                if hits[r, w]:
                    if yel[r, w] > 0:
                        yused += 1
                        sp_yv[yel[r, w]] += 1
                        yel[r, w] = 0
                        sym[r, w] = WW
                    else:
                        sym[r, w] = -1
        if total_frame > peak:
            peak = total_frame
        for r in range(5):
            empty = False; has_c1 = False
            for w in range(4):
                if sym[r, w] == -1:
                    empty = True
                elif sym[r, w] == C1:
                    has_c1 = True
            if not empty:
                continue
            for w in range(4):
                if sym[r, w] != -1:
                    continue
                s = D_val[tab, r, _nb_pick(mt, D_cum[tab, r], D_n[tab, r], D_tot[tab, r])]
                while has_c1 and s == C1:
                    s = D_val[tab, r, _nb_pick(mt, D_cum[tab, r], D_n[tab, r], D_tot[tab, r])]
                if s == C1:
                    has_c1 = True
                sym[r, w] = s
                yel[r, w] = _nb_roll_yellow(mt, G, tab, r, s, True, vset)
                if yel[r, w] > 0:
                    yseen = 1
                sp_drop[r, s] += 1
        if pay >= cap:
            break
    scat = 0
    for r in range(5):
        for w in range(4):
            if sym[r, w] == C1:
                scat += 1
    sp_i[0] = scat; sp_i[1] = cascades; sp_i[2] = yseen; sp_i[3] = yused; sp_i[4] = peak
    sp_i[5] = _nb_frame_sum(frames); sp_i[6] = max_mult
    sp_f[0] = pay
    return pay


@njit(cache=False)
def _nb_pick_group(mt, F, g):
    grp_tab, grp_cum, grp_n, grp_tot = F[0], F[1], F[2], F[3]
    return grp_tab[g, _nb_pick(mt, grp_cum[g], grp_n[g], grp_tot[g])]


@njit(cache=False)
def _nb_draw_slot(mt, F, s, total, after, good, cand):
    slots = F[4]
    lo = slots[s, 1]; hi = slots[s, 2]
    if slots[s, 0] == 1:
        lo, hi = total - hi + 1, total - lo + 1
    a = 1
    if lo > a:
        a = lo
    if after + 1 > a:
        a = after + 1
    b = hi if hi < total else total
    n = 0
    for i in range(a, b + 1):
        cand[n] = i; n += 1
    _mt_shuffle(mt, cand, n)
    c = slots[s, 3] if slots[s, 3] < n else n
    for i in range(c):
        good[cand[i]] = 1


@njit(cache=False)
def _nb_free_session(mt, G, W, F, initial, budget, buy, super_, cap, bet):
    """同 CalaveraParty.free_session；結果寫進 W 的 fs_* 暫存。回傳 pay_fg。"""
    (sp_i, sp_f, sp_yv, sp_sh, sp_spay, sp_lh, sp_lp, sp_init, sp_drop) = W[4:13]
    (fs_i, fs_f, fs_yv, fs_combo, fs_idx_s, fs_idx_h, fs_idx_p, fs_rule_s, fs_rule_h, fs_rule_p, fs_tab,
     fs_dead, fs_sh, fs_spay, fs_lh, fs_lp, fs_init, fs_drop, frames, good, cand) = W[13:34]
    (grp_tab, grp_cum, grp_n, grp_tot, slots, prio, dead_t, frame_t, fs_par, sf_of) = F
    max_fs = fs_par[0]; fs_retrig = fs_par[1]; boost_spins = fs_par[2]; min_scat = fs_par[3]
    fs_i[:] = 0; fs_f[:] = 0.0; fs_yv[:] = 0; fs_combo[:] = 0; fs_idx_s[:] = 0; fs_idx_h[:] = 0; fs_idx_p[:] = 0.0
    fs_rule_s[:] = 0; fs_rule_h[:] = 0; fs_rule_p[:] = 0.0; fs_tab[:] = 0; fs_dead[:] = 0
    fs_sh[:] = 0; fs_spay[:] = 0.0; fs_lh[:, :] = 0; fs_lp[:, :] = 0.0; fs_init[:, :] = 0; fs_drop[:, :] = 0
    frames[:, :] = 0; good[:] = 0
    fs_i[6] = 1   # max_mult
    total = initial if initial < max_fs else max_fs
    for s in range(slots.shape[0]):
        _nb_draw_slot(mt, F, s, total, 0, good, cand)
    boost_left = 0; dead = 0; watch_left = 0; index = 0
    pay_fg = 0.0; post_pay = 0.0; retriggers = 0
    while index < total:
        index += 1
        frame_total = _nb_frame_sum(frames)
        rule = 4; g = 1
        for p in range(prio.shape[0]):
            rr = prio[p]
            if rr == 0 and good[index]:
                rule = 0; g = 2; break
            if rr == 1 and boost_left > 0:
                rule = 1; g = 3; break
            if rr == 2:
                found = -1
                for t in range(dead_t.shape[0]):
                    if dead_t[t, 0] <= dead <= dead_t[t, 1]:
                        found = dead_t[t, 2]; break
                if found >= 0:
                    rule = 2; g = found; break
            if rr == 3:
                found = -1
                for t in range(frame_t.shape[0]):
                    if frame_t[t, 0] <= frame_total <= frame_t[t, 1]:
                        found = frame_t[t, 2]; break
                if found >= 0:
                    rule = 3; g = found; break
            if rr == 4:
                rule = 4; g = 1; break
        tab = _nb_pick_group(mt, F, g)
        if super_:
            tab = sf_of[tab]
        boost_left = boost_left - 1 if boost_left > 1 else 0
        fg_left = 1 if retriggers else total - index + 1
        spay = _nb_spin(mt, G, W, tab, True, fg_left, frames, cap, bet)
        hit = spay > 0.0
        pay_fg += spay
        fs_i[0] += 1                 # fg_spins
        fs_i[2] += sp_i[1]           # cascades
        fs_i[3] += 1 if hit else 0   # fg_hit_spins
        fs_i[4] += sp_i[2]           # yellow_seen
        fs_i[5] += sp_i[3]           # yellow_used
        for v in range(NB_VAL):
            fs_yv[v] += sp_yv[v]
        if sp_i[6] > fs_i[6]:
            fs_i[6] = sp_i[6]
        fs_i[7] += 1 if sp_i[0] > 0 else 0   # special_symbol_cnt
        fs_combo[sp_i[1] if sp_i[1] < 5 else 5] += 1
        fs_idx_s[index] += 1; fs_idx_h[index] += 1 if hit else 0; fs_idx_p[index] += spay
        fs_rule_s[rule] += 1; fs_rule_h[rule] += 1 if hit else 0; fs_rule_p[rule] += spay
        fs_tab[tab] += 1
        if frame_total >= 10:
            fs_i[8] += 1; fs_i[9] += 0 if hit else 1
        if watch_left > 0:
            watch_left -= 1
            fs_i[10] += 1; fs_i[11] += 1 if hit else 0; post_pay += spay
        if hit:
            if dead:
                fs_dead[dead] += 1
            dead = 0
        else:
            dead += 1
        for s in range(NB_SYM):
            fs_sh[s] += sp_sh[s]; fs_spay[s] += sp_spay[s]
            for ln in range(6):
                fs_lh[s, ln] += sp_lh[s, ln]; fs_lp[s, ln] += sp_lp[s, ln]
            for r in range(5):
                fs_init[r, s] += sp_init[r, s]; fs_drop[r, s] += sp_drop[r, s]
        if budget + pay_fg >= cap:
            fs_i[12] = 1   # capped
            break
        if sp_i[0] >= min_scat and total < max_fs:
            add = fs_retrig if fs_retrig < max_fs - total else max_fs - total
            total += add
            retriggers += 1
            boost_left = boost_spins
            watch_left = 2
            for s in range(slots.shape[0]):
                if slots[s, 0] == 1:
                    _nb_draw_slot(mt, F, s, total, index, good, cand)
    if dead:
        fs_dead[dead] += 1
    fs_i[1] = retriggers
    fs_i[13] = _nb_frame_sum(frames)
    fs_f[0] = pay_fg; fs_f[1] = post_pay
    return pay_fg


@njit(cache=False)
def _nb_card_pick(mt, C, sec, draws):
    cmin, cmax, cfg_, ccum, cn, ctot = C
    i = _nb_pick(mt, ccum[sec], cn[sec], ctot[sec])
    draws[sec, i] += 1
    return i


@njit(cache=False)
def _nb_chunk(rounds, mode, seed_key, G, F, C, K, J, W, ST):
    """一個 worker 的局數。mode 0 NB／1 EB／2 BF／3 SF；K＝(card_on, bet, wager, max_win, trigger_cap, ceil_bg_x, ceil_fg_x,
    sec_bg, sec_fg, entry_tab, fs_init_tab, base_bet, retry_limit)；J＝彩金參數；ST＝統計陣列。"""
    mt = _mt_seed(seed_key)
    (card_on, bet, wager, max_win, trigger_cap, ceil_bg_x, ceil_fg_x, sec_bg, sec_fg, entry_tab, fs_init_tab,
     base_bet, retry_limit, thresholds) = K
    (jp_on, jp_inc, jp_rtp, jp_fixed, jp_per_round, jp_unlocked, jp_seed, jp_pool) = J
    cmin, cmax, cisfg, ccum, cn, ctot = C
    (R_sym, R_len, R_cum, R_tot, D_val, D_cum, D_n, D_tot, Y_rate, Y_drop, Y_fac, trig_tab, sf_of, is_sf,
     V_val, V_cum, V_n, V_tot, V_last, pays, score, WW, C1) = G
    (sym, yel, hits, det, sp_i, sp_f, sp_yv, sp_sh, sp_spay, sp_lh, sp_lp, sp_init, sp_drop) = W[0:13]
    (fs_i, fs_f, fs_yv, fs_combo, fs_idx_s, fs_idx_h, fs_idx_p, fs_rule_s, fs_rule_h, fs_rule_p, fs_tab,
     fs_dead, fs_sh, fs_spay, fs_lh, fs_lp, fs_init, fs_drop, frames, good, cand) = W[13:34]
    (r_yv, r_sh, r_spay) = W[34:37]
    (st_i, st_f, st_yv, st_cbg, st_cfg, st_idx_s, st_idx_h, st_idx_p, st_rule_s, st_rule_h, st_rule_p, st_tab,
     st_dead, st_sh, st_spay, st_bg_lh, st_fg_lh, st_bg_lp, st_fg_lp, st_bg_init, st_bg_drop, st_fg_init, st_fg_drop,
     st_jp_hits, st_jp_pay, b_i, b_f, b_cbg, b_cfg, draws) = ST
    min_scat = F[8][3]
    buy = mode >= 2; sup = mode == 3
    cap = max_win * bet
    bgframes = np.zeros((5, 4), dtype=np.int64)
    nb = thresholds.shape[0]
    for _ in range(rounds):
        pay_bg = 0.0; pay_fg = 0.0; capped = False; fg_trig = False; special = 0
        bg_casc = 0; bg_hit = 0; bg_yseen = 0; bg_yused = 0; bg_peak = 0; max_mult = 1
        trig_cnt = 0; trig_pay = 0.0
        r_yv[:] = 0; r_sh[:] = 0; r_spay[:] = 0.0
        have_fs = False
        if buy:
            scat = 0
            for r in range(5):
                n = R_len[entry_tab, r]
                start = _nb_pick(mt, R_cum[entry_tab, r], n, R_tot[entry_tab, r])
                for w in range(4):
                    sym[r, w] = R_sym[entry_tab, r, (start + w) % n]
                    if sym[r, w] == C1:
                        scat += 1
            entry_raw, nd = _nb_evaluate(G, sym, hits, det)
            entry_pay = entry_raw * bet
            if entry_pay > 0:
                st_i[32] += 1
            spins = fs_init_tab[scat if scat < fs_init_tab.shape[0] - 1 else fs_init_tab.shape[0] - 1]
            if card_on:
                ci = _nb_card_pick(mt, C, sec_fg, draws)
                ok = False
                for _t in range(retry_limit):
                    pf = _nb_free_session(mt, G, W, F, spins, 0.0, True, sup, cap, bet)
                    if cmin[sec_fg, ci] < pf / bet <= cmax[sec_fg, ci]:
                        if pf / bet > ceil_fg_x:
                            st_i[31] += 1
                            continue
                        ok = True; break
                    st_i[25] += 1
                if not ok:
                    st_i[26] += 1; st_i[29] += 1
                    while fs_f[0] / bet > ceil_fg_x:
                        st_i[31] += 1
                        _nb_free_session(mt, G, W, F, spins, 0.0, True, sup, cap, bet)
            else:
                _nb_free_session(mt, G, W, F, spins, 0.0, True, sup, cap, bet)
            have_fs = True; fg_trig = True
            pay_fg = fs_f[0]
            pay_bg = 0.0 + entry_pay
            special = fs_i[7] + 1
            max_mult = fs_i[6]
            capped = fs_i[12] == 1
            mw = max_win * bet
            if pay_fg > mw:
                pay_fg = mw
        else:
            # ---- BG ----
            if card_on:
                ci = _nb_card_pick(mt, C, sec_bg, draws)
                want_fg = cisfg[sec_bg, ci]
                ok = False
                for _t in range(retry_limit):
                    bgframes[:, :] = 0
                    sp = _nb_spin(mt, G, W, _nb_pick_group(mt, F, 0), False, 0, bgframes, cap, bet)
                    if want_fg:
                        if sp_i[0] >= min_scat and sp / bet <= trigger_cap:
                            if sp / bet > ceil_bg_x:
                                st_i[30] += 1
                                continue
                            ok = True; break
                    elif sp_i[0] < min_scat and cmin[sec_bg, ci] < sp / bet <= cmax[sec_bg, ci]:
                        if sp / bet > ceil_bg_x:
                            st_i[30] += 1
                            continue
                        ok = True; break
                    st_i[25] += 1
                if not ok:
                    st_i[26] += 1
                    if want_fg:
                        st_i[28] += 1
                    else:
                        st_i[27] += 1
                    while sp_f[0] / bet > ceil_bg_x:
                        st_i[30] += 1
                        bgframes[:, :] = 0
                        _nb_spin(mt, G, W, _nb_pick_group(mt, F, 0), False, 0, bgframes, cap, bet)
            else:
                bgframes[:, :] = 0
                _nb_spin(mt, G, W, _nb_pick_group(mt, F, 0), False, 0, bgframes, cap, bet)
            pay_bg = sp_f[0]
            bg_casc = sp_i[1]; bg_hit = 1 if pay_bg > 0 else 0; bg_yseen = sp_i[2]; bg_yused = sp_i[3]
            bg_peak = sp_i[4]; max_mult = sp_i[6]; special = 1 if sp_i[0] > 0 else 0
            for v in range(NB_VAL):
                r_yv[v] = sp_yv[v]
            for s in range(NB_SYM):
                r_sh[s] = sp_sh[s]; r_spay[s] = sp_spay[s]
                for ln in range(6):
                    st_bg_lh[s, ln] += sp_lh[s, ln]; st_bg_lp[s, ln] += sp_lp[s, ln]
                for r in range(5):
                    st_bg_init[r, s] += sp_init[r, s]; st_bg_drop[r, s] += sp_drop[r, s]
            scat = sp_i[0]
            if scat >= min_scat:
                trig_cnt = 1; trig_pay = pay_bg
                initial = fs_init_tab[scat if scat < fs_init_tab.shape[0] - 1 else fs_init_tab.shape[0] - 1]
                if card_on:
                    ci = _nb_card_pick(mt, C, sec_fg, draws)
                    ok = False
                    for _t in range(retry_limit):
                        pf = _nb_free_session(mt, G, W, F, initial, pay_bg, False, False, cap, bet)
                        if cmin[sec_fg, ci] < pf / bet <= cmax[sec_fg, ci]:
                            if pf / bet > ceil_fg_x:
                                st_i[31] += 1
                                continue
                            ok = True; break
                        st_i[25] += 1
                    if not ok:
                        st_i[26] += 1; st_i[29] += 1
                        while fs_f[0] / bet > ceil_fg_x:
                            st_i[31] += 1
                            _nb_free_session(mt, G, W, F, initial, pay_bg, False, False, cap, bet)
                else:
                    _nb_free_session(mt, G, W, F, initial, pay_bg, False, False, cap, bet)
                have_fs = True; fg_trig = True
                pay_fg = 0.0 + fs_f[0]
                special += fs_i[7]
                if fs_i[6] > max_mult:
                    max_mult = fs_i[6]
                capped = fs_i[12] == 1
            total_pay = pay_bg + pay_fg
            if total_pay > cap:
                overflow = total_pay - cap
                pay_fg = pay_fg - overflow
                if pay_fg < 0.0:
                    pay_fg = 0.0
                if pay_bg + pay_fg > cap:
                    if pay_bg > cap:
                        pay_bg = cap
                capped = True
        # ---- 彩金 ----
        pay_jp = 0.0; events = 0
        if jp_on:
            jp_pool[0] += wager * jp_inc[0]
            jp_pool[1] += wager * jp_inc[1]
            events = special
            for _e in range(events):
                pz0 = jp_pool[0]; pz1 = jp_pool[1]; pz2 = jp_fixed[0] * bet; pz3 = jp_fixed[1] * bet
                u = _mt_random(mt)
                for k in range(4):
                    pz = pz0 if k == 0 else (pz1 if k == 1 else (pz2 if k == 2 else pz3))
                    p = 0.0 if (k < 2 and not jp_unlocked) else jp_rtp[k] * wager / pz / jp_per_round
                    u -= p
                    if u < 0:
                        pay_jp += pz
                        st_jp_hits[k] += 1; st_jp_pay[k] += pz
                        if k < 2:
                            jp_pool[k] = jp_seed[k]
                        break
        # ---- 統計（同 _accumulate）----
        st_i[0] += 1
        st_f[0] += wager; st_f[1] += pay_bg; st_f[2] += pay_fg; st_f[3] += pay_jp
        st_i[24] += events
        win_x = (pay_bg + pay_fg) / wager
        st_f[4] += win_x; st_f[5] += win_x * win_x
        if win_x > st_f[6]:
            st_f[6] = win_x
        st_i[1] += 1 if capped else 0
        st_i[2] += bg_hit
        st_i[9] += special
        st_i[10] += trig_cnt; st_f[7] += trig_pay
        st_i[11] += bg_yseen; st_i[13] += bg_yused
        st_i[7] += bg_casc
        if have_fs:
            st_i[3] += fs_i[3]; st_i[4] += fs_i[0]; st_i[6] += fs_i[1]; st_i[8] += fs_i[2]
            st_i[12] += fs_i[4]; st_i[14] += fs_i[5]
            st_i[20] += fs_i[8]; st_i[21] += fs_i[9]; st_i[22] += fs_i[10]; st_i[23] += fs_i[11]
            st_f[8] += fs_f[1]
        st_i[5] += 1 if fg_trig else 0
        if max_mult > st_i[19]:
            st_i[19] = max_mult
        if not buy:
            st_cbg[bg_casc if bg_casc < 5 else 5] += 1
            st_i[15] += bg_peak
            if bg_peak > st_i[16]:
                st_i[16] = bg_peak
        if fg_trig:
            st_i[17] += fs_i[13]
            if fs_i[13] > st_i[18]:
                st_i[18] = fs_i[13]
        if have_fs:
            for v in range(NB_VAL):
                r_yv[v] += fs_yv[v]
            for s in range(NB_SYM):
                r_sh[s] += fs_sh[s]; r_spay[s] += fs_spay[s]
                for ln in range(6):
                    st_fg_lh[s, ln] += fs_lh[s, ln]; st_fg_lp[s, ln] += fs_lp[s, ln]
                for r in range(5):
                    st_fg_init[r, s] += fs_init[r, s]; st_fg_drop[r, s] += fs_drop[r, s]
            for c in range(6):
                st_cfg[c] += fs_combo[c]
            for i in range(fs_idx_s.shape[0]):
                st_idx_s[i] += fs_idx_s[i]; st_idx_h[i] += fs_idx_h[i]; st_idx_p[i] += fs_idx_p[i]; st_dead[i] += fs_dead[i]
            for rr in range(5):
                st_rule_s[rr] += fs_rule_s[rr]; st_rule_h[rr] += fs_rule_h[rr]; st_rule_p[rr] += fs_rule_p[rr]
            for t in range(fs_tab.shape[0]):
                st_tab[t] += fs_tab[t]
        for v in range(NB_VAL):
            st_yv[v] += r_yv[v]
        for s in range(NB_SYM):
            st_sh[s] += r_sh[s]; st_spay[s] += r_spay[s]
        # Multiplier Line 分桶
        if buy:
            x = pay_fg / base_bet
            bi = nb - 1
            for i in range(nb):
                if x <= thresholds[i]:
                    bi = i; break
            b_i[2, bi] += 1; b_f[2, bi] += pay_fg
        elif fg_trig:
            x = trig_pay / base_bet
            bi = nb - 1
            for i in range(nb):
                if x <= thresholds[i]:
                    bi = i; break
            b_i[3, bi] += 1; b_f[3, bi] += trig_pay
            x = pay_fg / base_bet
            fi = nb - 1
            for i in range(nb):
                if x <= thresholds[i]:
                    fi = i; break
            b_i[1, fi] += 1; b_f[1, fi] += pay_fg
            b_i[4, fi] += fs_i[0]; b_i[5, fi] += fs_i[3]; b_i[6, fi] += fs_i[13]
            for c in range(6):
                if fs_combo[c]:
                    cc = c if c >= 1 else 1
                    b_cfg[fi, (cc if cc < 5 else 5) - 1] += fs_combo[c]
        else:
            x = pay_bg / base_bet
            bi = nb - 1
            for i in range(nb):
                if x <= thresholds[i]:
                    bi = i; break
            b_i[0, bi] += 1; b_f[0, bi] += pay_bg; b_i[7, bi] += bg_yused
            cc = bg_casc if bg_casc >= 1 else 1
            b_cbg[bi, (cc if cc < 5 else 5) - 1] += 1


NB_SECTIONS = ("base_game", "free_game", "eb_base_game", "eb_free_game", "buy_feature", "super_feature")


def _nb_build(bet_mode: int, base_bet: float, card_enabled: bool, newbie: bool):
    """把 config／卡片／彩金轉成 numba 用的陣列（數值與純 Python 版 prepare_table、_cumulative 完全相同）。"""
    eng = CalaveraParty(CFG, CFG_RTP or None, 0, base_bet, card_enabled, newbie)   # 只借用上限與彩金判定
    names = list(CFG["tables"])
    tix = {n: i for i, n in enumerate(names)}
    T = len(names)
    Lmax = max(len(r.symbols) for t in eng.tables.values() for r in t.reels)
    R_sym = np.zeros((T, 5, Lmax), np.int64); R_len = np.zeros((T, 5), np.int64)
    R_cum = np.full((T, 5, Lmax), np.inf); R_tot = np.zeros((T, 5))
    D_val = np.zeros((T, 5, NB_SYM), np.int64); D_cum = np.full((T, 5, NB_SYM), np.inf)
    D_n = np.zeros((T, 5), np.int64); D_tot = np.zeros((T, 5))
    Y_rate = np.zeros((T, 5)); Y_drop = np.zeros((T, 5)); Y_fac = np.zeros((T, NB_SYM))
    trig_tab = np.zeros(T, np.bool_); is_sf = np.zeros(T, np.bool_); sf_of = np.full(T, -1, np.int64)
    for n, t in eng.tables.items():
        i = tix[n]
        for r, reel in enumerate(t.reels):
            L = len(reel.symbols); R_len[i, r] = L
            R_sym[i, r, :L] = reel.symbols; R_cum[i, r, :L] = reel.cumulative; R_tot[i, r] = reel.total
            m = len(t.drop_values[r]); D_n[i, r] = m
            D_val[i, r, :m] = t.drop_values[r]; D_cum[i, r, :m] = t.drop_cumulative[r]; D_tot[i, r] = t.drop_total[r]
        Y_rate[i] = t.yellow_rate; Y_drop[i] = t.yellow_drop_rate
        for s in range(NB_SYM):
            Y_fac[i, s] = t.yellow_symbol_factor.get(s, 0.0)
        trig_tab[i] = n in eng.value_trigger_tables
        is_sf[i] = n.startswith("sf_")
        if n.startswith("fg_") and ("sf_" + n[3:]) in tix:
            sf_of[i] = tix["sf_" + n[3:]]
    if not all(k in eng.value_sets for k in ("bg", "bg_trigger", "fg", "sf")):
        raise ValueError("numba 版需要 config.yellow_value 的 bg／bg_trigger／fg／sf（舊版 config 請用 H032_ENGINE=python）")
    vsets = [eng.value_sets[k] for k in ("bg", "bg_trigger", "fg", "sf")]
    V_last = np.full((2, 6), -1, np.int64)
    for row, key in enumerate(("fg", "sf")):
        for left, vw in sorted(eng.value_last.get(key, {}).items()):
            if 1 <= left <= 5:
                V_last[row, left] = len(vsets); vsets.append(vw)
    Vn = max(len(v[0]) for v in vsets)
    V_val = np.zeros((len(vsets), Vn), np.int64); V_cum = np.full((len(vsets), Vn), np.inf)
    V_n = np.zeros(len(vsets), np.int64); V_tot = np.zeros(len(vsets))
    for i, (vals, cum, tot) in enumerate(vsets):
        V_val[i, :len(vals)] = vals; V_cum[i, :len(vals)] = cum; V_n[i] = len(vals); V_tot[i] = tot
    pays = np.zeros((NB_SYM, 3))
    for s, p in eng.pays.items():
        pays[s, :len(p)] = p
    score = np.array(SCORE_SYMBOLS, np.int64)
    G = (R_sym, R_len, R_cum, R_tot, D_val, D_cum, D_n, D_tot, Y_rate, Y_drop, Y_fac, trig_tab, sf_of, is_sf,
         V_val, V_cum, V_n, V_tot, V_last, pays, score, int(WW), int(C1))
    # FG 隱性控制：群組 0 bg、1 fg_normal、2 fg_good、3 fg_retrigger_boost，之後是 dead／frame 分段的權重表
    groups = [list(CFG["table_weight"][g].items()) for g in NB_GROUP_FIXED]
    dead_t, frame_t = [], []
    for rows, out in ((eng.dead_tiers, dead_t), (eng.frame_tiers, frame_t)):
        for row in rows:
            out.append([int(row["min"]), int(row["max"]), len(groups)]); groups.append(list(row["weights"].items()))
    Gn = max(len(g) for g in groups)
    grp_tab = np.zeros((len(groups), Gn), np.int64); grp_cum = np.full((len(groups), Gn), np.inf)
    grp_n = np.zeros(len(groups), np.int64); grp_tot = np.zeros(len(groups))
    for gi, items in enumerate(groups):
        cum, tot = _cumulative([float(w) for _, w in items])
        grp_tab[gi, :len(items)] = [tix[n] for n, _ in items]; grp_cum[gi, :len(items)] = cum
        grp_n[gi] = len(items); grp_tot[gi] = tot
    slots = np.array([[1 if s["anchor"] == "end" else 0, int(s["from"]), int(s["to"]), int(s["count"])] for s in eng.good_slots], np.int64).reshape(-1, 4)
    prio = np.array([RULE_NAMES.index(r) for r in eng.priority], np.int64)
    F = (grp_tab, grp_cum, grp_n, grp_tot, slots, prio,
         np.array(dead_t, np.int64).reshape(-1, 3), np.array(frame_t, np.int64).reshape(-1, 3),
         np.array([eng.max_fs, eng.fs_retrigger, eng.boost_spins, eng.min_scatter], np.int64), sf_of)
    # 卡片（各卡組依 _profile_for 取 Profile；沒有的卡組放一張不會用到的空卡）
    profiles = ((eng.rtp_config.get("card_system") or {}).get("profiles") or {})
    decks = [profiles.get(eng._profile_for(s), {}).get(s) or [] for s in NB_SECTIONS]
    Cn = max([len(d) for d in decks] + [1])
    cmin = np.zeros((6, Cn)); cmax = np.zeros((6, Cn)); cisfg = np.zeros((6, Cn), np.bool_)
    ccum = np.full((6, Cn), np.inf); cn = np.ones(6, np.int64); ctot = np.ones(6)
    for si, deck in enumerate(decks):
        if not deck:
            continue
        cum, tot = _cumulative([float(c["weight"]) for c in deck])
        cn[si] = len(deck); ctot[si] = tot; ccum[si, :len(deck)] = cum
        for ci, c in enumerate(deck):
            cmin[si, ci] = float(c["min"]); cmax[si, ci] = float(c["max"]); cisfg[si, ci] = c.get("type") == "free_game"
    C = (cmin, cmax, cisfg, ccum, cn, ctot)
    eb = bet_mode == MODE_EXTRABET
    if eng.card_enabled:
        if bet_mode in BUY_MODES:
            max_win = eng.sf_cap if bet_mode == MODE_SUPERFEATURE else eng.bf_cap
        else:
            max_win = max(eng.eb_fg_cap, eng.eb_trigger_cap) if eb else max(eng.fg_cap, eng.bg_trigger_cap)
        trigger_cap = eng.eb_trigger_cap if eb else eng.bg_trigger_cap
    else:
        max_win, trigger_cap = eng.max_win, eng.trigger_cap
    sec_bg = NB_SECTIONS.index("eb_base_game" if eb else "base_game")
    sec_fg = NB_SECTIONS.index({MODE_FEATUREBUY: "buy_feature", MODE_SUPERFEATURE: "super_feature"}.get(
        bet_mode, "eb_free_game" if eb else "free_game"))
    entry = CFG["bet_modes"][MODE_KEY[bet_mode]].get("entry_table")
    fs_init = np.zeros(max(eng.fs_table) + 1, np.int64)
    for k, v in eng.fs_table.items():
        fs_init[k] = int(v["initial"])
    wager = wager_for_mode(bet_mode, base_bet)
    K = (bool(eng.card_enabled), float(base_bet), float(wager), float(max_win), float(trigger_cap),
         float(eng.ceiling_bg_x), float(eng.ceiling_fg_x), sec_bg, sec_fg, tix[entry] if entry else 0, fs_init,
         float(base_bet), int(CARD_RETRY_LIMIT), np.array(MULTIPLIER_THRESHOLDS, np.float64))
    if eng.jp_on:
        jp = eng.jp
        series, unlocked = eng.jp_series(bet_mode)
        cfg = jp["series"][series]; key = str(jp["bet_key"][bet_mode])
        name = ["NB", "EB", "BF", "SF"][bet_mode]
        scr = jp["scr"].get(f"{name}_Newbie" if eng.profile == "newbie" else name) or jp["scr"][name]
        J = (True, np.array([float(x) for x in cfg["inc"]]), np.array([float(x) for x in cfg["rtp"][key]]),
             np.array([float(x) for x in jp["fixed_x"][key]]), float(scr) / float(jp["threshold"]), bool(unlocked),
             np.array([float(x) for x in jp["seed"]]), np.array([float(x) for x in jp["seed"]]))
    else:
        J = (False, np.zeros(2), np.zeros(4), np.zeros(2), 1.0, False, np.zeros(2), np.zeros(2))
    return G, F, C, K, J, names


def _nb_work(T: int, max_fs: int):
    n = max_fs + 2
    W = (np.zeros((5, 4), np.int64), np.zeros((5, 4), np.int64), np.zeros((5, 4), np.int64), np.zeros((NB_SYM, 3), np.int64),
         np.zeros(7, np.int64), np.zeros(1), np.zeros(NB_VAL, np.int64), np.zeros(NB_SYM, np.int64), np.zeros(NB_SYM),
         np.zeros((NB_SYM, 6), np.int64), np.zeros((NB_SYM, 6)), np.zeros((5, NB_SYM), np.int64), np.zeros((5, NB_SYM), np.int64),
         np.zeros(14, np.int64), np.zeros(2), np.zeros(NB_VAL, np.int64), np.zeros(6, np.int64),
         np.zeros(n, np.int64), np.zeros(n, np.int64), np.zeros(n),
         np.zeros(5, np.int64), np.zeros(5, np.int64), np.zeros(5), np.zeros(T, np.int64), np.zeros(n, np.int64),
         np.zeros(NB_SYM, np.int64), np.zeros(NB_SYM), np.zeros((NB_SYM, 6), np.int64), np.zeros((NB_SYM, 6)),
         np.zeros((5, NB_SYM), np.int64), np.zeros((5, NB_SYM), np.int64),
         np.zeros((5, 4), np.int64), np.zeros(n, np.int64), np.zeros(n, np.int64),
         np.zeros(NB_VAL, np.int64), np.zeros(NB_SYM, np.int64), np.zeros(NB_SYM))
    return W


def _nb_stats_arrays(T: int, max_fs: int, cards: int):
    n = max_fs + 2; B = len(MULTIPLIER_THRESHOLDS)
    st_i = np.zeros(33, np.int64); st_i[19] = 1
    return (st_i, np.zeros(9), np.zeros(NB_VAL, np.int64), np.zeros(6, np.int64), np.zeros(6, np.int64),
            np.zeros(n, np.int64), np.zeros(n, np.int64), np.zeros(n),
            np.zeros(5, np.int64), np.zeros(5, np.int64), np.zeros(5), np.zeros(T, np.int64), np.zeros(n, np.int64),
            np.zeros(NB_SYM, np.int64), np.zeros(NB_SYM),
            np.zeros((NB_SYM, 6), np.int64), np.zeros((NB_SYM, 6), np.int64), np.zeros((NB_SYM, 6)), np.zeros((NB_SYM, 6)),
            np.zeros((5, NB_SYM), np.int64), np.zeros((5, NB_SYM), np.int64), np.zeros((5, NB_SYM), np.int64), np.zeros((5, NB_SYM), np.int64),
            np.zeros(4, np.int64), np.zeros(4), np.zeros((8, B), np.int64), np.zeros((4, B)),
            np.zeros((B, 5), np.int64), np.zeros((B, 5), np.int64), np.zeros((6, cards), np.int64))


def _nb_to_stats(ST, names, profile_for) -> dict[str, Any]:
    (st_i, st_f, st_yv, st_cbg, st_cfg, st_idx_s, st_idx_h, st_idx_p, st_rule_s, st_rule_h, st_rule_p, st_tab,
     st_dead, st_sh, st_spay, st_bg_lh, st_fg_lh, st_bg_lp, st_fg_lp, st_bg_init, st_bg_drop, st_fg_init, st_fg_drop,
     st_jp_hits, st_jp_pay, b_i, b_f, b_cbg, b_cfg, draws) = ST
    s = _empty_stats()
    I = ["rounds", "capped_rounds", "bg_hit_spins", "fg_hit_spins", "fg_spins", "fg_triggers", "retriggers", "cascades_bg",
         "cascades_fg", "special_symbol_cnt", "bg_trigger_fg_cnt", "bg_yellow_seen", "fg_yellow_seen", "bg_yellow_used",
         "fg_yellow_used", "bg_peak_frame_sum", "bg_peak_frame_max", "fg_end_frame_sum", "fg_end_frame_max", "max_mult",
         "fg_bigframe_spins", "fg_bigframe_dead", "fg_post_retrigger_spins", "fg_post_retrigger_hits", "jp_events",
         "retry_total", "retry_limit_exceeded", "retry_limit_bg_range", "retry_limit_bg_freegame", "retry_limit_fg",
         "ceiling_reroll_bg", "ceiling_reroll_fg", "bf_entry_win_cnt"]
    for i, k in enumerate(I):
        s[k] = int(st_i[i])
    for i, k in enumerate(["coin_in", "pay_bg", "pay_fg", "pay_jp", "win_x_sum", "win_x_square", "max_win_x",
                           "bg_trigger_fg_pay", "fg_post_retrigger_pay"]):
        s[k] = float(st_f[i])
    s["jp_hits"] = [int(x) for x in st_jp_hits]; s["jp_pay_by"] = [float(x) for x in st_jp_pay]
    s["yellow_values"] = Counter({v: int(c) for v, c in enumerate(st_yv) if c})
    s["combo_bg"] = Counter({c: int(n) for c, n in enumerate(st_cbg) if n})
    s["combo_fg"] = Counter({c: int(n) for c, n in enumerate(st_cfg) if n})
    for i in range(len(st_idx_s)):
        if st_idx_s[i]:
            s["fg_index_spins"][i] = int(st_idx_s[i]); s["fg_index_hits"][i] = int(st_idx_h[i]); s["fg_index_pay"][i] = float(st_idx_p[i])
        if st_dead[i]:
            s["fg_dead_runs"][i] = int(st_dead[i])
    for r in range(5):
        if st_rule_s[r]:
            s["fg_rule_spins"][RULE_NAMES[r]] = int(st_rule_s[r]); s["fg_rule_hits"][RULE_NAMES[r]] = int(st_rule_h[r])
            s["fg_rule_pay"][RULE_NAMES[r]] = float(st_rule_p[r])
    for t, n in enumerate(st_tab):
        if n:
            s["fg_table_spins"][names[t]] = int(n)
    for sym in range(NB_SYM):
        if st_sh[sym]:
            s["symbol_hits"][sym] = int(st_sh[sym]); s["symbol_pay"][sym] = float(st_spay[sym])
        for ln in range(6):
            if st_bg_lh[sym, ln]:
                s["bg_symbol_length_hits"][(sym, ln)] = int(st_bg_lh[sym, ln]); s["bg_symbol_length_pay"][(sym, ln)] = float(st_bg_lp[sym, ln])
            if st_fg_lh[sym, ln]:
                s["fg_symbol_length_hits"][(sym, ln)] = int(st_fg_lh[sym, ln]); s["fg_symbol_length_pay"][(sym, ln)] = float(st_fg_lp[sym, ln])
        for r in range(5):
            for key, arr in (("bg_initial_symbols", st_bg_init), ("bg_drop_symbols", st_bg_drop),
                             ("fg_initial_symbols", st_fg_init), ("fg_drop_symbols", st_fg_drop)):
                if arr[r, sym]:
                    s[key][(r, sym)] = int(arr[r, sym])
    rows_i = ["bucket_bg_cnt", "bucket_fg_cnt", "bucket_bf_cnt", "bucket_trigger_cnt", "bucket_fg_spins", "bucket_fg_hit",
              "bucket_fg_end_frame", "bucket_bg_yellow"]
    for i, k in enumerate(rows_i):
        s[k] = [int(x) for x in b_i[i]]
    for i, k in enumerate(["bucket_bg_pay", "bucket_fg_pay", "bucket_bf_pay", "bucket_trigger_pay"]):
        s[k] = [float(x) for x in b_f[i]]
    s["bucket_bg_combo"] = [[int(x) for x in row] for row in b_cbg]
    s["bucket_fg_combo"] = [[int(x) for x in row] for row in b_cfg]
    for si, sec in enumerate(NB_SECTIONS):
        for ci in range(draws.shape[1]):
            if draws[si, ci]:
                s["card_draws"][(profile_for(sec), sec, ci)] = int(draws[si, ci])
    return s


def _simulate_chunk_nb(rounds: int, bet_mode: int, base_bet: float, seed: int,
                       card_enabled: bool, newbie: bool) -> dict[str, Any]:
    G, F, C, K, J, names = _nb_build(bet_mode, base_bet, card_enabled, newbie)
    max_fs = int(F[8][0])
    W = _nb_work(len(names), max_fs)
    ST = _nb_stats_arrays(len(names), max_fs, C[0].shape[1])
    _nb_chunk(int(rounds), int(bet_mode), _mt_key(seed), G, F, C, K, J, W, ST)
    profile = "newbie" if newbie else "oldhand"
    return _nb_to_stats(ST, names, lambda sec: "oldhand" if sec in ("buy_feature", "super_feature") else profile)


# ===== 統計 =====

def wager_for_mode(mode: int, base_bet: float) -> float:
    return base_bet * float(CFG["bet_modes"][MODE_KEY[mode]]["cost_multiplier"])


def bet_tier_name(bet_tier_amount: float, big_amount: float | None = None) -> str:
    """數學模型規範 §1.7.1、天花板說明 §1.1（2026-11-26 新分級）：小 Bet（<= $1）看 bet_tier_amount（NB／EB 實際押注、BF／SF 基礎押注）；
    大 Bet（> $300）看基礎押注 big_amount（對齊 SPS isHighBet()）。未給 big_amount 時同 bet_tier_amount。"""
    big_amount = bet_tier_amount if big_amount is None else big_amount
    if bet_tier_amount <= 1.0:
        return "small_bet"
    if big_amount <= 300.0:
        return "medium_bet"
    return "big_bet"


def threshold_index(multiplier: float) -> int:
    for index, upper in enumerate(MULTIPLIER_THRESHOLDS):
        if multiplier <= upper:
            return index
    return len(MULTIPLIER_THRESHOLDS) - 1


def _empty_stats() -> dict[str, Any]:
    buckets = len(MULTIPLIER_THRESHOLDS)
    return {
        "pay_jp": 0.0, "jp_events": 0, "jp_hits": [0, 0, 0, 0], "jp_pay_by": [0.0, 0.0, 0.0, 0.0],
        "rounds": 0, "coin_in": 0.0, "pay_bg": 0.0, "pay_fg": 0.0,
        "win_x_sum": 0.0, "win_x_square": 0.0, "max_win_x": 0.0, "capped_rounds": 0,
        "bg_hit_spins": 0, "fg_hit_spins": 0, "fg_spins": 0, "fg_triggers": 0,
        "retriggers": 0, "cascades_bg": 0, "cascades_fg": 0,
        "special_symbol_cnt": 0, "bg_trigger_fg_cnt": 0, "bg_trigger_fg_pay": 0.0,
        "bg_yellow_seen": 0, "fg_yellow_seen": 0, "bg_yellow_used": 0, "fg_yellow_used": 0,
        "yellow_values": Counter(), "bg_peak_frame_sum": 0, "bg_peak_frame_max": 0,
        "fg_end_frame_sum": 0, "fg_end_frame_max": 0, "max_mult": 1,
        "fg_index_spins": Counter(), "fg_index_hits": Counter(), "fg_index_pay": Counter(),
        "fg_rule_spins": Counter(), "fg_rule_hits": Counter(), "fg_rule_pay": Counter(), "fg_table_spins": Counter(),
        "fg_bigframe_spins": 0, "fg_bigframe_dead": 0, "fg_dead_runs": Counter(),
        "fg_post_retrigger_spins": 0, "fg_post_retrigger_hits": 0, "fg_post_retrigger_pay": 0.0,
        "combo_bg": Counter(), "combo_fg": Counter(),
        "bg_symbol_length_pay": Counter(), "fg_symbol_length_pay": Counter(),
        "symbol_hits": Counter(), "symbol_pay": Counter(),
        "bg_symbol_length_hits": Counter(), "fg_symbol_length_hits": Counter(),
        "bg_initial_symbols": Counter(), "bg_drop_symbols": Counter(),
        "fg_initial_symbols": Counter(), "fg_drop_symbols": Counter(),
        "retry_total": 0, "retry_limit_exceeded": 0, "retry_limit_bg_range": 0,
        "retry_limit_bg_freegame": 0, "retry_limit_fg": 0,
        "ceiling_reroll_bg": 0, "ceiling_reroll_fg": 0, "bf_entry_win_cnt": 0,
        "card_draws": Counter(),
        # Multiplier Line 分桶
        "bucket_bg_cnt": [0] * buckets, "bucket_bg_pay": [0.0] * buckets,
        "bucket_fg_cnt": [0] * buckets, "bucket_fg_pay": [0.0] * buckets,
        "bucket_bf_cnt": [0] * buckets, "bucket_bf_pay": [0.0] * buckets,
        "bucket_trigger_cnt": [0] * buckets, "bucket_trigger_pay": [0.0] * buckets,
        "bucket_fg_hit": [0] * buckets, "bucket_fg_spins": [0] * buckets,
        "bucket_fg_end_frame": [0] * buckets, "bucket_bg_yellow": [0] * buckets,
        "bucket_bg_combo": [[0] * 5 for _ in range(buckets)],
        "bucket_fg_combo": [[0] * 5 for _ in range(buckets)],
    }


def _accumulate(stats: dict[str, Any], result: RoundResult, wager: float,
                base_bet: float, bet_mode: int) -> None:
    stats["rounds"] += 1
    stats["coin_in"] += wager
    stats["pay_bg"] += result.pay_bg
    stats["pay_fg"] += result.pay_fg
    stats["pay_jp"] += result.pay_jp
    stats["jp_events"] += result.jp_events
    for k, prize in result.jp_hits:
        stats["jp_hits"][k] += 1
        stats["jp_pay_by"][k] += prize
    win_x = result.pay / wager
    stats["win_x_sum"] += win_x
    stats["win_x_square"] += win_x * win_x
    stats["max_win_x"] = max(stats["max_win_x"], win_x)
    stats["capped_rounds"] += int(result.capped)
    for key in ("bg_hit_spins", "fg_hit_spins", "fg_spins", "retriggers", "cascades_bg", "cascades_fg",
                "special_symbol_cnt", "bg_trigger_fg_cnt", "bg_trigger_fg_pay", "bg_yellow_seen", "fg_yellow_seen",
                "bg_yellow_used", "fg_yellow_used", "fg_bigframe_spins", "fg_bigframe_dead",
                "fg_post_retrigger_spins", "fg_post_retrigger_hits", "fg_post_retrigger_pay"):
        stats[key] += getattr(result, key)
    stats["fg_triggers"] += int(result.fg_triggered)
    stats["max_mult"] = max(stats["max_mult"], result.max_mult)
    if bet_mode not in BUY_MODES:
        stats["combo_bg"][min(result.bg_cascade_count, 5)] += 1
        stats["bg_peak_frame_sum"] += result.bg_peak_frame
        stats["bg_peak_frame_max"] = max(stats["bg_peak_frame_max"], result.bg_peak_frame)
    if result.fg_triggered:
        stats["fg_end_frame_sum"] += result.fg_end_frame
        stats["fg_end_frame_max"] = max(stats["fg_end_frame_max"], result.fg_end_frame)
    for key in ("yellow_values", "combo_fg", "fg_index_spins", "fg_index_hits", "fg_index_pay", "fg_rule_spins",
                "fg_rule_hits", "fg_rule_pay", "fg_table_spins", "fg_dead_runs", "symbol_hits", "symbol_pay",
                "bg_symbol_length_hits", "fg_symbol_length_hits", "bg_symbol_length_pay", "fg_symbol_length_pay",
                "bg_initial_symbols", "bg_drop_symbols", "fg_initial_symbols", "fg_drop_symbols"):
        stats[key].update(getattr(result, key))

    if bet_mode in BUY_MODES:
        # 數學模型規範 §2.5：BF 的倍率判定分母是 Normal Bet 基準成本，不是購買價
        index = threshold_index(result.pay_fg / base_bet)
        stats["bucket_bf_cnt"][index] += 1
        stats["bucket_bf_pay"][index] += result.pay_fg
    elif result.fg_triggered:
        # 規範：觸發 FG 的局屬 FG 卡口徑，其 BG 得分只進 bg_trigger_fg_*_lte_upper
        index = threshold_index(result.bg_trigger_fg_pay / base_bet)
        stats["bucket_trigger_cnt"][index] += 1
        stats["bucket_trigger_pay"][index] += result.bg_trigger_fg_pay
        fg_index = threshold_index(result.pay_fg / base_bet)
        stats["bucket_fg_cnt"][fg_index] += 1
        stats["bucket_fg_pay"][fg_index] += result.pay_fg
        stats["bucket_fg_spins"][fg_index] += result.fg_spins
        stats["bucket_fg_hit"][fg_index] += result.fg_hit_spins
        stats["bucket_fg_end_frame"][fg_index] += result.fg_end_frame
        for combo, count in result.combo_fg.items():
            stats["bucket_fg_combo"][fg_index][min(max(combo, 1), 5) - 1] += count
    else:
        index = threshold_index(result.pay_bg / base_bet)
        stats["bucket_bg_cnt"][index] += 1
        stats["bucket_bg_pay"][index] += result.pay_bg
        stats["bucket_bg_yellow"][index] += result.bg_yellow_used
        stats["bucket_bg_combo"][index][min(max(result.bg_cascade_count, 1), 5) - 1] += 1


def _merge_stats(target: dict[str, Any], source: dict[str, Any]) -> None:
    for key, value in source.items():
        if isinstance(value, Counter):
            target[key].update(value)
        elif key in ("max_win_x", "max_mult", "bg_peak_frame_max", "fg_end_frame_max"):
            target[key] = max(target[key], value)
        elif isinstance(value, list):
            for index, item in enumerate(value):
                if isinstance(item, Counter):
                    target[key][index].update(item)
                elif isinstance(item, list):
                    for sub, subvalue in enumerate(item):
                        target[key][index][sub] += subvalue
                else:
                    target[key][index] += item
        else:
            target[key] += value


def _simulate_chunk_py(rounds: int, bet_mode: int, base_bet: float, seed: int,
                    card_enabled: bool, newbie: bool) -> dict[str, Any]:
    wager = wager_for_mode(bet_mode, base_bet)
    engine = CalaveraParty(CFG, CFG_RTP or None, seed, base_bet, card_enabled, newbie)
    stats = _empty_stats()
    for _ in range(rounds):
        _accumulate(stats, engine.round(bet_mode), wager, base_bet, bet_mode)
    stats["retry_total"] = engine.retry_total
    stats["retry_limit_exceeded"] = engine.retry_limit_exceeded
    stats["retry_limit_bg_range"] = engine.retry_limit_bg_range
    stats["retry_limit_bg_freegame"] = engine.retry_limit_bg_freegame
    stats["retry_limit_fg"] = engine.retry_limit_fg
    stats["ceiling_reroll_bg"] = engine.ceiling_reroll_bg
    stats["ceiling_reroll_fg"] = engine.ceiling_reroll_fg
    stats["bf_entry_win_cnt"] = engine.bf_entry_win
    stats["card_draws"].update(engine.card_draws)
    return stats


def _simulate_chunk(rounds: int, bet_mode: int, base_bet: float, seed: int,
                    card_enabled: bool, newbie: bool) -> dict[str, Any]:
    if HAS_NUMBA:
        return _simulate_chunk_nb(rounds, bet_mode, base_bet, seed, card_enabled, newbie)
    return _simulate_chunk_py(rounds, bet_mode, base_bet, seed, card_enabled, newbie)


def _init_worker(cfg: dict[str, Any], cfg_rtp: dict[str, Any], jackpot_active: bool = True) -> None:
    """多程序 worker 初始化：Windows 以 spawn 啟動，需把主程序載入的 config 傳進來。"""
    global CFG, CFG_RTP, JACKPOT_ACTIVE
    CFG, CFG_RTP, JACKPOT_ACTIVE = cfg, cfg_rtp, jackpot_active
    bind_symbols(cfg)


def run_simulation(total_rounds: int, bet_mode: int, base_bet: float, threads: int,
                   card_enabled: bool, newbie: bool) -> dict[str, Any]:
    per_thread = [total_rounds // threads] * threads
    for index in range(total_rounds % threads):
        per_thread[index] += 1
    assert sum(per_thread) == total_rounds

    # Warm-up（不計時）
    _simulate_chunk(min(200, max(1, total_rounds)), bet_mode, base_bet,
                    RNG_SEED - 1, card_enabled, newbie)

    started = time.perf_counter()
    merged = _empty_stats()
    if threads == 1:
        merged = _simulate_chunk(total_rounds, bet_mode, base_bet, RNG_SEED, card_enabled, newbie)
    else:
        # 2026-10-06：ThreadPool 受 GIL 限制實際只用 1 核（1e8 跑 3.5 小時）；改多程序，worker 以 initializer 接收 config
        with ProcessPoolExecutor(max_workers=threads, initializer=_init_worker, initargs=(CFG, CFG_RTP, JACKPOT_ACTIVE)) as pool:
            futures = [
                pool.submit(_simulate_chunk, count, bet_mode, base_bet,
                            RNG_SEED + index * 7919, card_enabled, newbie)
                for index, count in enumerate(per_thread) if count > 0
            ]
            for future in futures:
                _merge_stats(merged, future.result())
    duration = time.perf_counter() - started
    return {"stats": merged, "duration": duration}


# ===== 報表 / Console =====

def mode_name(mode: int) -> str:
    return {MODE_NORMALBET: "Normal Bet", MODE_EXTRABET: "Extra Bet", MODE_SUPERFEATURE: "Super Feature"}.get(mode, "Buy Feature")


def calculated_metrics(result: dict[str, Any]) -> dict[str, Any]:
    s = result["stats"]
    rounds = max(1, s["rounds"])
    coin_in = max(1e-12, s["coin_in"])
    pay_total = s["pay_bg"] + s["pay_fg"]
    mean = s["win_x_sum"] / rounds
    variance = max(0.0, s["win_x_square"] / rounds - mean * mean)
    fg_triggers = s["fg_triggers"]
    fg_spins = s["fg_spins"]
    special = int(s["special_symbol_cnt"])
    return {
        "rounds": s["rounds"],
        "coin_in_per_round": s["coin_in"] / rounds,
        "rtp_total": (pay_total + s["pay_jp"]) / coin_in,
        "rtp_link": (s["jp_pay_by"][0] + s["jp_pay_by"][1]) / coin_in,    # GRAND／MAJOR（連機累進）
        "rtp_bonus": (s["jp_pay_by"][2] + s["jp_pay_by"][3]) / coin_in,   # MINOR／MINI（固定倍數）
        "rtp_game": pay_total / coin_in,
        "rtp_bg": s["pay_bg"] / coin_in,
        "rtp_fg": s["pay_fg"] / coin_in,
        "hit_rate_bg": s["bg_hit_spins"] / rounds,
        "hit_rate_fg": s["fg_hit_spins"] / max(1, fg_spins),
        "fg_trigger_rate": fg_triggers / rounds,
        "fg_trigger_cycle": rounds / fg_triggers if fg_triggers else math.inf,
        "retrigger_trigger_rate": s["retriggers"] / max(1, fg_spins),
        "retrigger_trigger_cycle": fg_spins / s["retriggers"] if s["retriggers"] else math.inf,
        "avg_fg_spins": fg_spins / fg_triggers if fg_triggers else 0.0,
        "special_symbol_cnt": special,
        "SCR": special / rounds * 10_000_000_000,
        "max_win_x": s["max_win_x"],
        "capped_rounds": s["capped_rounds"],
        "volatility_std": math.sqrt(variance),
        "standard_error": math.sqrt(variance) / math.sqrt(rounds),
    }


def _ceiling_text() -> str:
    """天花板設定（config base 的 ceiling＋層級 ceiling_bet）；沒有設定時 off。"""
    ceiling, bet = (CFG_RTP or {}).get("ceiling") or {}, float((CFG_RTP or {}).get("ceiling_bet") or 0)
    if not ceiling or bet <= 0:
        return "off"
    bg, fg = float(ceiling["bg_pay_limit"]), float(ceiling["fg_pay_limit"])
    return f"BG ${bg:,.0f}／FG ${fg:,.0f} @ 底注 ${bet:g}（BG {bg / bet:,.2f}x／FG {fg / bet:,.2f}x）"


def _trigger_within_cap(s: dict[str, Any], profile: str, section: str) -> tuple[int, float]:
    """自然機率（Card Off）下，BG 觸發 FG 那把得分 ≤ 該 Profile BG Trigger Cap（base_game 卡組最高有權重區間上限）的次數與得分。"""
    cards = (CFG_RTP or {}).get("card_system", {}).get("profiles", {}).get(profile, {}).get(section) or []
    caps = [float(c["max"]) for c in cards if c.get("type") == "range" and float(c.get("weight", 0)) > 0]
    cap = max(caps) if caps else math.inf
    idx = [i for i, upper in enumerate(MULTIPLIER_THRESHOLDS) if upper <= cap]
    return (int(sum(s["bucket_trigger_cnt"][i] for i in idx)), float(sum(s["bucket_trigger_pay"][i] for i in idx)))


def common_summary_sections(result: dict[str, Any]) -> list[list[tuple[str, Any]]]:
    s = result["stats"]
    m = calculated_metrics(result)
    # 2026-10-21：自然機率報表的觸發 FG 那把依新老手 BG Trigger Cap 分開統計（新手上限 ≤ 老手，較多大倍數被擋）
    trigger_rows: list[tuple[str, Any]] = [("bg_trigger_fg_cnt", s["bg_trigger_fg_cnt"]),
                                           ("bg_trigger_fg_pay", s["bg_trigger_fg_pay"])]
    if not result["card_system_enabled"] and result["bet_mode"] not in BUY_MODES:
        section = "eb_base_game" if result["bet_mode"] == MODE_EXTRABET else "base_game"
        old_cnt, old_pay = _trigger_within_cap(s, "oldhand", section)
        new_cnt, new_pay = _trigger_within_cap(s, "newbie", section)
        trigger_rows = [("bg_trigger_fg_cnt", old_cnt), ("bg_trigger_fg_pay", old_pay),
                        ("bg_trigger_fg_cnt_newbie", new_cnt), ("bg_trigger_fg_pay_newbie", new_pay)]
    sections: list[list[tuple[str, Any]]] = [
        [("game_name", result["game_name"]), ("game_id", result["game_id"])],
        [("config_file", result["config_file"]),
         ("config_tier", result["config_tier"]),
         ("math_version", result["math_version"]),
         ("card_system", "on" if result["card_system_enabled"] else "off")],
        [("bet_mode", mode_name(result["bet_mode"])),
         ("bet_multi", result["bet_multi"]),
         ("feature_price_multiplier", result["feature_price_multiplier"]),
         ("base_bet", result["base_bet"]),
         ("bet_amount", result["bet_amount"]),
         ("bet_tier_amount", result["bet_tier_amount"]),
         ("bet_tier", result["bet_tier"]),
         ("jackpot", result["jackpot"]),
         ("coin_in", m["coin_in_per_round"]),
         ("total_rounds", s["rounds"]),
         ("duration", result["duration"])],
        [("rtp_total", m["rtp_total"]), ("rtp_link", m["rtp_link"]),
         ("rtp_bonus", m["rtp_bonus"]), ("rtp_game", m["rtp_game"]),
         ("rtp_bg", m["rtp_bg"]), ("rtp_fg", m["rtp_fg"]),
         ("hit_rate_bg", m["hit_rate_bg"]), ("hit_rate_fg", m["hit_rate_fg"]),
         ("fg_trigger_rate", (m["fg_trigger_rate"], m["fg_trigger_cycle"])),
         ("retrigger_trigger_rate", (m["retrigger_trigger_rate"], m["retrigger_trigger_cycle"])),
         ("avg_fg_spins", m["avg_fg_spins"])],
        [*trigger_rows,
         ("special_symbol_cnt", m["special_symbol_cnt"]),
         ("SCR", m["SCR"])],
        [("max_win_x", m["max_win_x"]), ("capped_rounds", m["capped_rounds"]),
         ("volatility_std", m["volatility_std"]), ("standard_error", m["standard_error"])],
    ]
    if result["card_system_enabled"]:
        sections.extend([
            [("card_system_profile", result["card_system_profile"]),
             ("card_retry_limit", CARD_RETRY_LIMIT),
             ("retry_total", s["retry_total"]),
             ("avg_retry", s["retry_total"] / max(1, s["rounds"]))],
            [("retry_limit_exceeded", s["retry_limit_exceeded"]),
             ("retry_limit_bg_range", s["retry_limit_bg_range"]),
             ("retry_limit_bg_freegame", s["retry_limit_bg_freegame"]),
             ("retry_limit_fg", s["retry_limit_fg"])],
            [("ceiling", _ceiling_text()),
             ("ceiling_reroll_bg", s.get("ceiling_reroll_bg", 0)),
             ("ceiling_reroll_fg", s.get("ceiling_reroll_fg", 0))],
        ])
    if result["bet_mode"] in BUY_MODES:   # 進場盤照常判獎，有得分次數必須為 0（§2.8.1）
        sections.append([("bf_entry_win_cnt", s.get("bf_entry_win_cnt", 0))])
    return sections


def game_info_rows(result: dict[str, Any]) -> list[tuple[str, Any]]:
    s = result["stats"]
    rounds = max(1, s["rounds"])
    fg_spins = max(1, s["fg_spins"])
    fg_triggers = max(1, s["fg_triggers"])
    coin = max(1e-12, s["coin_in"])
    rows: list[tuple[str, Any]] = [
        ("jp_events_per_round", s["jp_events"] / rounds),
        ("jp_hits_G/M/m/mini", " / ".join(str(n) for n in s["jp_hits"])),
        ("jp_rtp_G/M/m/mini", " / ".join(f"{v / coin * 100:.4f}%" for v in s["jp_pay_by"])),
        ("avg_cascades_bg", s["cascades_bg"] / rounds),
        ("avg_cascades_fg", s["cascades_fg"] / fg_spins),
        ("yellow_seen_bg_rate", s["bg_yellow_seen"] / rounds),
        ("yellow_seen_fg_rate", s["fg_yellow_seen"] / fg_spins),
        ("yellow_used_per_spin_bg", s["bg_yellow_used"] / rounds),
        ("yellow_used_per_spin_fg", s["fg_yellow_used"] / fg_spins),
        ("avg_peak_frame_bg", s["bg_peak_frame_sum"] / rounds),
        ("max_peak_frame_bg", s["bg_peak_frame_max"]),
        ("avg_end_frame_fg", s["fg_end_frame_sum"] / fg_triggers),
        ("max_end_frame_fg", s["fg_end_frame_max"]),
        ("max_frame_multiplier", s["max_mult"]),
        ("bigframe_dead_fg_rate", s["fg_bigframe_dead"] / max(1, s["fg_bigframe_spins"])),
        ("post_retrigger_hit_rate", s["fg_post_retrigger_hits"] / max(1, s["fg_post_retrigger_spins"])),
        ("post_retrigger_avg_win_x", s["fg_post_retrigger_pay"] / max(1, s["fg_post_retrigger_spins"]) / max(1e-12, result["base_bet"])),
        ("fg_spin_avg_win_x", s["pay_fg"] / fg_spins / max(1e-12, result["base_bet"])),
    ]
    short = {"good_slot": "good", "retrigger_boost": "boost", "dead_streak": "dead", "frame_tier": "tier", "normal": "normal"}
    for rule, name in short.items():
        spins = s["fg_rule_spins"][rule]
        rows.append((f"fg_{name}_share", spins / fg_spins))
        rows.append((f"fg_{name}_hit_rate", s["fg_rule_hits"][rule] / max(1, spins)))
        rows.append((f"fg_{name}_avg_win_x", s["fg_rule_pay"][rule] / max(1, spins) / max(1e-12, result["base_bet"])))
    return rows


COUNT_KEYS = {
    "total_rounds", "bg_trigger_fg_cnt", "bg_trigger_fg_cnt_newbie", "special_symbol_cnt", "SCR", "retry_total",
    "retry_limit_exceeded", "retry_limit_bg_range", "retry_limit_bg_freegame",
    "retry_limit_fg", "ceiling_reroll_bg", "ceiling_reroll_fg", "bf_entry_win_cnt", "capped_rounds", "max_peak_frame_bg", "max_end_frame_fg", "max_frame_multiplier",
}


def _display_value(key: str, value: Any) -> str:
    if key == "duration":
        return f"{float(value):05.2f} sec"
    if key in COUNT_KEYS:
        return f"{int(value):,}"
    if key == "card_retry_limit":
        return str(int(value))
    if key in {"bg_trigger_fg_pay", "bg_trigger_fg_pay_newbie"}:
        return f"{float(value):,.0f}"
    if key in {"coin_in", "base_bet", "bet_amount", "bet_tier_amount"}:
        return f"{float(value):.2f}"
    if key in {"fg_trigger_rate", "retrigger_trigger_rate"}:
        rate, cycle = value
        unit = "spins" if key == "fg_trigger_rate" else "free spins"
        cycle_text = "N/A" if not math.isfinite(float(cycle)) else f"{float(cycle):.2f} {unit}"
        return f"{float(rate):.4%} (cycle {cycle_text})"
    if key.startswith("rtp_") or key in {"hit_rate_bg", "hit_rate_fg"} or key.endswith("_share"):
        return f"{float(value):.4%}"
    if key.endswith("_rate"):
        return f"{float(value):.6%}"
    if key == "avg_fg_spins":
        return f"{float(value):.2f} spins"
    if key == "max_win_x":
        return f"{float(value):,.2f} x"
    if key in {"avg_retry", "volatility_std", "standard_error"} or key.endswith("_win_x") or key.startswith("avg_"):
        return f"{float(value):05.2f}"
    if isinstance(value, float):
        return f"{value:.6f}"
    return str(value)


def overview_rows(result: dict[str, Any]) -> list[tuple[str, str]]:
    flat = [row for section in common_summary_sections(result) for row in section]
    return [(key, _display_value(key, value)) for key, value in flat + game_info_rows(result)]


def print_console(result: dict[str, Any]) -> None:
    for section in common_summary_sections(result):
        for key, value in section:
            print(f"{key:<28}{_display_value(key, value)}")
        print()
    print("<< By Game Info >>")
    for key, value in game_info_rows(result):
        print(f"{key:<28}{_display_value(key, value)}")
    print()


def multiplier_line_frame(result: dict[str, Any]) -> pd.DataFrame:
    s = result["stats"]
    rows = []
    trigger_cnt_cum = 0
    trigger_pay_cum = 0.0
    has_bf = result["bet_mode"] in BUY_MODES
    for index, upper in enumerate(MULTIPLIER_THRESHOLDS):
        if index == 0:
            interval = "0"
        else:
            interval = f"{float(MULTIPLIER_THRESHOLDS[index - 1]):.1f} < X <= {float(upper):.1f}"
        trigger_cnt_cum += s["bucket_trigger_cnt"][index]
        trigger_pay_cum += s["bucket_trigger_pay"][index]
        row: dict[str, Any] = {
            "Interval": interval,
            "base_game_cnt": s["bucket_bg_cnt"][index],
            "base_game_pay": s["bucket_bg_pay"][index],
            "free_game_cnt": s["bucket_fg_cnt"][index],
            "free_game_pay": s["bucket_fg_pay"][index],
        }
        if has_bf:
            row["free_game_cnt_BF"] = s["bucket_bf_cnt"][index]
            row["free_game_pay_BF"] = s["bucket_bf_pay"][index]
        row["Interval_Upper"] = upper
        row["bg_trigger_fg_cnt_lte_upper"] = trigger_cnt_cum
        row["bg_trigger_fg_pay_lte_upper"] = trigger_pay_cum
        fg_spins = s["bucket_fg_spins"][index]
        row["FG_Hit_Rate"] = s["bucket_fg_hit"][index] / fg_spins if fg_spins else 0.0
        row["FG_Spin_Count"] = fg_spins
        bg_cnt = s["bucket_bg_cnt"][index]
        row["BG_Avg_Yellow_Used"] = s["bucket_bg_yellow"][index] / bg_cnt if bg_cnt else 0.0
        row["FG_Avg_End_Frame"] = s["bucket_fg_end_frame"][index] / s["bucket_fg_cnt"][index] if s["bucket_fg_cnt"][index] else 0.0

        bg_combo_total = max(1, sum(s["bucket_bg_combo"][index]))
        for combo in range(5):
            label = f"BG_Combo_{combo + 1}{'+' if combo == 4 else ''}_Rate"
            row[label] = s["bucket_bg_combo"][index][combo] / bg_combo_total
        fg_combo_total = max(1, sum(s["bucket_fg_combo"][index]))
        for combo in range(5):
            label = f"FG_Combo_{combo + 1}{'+' if combo == 4 else ''}_Rate"
            row[label] = s["bucket_fg_combo"][index][combo] / fg_combo_total
        rows.append(row)
    return pd.DataFrame(rows)


def symbol_frame(result: dict[str, Any]) -> pd.DataFrame:
    s = result["stats"]
    names = CFG["symbol_names"]
    total_hits = max(1, sum(s["symbol_hits"].values()))
    total_pay = max(1e-12, sum(s["symbol_pay"].values()))
    rows = []
    for symbol in SCORE_SYMBOLS:
        rows.append({
            "symbol_id": symbol,
            "symbol": names[str(symbol)],
            "ways_hits": s["symbol_hits"][symbol],
            "hit_share": s["symbol_hits"][symbol] / total_hits,
            "pay": s["symbol_pay"][symbol],
            "pay_share": s["symbol_pay"][symbol] / total_pay,
            "hits_3": s["bg_symbol_length_hits"][(symbol, 3)] + s["fg_symbol_length_hits"][(symbol, 3)],
            "hits_4": s["bg_symbol_length_hits"][(symbol, 4)] + s["fg_symbol_length_hits"][(symbol, 4)],
            "hits_5": s["bg_symbol_length_hits"][(symbol, 5)] + s["fg_symbol_length_hits"][(symbol, 5)],
        })
    return pd.DataFrame(rows)


def feature_frame(result: dict[str, Any]) -> pd.DataFrame:
    s = result["stats"]
    rounds = max(1, s["rounds"])
    fg_spins = max(1, s["fg_spins"])
    used = max(1, sum(s["yellow_values"].values()))
    rows = [
        ("yellow_seen_spins_bg", s["bg_yellow_seen"]), ("yellow_seen_spins_fg", s["fg_yellow_seen"]),
        ("yellow_used_bg", s["bg_yellow_used"]), ("yellow_used_fg", s["fg_yellow_used"]),
        ("avg_peak_frame_bg", s["bg_peak_frame_sum"] / rounds), ("max_peak_frame_bg", s["bg_peak_frame_max"]),
        ("avg_end_frame_fg", s["fg_end_frame_sum"] / max(1, s["fg_triggers"])), ("max_end_frame_fg", s["fg_end_frame_max"]),
        ("max_frame_multiplier", s["max_mult"]),
        ("bigframe_spins_fg", s["fg_bigframe_spins"]), ("bigframe_dead_fg", s["fg_bigframe_dead"]),
        ("bigframe_dead_rate_fg", s["fg_bigframe_dead"] / max(1, s["fg_bigframe_spins"])),
        ("post_retrigger_spins", s["fg_post_retrigger_spins"]), ("post_retrigger_hits", s["fg_post_retrigger_hits"]),
        ("post_retrigger_pay", s["fg_post_retrigger_pay"]),
        ("max_win_x", s["max_win_x"]), ("capped_rounds", s["capped_rounds"]),
        ("avg_cascades_bg", s["cascades_bg"] / rounds), ("avg_cascades_fg", s["cascades_fg"] / fg_spins),
    ]
    rows += [(f"yellow_used_x{v}_share", s["yellow_values"][v] / used) for v in sorted(s["yellow_values"])]
    rows += [(f"fg_table_{name}_share", s["fg_table_spins"][name] / fg_spins) for name in sorted(s["fg_table_spins"])]
    rows += [(f"fg_dead_run_{n}", s["fg_dead_runs"][n]) for n in sorted(s["fg_dead_runs"])]
    return pd.DataFrame(rows, columns=["Index", "Value"])


def fg_spin_index_frame(result: dict[str, Any]) -> pd.DataFrame:
    """FG 第 i 局的得分率與平均得分（看前 3 局、最後 5 局的好事節奏）。"""
    s = result["stats"]
    base = max(1e-12, result["base_bet"])
    rows = []
    for index in sorted(s["fg_index_spins"]):
        spins = s["fg_index_spins"][index]
        rows.append({"fg_spin": index, "spins": spins, "hit_rate": s["fg_index_hits"][index] / spins,
                     "avg_win_x": s["fg_index_pay"][index] / spins / base})
    return pd.DataFrame(rows, columns=["fg_spin", "spins", "hit_rate", "avg_win_x"])


def fg_rule_frame(result: dict[str, Any]) -> pd.DataFrame:
    """FG 隱性控制各規則的使用率、得分率與平均得分。"""
    s = result["stats"]
    base = max(1e-12, result["base_bet"])
    total = max(1, s["fg_spins"])
    rows = []
    for rule in ("good_slot", "retrigger_boost", "dead_streak", "frame_tier", "normal"):
        spins = s["fg_rule_spins"][rule]
        rows.append({"rule": rule, "spins": spins, "share": spins / total,
                     "hit_rate": s["fg_rule_hits"][rule] / spins if spins else 0.0,
                     "avg_win_x": s["fg_rule_pay"][rule] / spins / base if spins else 0.0})
    return pd.DataFrame(rows, columns=["rule", "spins", "share", "hit_rate", "avg_win_x"])


# ===== 報表檔名 =====

def format_rounds_tag(total_rounds: int) -> str:
    exponent = round(math.log10(total_rounds)) if total_rounds > 0 else 0
    if 10 ** exponent == total_rounds:
        return f"10{exponent}"
    return str(total_rounds)


def format_base_version_tag(version: Any) -> str:
    text = str(version)
    if not text.isdigit() or len(text) != 1:
        raise ValueError(f"基礎版本必須為 1 碼，目前為 {version!r}")
    return text.zfill(2)


def format_rtp_version_tag(version: Any) -> str:
    parts = str(version).split(".")
    if len(parts) != 4:
        raise ValueError(f"RTP／Variant 版本必須為四段，目前為 {version!r}")
    out = ""
    for part in parts:
        if not part.isdigit() or len(part) > 2:
            raise ValueError(f"版本段位 {part!r} 超過 2 位數，請修正版本後再輸出報表")
        out += part.zfill(2)
    return out


def format_rtp_tag(rtp_ratio: float) -> str:
    return f"{rtp_ratio * 100:.4f}".replace(".", "")[:4]


def report_filename(result: dict[str, Any], timestamp: datetime | None = None) -> str:
    stamp = (timestamp or datetime.now()).strftime("%y%m%d%H%M")
    rounds_tag = format_rounds_tag(result["stats"]["rounds"])
    bet_mode = result["bet_mode"]
    if not result["card_system_enabled"]:
        game_id = f"{CFG['parsheet_id']}"
        version_tag = format_base_version_tag(CFG["excel_version"])
        return f"{game_id}_{version_tag}_{stamp}_betmode{bet_mode}_{rounds_tag}.xlsx"
    rtp_game_id = str(CFG_RTP.get("parsheet_id") or CFG_RTP.get("game_id"))
    series = re.match(r"\d+([A-Za-z])", str(CFG_RTP.get("config_code") or ""))   # 2026-11-20：ID 帶 A／B 版（例 H032197A），_Bet1／_Bet2／_Bet300 不進 ID
    if series:
        rtp_game_id += series.group(1).upper()
    version_tag = format_rtp_version_tag(CFG_RTP["excel_version"])
    rtp_tag = format_rtp_tag(calculated_metrics(result)["rtp_total"])
    profile = result["card_system_profile"]
    parts = [rtp_game_id, version_tag, stamp, f"betmode{bet_mode}", rounds_tag, rtp_tag, profile]
    if profile == "oldhand":
        parts.append(result["bet_tier"])
    parts.append("card")
    return "_".join(parts) + ".xlsx"


def output_report(result: dict[str, Any], output_dir: Path | None = None) -> Path:
    directory = output_dir or (BASE_DIR / "Record")
    directory.mkdir(parents=True, exist_ok=True)
    path = directory / report_filename(result)
    overview = pd.DataFrame(overview_rows(result), columns=["Index", "Value"])
    with pd.ExcelWriter(path, engine="openpyxl") as writer:
        overview.to_excel(writer, sheet_name="Overview", index=False)
        multiplier_line_frame(result).to_excel(writer, sheet_name="Multiplier Line", index=False)
        feature_frame(result).to_excel(writer, sheet_name="Feature", index=False)
        fg_spin_index_frame(result).to_excel(writer, sheet_name="FG Spin Index", index=False)
        fg_rule_frame(result).to_excel(writer, sheet_name="FG Rule", index=False)
        symbol_frame(result).to_excel(writer, sheet_name="Symbol", index=False)
        eliminate_frame(result).to_excel(writer, sheet_name="Eliminate", index=False)
        symbol_length_frame(result).to_excel(writer, sheet_name="Symbol Length", index=False)
    return path


def eliminate_frame(result: dict[str, Any]) -> pd.DataFrame:
    """消除次數分布（同 H016 報表 Eliminate 頁）：BG 每局、FG 每次免費轉。"""
    s = result["stats"]
    rows = [(("5+" if k == 5 else str(k)), s["combo_bg"].get(k, 0), s["combo_fg"].get(k, 0)) for k in range(6)]
    return pd.DataFrame(rows, columns=["combo", "BG", "FG"])


def symbol_length_frame(result: dict[str, Any]) -> pd.DataFrame:
    """各符號 3／4／5 連線命中數與派彩（同 H016 報表 Symbol Length 頁）。"""
    s = result["stats"]
    names = CFG["symbol_names"]
    rows = []
    for scene, hits_key, pay_key in (("BG", "bg_symbol_length_hits", "bg_symbol_length_pay"),
                                     ("FG", "fg_symbol_length_hits", "fg_symbol_length_pay")):
        for symbol in SCORE_SYMBOLS:
            for length in (3, 4, 5):
                rows.append((scene, names[str(symbol)], length,
                             s[hits_key][(symbol, length)], s[pay_key][(symbol, length)]))
    return pd.DataFrame(rows, columns=["scene", "symbol", "length", "hits", "pay"])


# ===== Runner =====

def build_result(stats_bundle: dict[str, Any], combo: dict[str, Any]) -> dict[str, Any]:
    bet_mode = int(combo["bet_mode"])
    base_bet = float(combo["base_bet"])
    bet_amount = wager_for_mode(bet_mode, base_bet)
    if bet_mode in BUY_MODES:
        price = float(CFG["bet_modes"][MODE_KEY[bet_mode]]["cost_multiplier"])
        bet_tier_amount = bet_amount / price
        feature_price = price
    else:
        bet_tier_amount = bet_amount
        feature_price = "n/a"
    jackpot_on = JACKPOT_ACTIVE and bool(((CFG_RTP or {}).get("jackpot") or CFG.get("jackpot") or {}).get("enabled"))
    return {
        "stats": stats_bundle["stats"],
        "duration": stats_bundle["duration"],
        "game_name": CFG["name_zh"],
        "game_id": CFG["online_game_id"],
        "parsheet_id": CFG["parsheet_id"],
        "config_file": combo["config_file"],
        "config_tier": combo["tier"] if CFG_RTP else f"{combo['tier']} (not found)",
        "math_version": CFG_RTP.get("excel_version", CFG["excel_version"]),
        "card_system_enabled": bool(combo["card_system_enabled"]) and bool(CFG_RTP),
        "card_system_profile": "newbie" if combo["card_system_is_newbie"] else "oldhand",
        "bet_mode": bet_mode,
        "bet_multi": int(round(bet_amount / base_bet)),
        "feature_price_multiplier": feature_price,
        "base_bet": base_bet,
        "bet_amount": bet_amount,
        "bet_tier_amount": bet_tier_amount,
        "bet_tier": bet_tier_name(bet_tier_amount, base_bet),
        "jackpot": "on" if jackpot_on else "off",
    }


def load_config_set(path: Path) -> dict[str, Any]:
    """一個市場一份 config（config_<產線><系列>.js）：頂層 config_name／series／game_id＋base＋tiers。"""
    data = load_js_config(path)
    if "base" not in data or "tiers" not in data:
        raise ValueError(f"{path.name} 不是 base＋tiers 格式（模擬程式規範 §2.1）")
    if data.get("game_id") != "H032":
        raise ValueError(f"{path.name} 的 game_id 必須為 H032")
    return data


def expand_tier(data: dict[str, Any], tier: str) -> dict[str, Any]:
    """base 疊上 tiers[層級]（淺層覆蓋，source 只作說明不疊入）。"""
    return {**data["base"], **{k: v for k, v in data["tiers"][tier].items() if k != "source"}}


def load_batch_configs(combo: dict[str, Any]) -> None:
    global CFG, CFG_RTP
    data = load_config_set(BASE_DIR / combo["config_file"])
    CFG = data["base"]   # 自然機率（Card System Off）用 base
    bind_symbols(CFG)
    if str(combo.get("tier", "AUTO")).upper() == "AUTO":
        mode, base_bet = int(combo["bet_mode"]), float(combo["base_bet"])
        tier_amount = base_bet if mode in BUY_MODES else wager_for_mode(mode, base_bet)
        # 新手 NB／EB 固定中 Bet（只有中 Bet 層級有 newbie）；新手 BF／SF 沒有新手表，依押注層級用 oldhand 卡組（§2.2）
        newbie_fixed = combo.get("card_system_is_newbie") and mode not in BUY_MODES
        tpl = NEWBIE_TIER if newbie_fixed else TIER_CODE[bet_tier_name(tier_amount, base_bet)]
        combo["tier"] = tpl.format(s=data["series"])
        print(f"[auto] bet_mode {mode}、base_bet {base_bet:g}（檔位金額 ${tier_amount:g}）→ {combo['config_file']} 層級 {combo['tier']}")
    CFG_RTP = expand_tier(data, combo["tier"]) if combo["tier"] in data["tiers"] else {}
    validate_config_pair(CFG, CFG_RTP or None, combo["config_file"], f"{combo['config_file']} 層級 {combo['tier']}")
    if not CFG_RTP and combo["card_system_enabled"]:
        print(f"[warn] {combo['config_file']} 沒有層級 {combo['tier']}，本批改以 Card System Off 執行。")


def validate_batch_run(combo: dict[str, Any]) -> dict[str, Any]:
    required = {"config_file", "tier", "bet_mode", "total_rounds",
                "card_system_enabled", "card_system_is_newbie", "base_bet"}
    missing = required - set(combo)
    if missing:
        raise ValueError(f"BATCH_RUNS 缺少必要欄位：{sorted(missing)}")
    if int(combo["bet_mode"]) not in SUPPORTED_BET_MODES:
        raise ValueError(f"不支援的 bet_mode {combo['bet_mode']}；本作只有 0 / 1 / 2 / 3")
    if int(combo["total_rounds"]) <= 0:
        raise ValueError("total_rounds 必須為正整數")
    if float(combo["base_bet"]) <= 0:
        raise ValueError("base_bet 必須大於 0")
    return combo


def format_board(symbols: list[list[int]], mults: list[list[int]] | None = None) -> str:
    names = CFG["symbol_names"]
    lines = []
    for row in range(4):
        cells = []
        for reel in range(5):
            text = names[str(symbols[reel][row])]
            if mults and mults[reel][row]:
                text += f"x{mults[reel][row]}"
            cells.append(f"{text:>7}")
        lines.append(" ".join(cells))
    return "\n".join(lines)


def run_single_spin_debug() -> None:
    engine = CalaveraParty(CFG, CFG_RTP or None, RNG_SEED, 1.0, False, False)
    for index in range(DEBUG_ROUNDS):
        result = engine.round(MODE_NORMALBET)
        print(f"--- debug round {index + 1} ---")
        print(f"pay_bg={result.pay_bg:.4f} pay_fg={result.pay_fg:.4f} "
              f"cascades_bg={result.cascades_bg} fg_spins={result.fg_spins} "
              f"yellow_used={result.bg_yellow_used + result.fg_yellow_used} max_mult={result.max_mult} "
              f"fg_end_frame={result.fg_end_frame} capped={result.capped}")


def run_batch(combo: dict[str, Any], index: int, total: int) -> None:
    validate_batch_run(combo)
    load_batch_configs(combo)
    print(f"=== Batch {index}/{total}: {combo} ===")
    card_enabled = bool(combo["card_system_enabled"]) and bool(CFG_RTP)
    global JACKPOT_ACTIVE
    JACKPOT_ACTIVE = JACKPOT_ENABLED and bool(combo.get("jackpot", card_enabled))   # 自然機率（Card-Off）預設不模擬彩金
    bundle = run_simulation(int(combo["total_rounds"]), int(combo["bet_mode"]),
                            float(combo["base_bet"]), THREADS,
                            card_enabled, bool(combo["card_system_is_newbie"]))
    result = build_result(bundle, combo)
    if SHOW_CONSOLE_SUMMARY:
        print_console(result)
    if OUTPUT_REPORT:
        path = output_report(result)
        print(f"report -> {path}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="H032 亡靈派對 simulator")
    parser.add_argument("--rounds", type=int, default=None)
    parser.add_argument("--bet-mode", type=int, default=None)
    parser.add_argument("--base-bet", type=float, default=None)
    parser.add_argument("--threads", type=int, default=None)
    parser.add_argument("--no-report", action="store_true")
    parser.add_argument("--debug", action="store_true")
    parser.add_argument("--card-on", action="store_true", help="Card System On（需 config 有該層級）")
    parser.add_argument("--card-off", action="store_true", help="Card System Off")
    parser.add_argument("--newbie", action="store_true", help="Profile 改為 Newbie")
    parser.add_argument("--jackpot", choices=["on", "off"], default=None, help="覆寫本批是否模擬彩金（預設 Card-On 開、Card-Off 關）")
    parser.add_argument("--tier", default=None, help="覆寫層級，例如 97A_Bet1／97A_Bet2／97A_Bet300（預設 AUTO 依押注選）")
    parser.add_argument("--config", default=None, help="覆寫 config_file（調參試驗用）")
    parser.add_argument("--seed", type=int, default=None, help="覆寫 RNG_SEED（複驗用不同種子）")
    parser.add_argument("--series", choices=["A", "B"], default=None, help="改用 config_01A.js／config_01B.js")
    return parser.parse_args()


def main() -> None:
    global RNG_SEED, RTP_SERIES
    global THREADS, OUTPUT_REPORT
    args = parse_args()
    if args.seed is not None:
        RNG_SEED = args.seed
    if args.series:
        RTP_SERIES = args.series
    if args.threads:
        THREADS = max(1, args.threads)
    if args.no_report:
        OUTPUT_REPORT = False

    runs = [dict(run) for run in BATCH_RUNS] if RUN_ALL_COMBINATIONS else [{
        "config_file": CONFIG_FILE, "tier": CONFIG_TIER,
        "bet_mode": BET_MODE, "total_rounds": TOTAL_ROUNDS,
        "card_system_enabled": CARD_SYSTEM_ENABLED,
        "card_system_is_newbie": CARD_SYSTEM_IS_NEWBIE,
        "base_bet": BASE_BET_SETTING,
    }]
    for run in runs:
        if args.rounds:
            run["total_rounds"] = args.rounds
        if args.bet_mode is not None:
            run["bet_mode"] = args.bet_mode
        if args.base_bet:
            run["base_bet"] = args.base_bet
        if args.card_on:
            run["card_system_enabled"] = True
        if args.card_off:
            run["card_system_enabled"] = False
        if args.newbie:
            run["card_system_is_newbie"] = True
        if args.jackpot:
            run["jackpot"] = args.jackpot == "on"
        if RTP_SERIES:
            run["config_file"] = f"config_01{RTP_SERIES.upper()}.js"
        if args.tier:
            run["tier"] = args.tier
        if args.config:
            run["config_file"] = args.config

    if args.debug or RUN_SINGLE_SPIN_DEBUG:
        load_batch_configs(runs[0])
        run_single_spin_debug()
        return

    for index, run in enumerate(runs, start=1):
        run_batch(run, index, len(runs))


if __name__ == "__main__":
    main()
