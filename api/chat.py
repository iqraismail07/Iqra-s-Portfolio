"""Vercel Python serverless endpoint for Iqra AI Assistant."""

from http.server import BaseHTTPRequestHandler
import json
import os
import urllib.error
import urllib.request


def _load_local_env():
    """Load .env values when running locally without overwriting real env vars."""
    env_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env")
    if not os.path.isfile(env_path):
        return
    try:
        with open(env_path, "r", encoding="utf-8") as fh:
            for raw_line in fh:
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                key, val = line.split("=", 1)
                key = key.strip()
                val = val.strip().strip('"').strip("'")
                if key and key not in os.environ:
                    os.environ[key] = val
    except OSError:
        pass


def _call_gemini(message, context_text, history):
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        return None, "GEMINI_API_KEY is not configured."

    agent_name = os.environ.get("AI_AGENT_NAME", "Iqra AI Assistant").strip() or "Iqra AI Assistant"
    model = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip() or "gemini-2.5-flash"

    system_prompt = (
        f"You are {agent_name}, a helpful, concise, professional portfolio guide for Iqra Ismail. "
        "Answer questions strictly based on the provided portfolio context. "
        "If something is not listed in the portfolio context, say so politely and suggest reaching out via email or LinkedIn. "
        "Keep answers clear, accurate, and under 140 words.\n\n"
        f"Portfolio Context:\n{context_text}"
    )

    contents = []
    if isinstance(history, list):
        for turn in history[-6:]:
            if not isinstance(turn, dict):
                continue
            role = "user" if turn.get("role") == "user" else "model"
            text = str(turn.get("text", "")).strip()[:800]
            if text:
                contents.append({"role": role, "parts": [{"text": text}]})

    contents.append({"role": "user", "parts": [{"text": message}]})

    payload = {
        "system_instruction": {"parts": [{"text": system_prompt}]},
        "contents": contents,
        "generationConfig": {
            "temperature": 0.4,
            "maxOutputTokens": 320,
        },
    }

    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent?key={api_key}"
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        candidates = data.get("candidates") or []
        parts = (candidates[0].get("content") or {}).get("parts") or [] if candidates else []
        reply = "".join(str(p.get("text", "")) for p in parts).strip()
        if not reply:
            return None, "Empty model response."
        return reply, None
    except urllib.error.HTTPError as exc:
        return None, f"Upstream HTTP {exc.code}"
    except Exception as exc:
        return None, str(exc)


class handler(BaseHTTPRequestHandler):
    def _send_json(self, status_code, body):
        encoded = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def do_POST(self):
        _load_local_env()
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0

        if length <= 0 or length > 32768:
            self._send_json(400, {"error": "Invalid request body size."})
            return

        try:
            raw = self.rfile.read(length).decode("utf-8")
            body = json.loads(raw)
        except Exception:
            self._send_json(400, {"error": "Invalid JSON payload."})
            return

        message = str(body.get("message", "")).strip()[:1000]
        if not message:
            self._send_json(400, {"error": "Message is required."})
            return

        context_text = str(body.get("context", "")).strip()[:4000]
        history = body.get("history", [])

        reply, err = _call_gemini(message, context_text, history)
        if err:
            self._send_json(503, {"error": err})
            return

        self._send_json(200, {"reply": reply, "mode": "gemini"})
