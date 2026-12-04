import os, sys, json, base64, urllib.request, pathlib, time
here = pathlib.Path(sys.argv[1]); ref = pathlib.Path(sys.argv[2]); states = sys.argv[3:]
P = json.loads((here / "prompts.json").read_text(encoding="utf-8"))
key = os.environ["GEMINI_API_KEY"]
img_b64 = base64.b64encode(ref.read_bytes()).decode()
mime = "image/png"
MODELS = ["gemini-3-pro-image", "gemini-3.1-flash-image", "gemini-2.5-flash-image"]
for st in states:
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": mime, "data": img_b64}},
                                    {"text": P["common"] + P[st]}]}],
            "generationConfig": {"responseModalities": ["TEXT", "IMAGE"]}}
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        req = urllib.request.Request(url, data=json.dumps(body).encode(), method="POST",
                                     headers={"x-goog-api-key": key, "Content-Type": "application/json"})
        try:
            d = json.load(urllib.request.urlopen(req, timeout=300))
        except urllib.error.HTTPError as e:
            print(st, model, "HTTP", e.code, e.read()[:300].decode(errors="replace")); continue
        parts = d.get("candidates", [{}])[0].get("content", {}).get("parts", [])
        imgs = [p for p in parts if "inlineData" in p or "inline_data" in p]
        if not imgs:
            print(st, model, "no image:", [p.get("text", "")[:200] for p in parts]); continue
        p = imgs[-1].get("inlineData") or imgs[-1].get("inline_data")
        ext = ".png" if "png" in p.get("mimeType", p.get("mime_type", "")) else ".jpg"
        (here / f"{st}_strip{ext}").write_bytes(base64.b64decode(p["data"]))
        print(st, model, "OK", ext); break
