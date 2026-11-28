import os
from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
app = Flask(__name__, static_folder=BASE_DIR, static_url_path="")

MODEL_ID = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash")


def get_gemini_client():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None
    from google import genai
    return genai.Client(api_key=api_key)


@app.get("/")
def serve_index():
    index_path = os.path.join(BASE_DIR, "index.html")
    if not os.path.exists(index_path):
        return jsonify({"error": "index.html not found in project folder."}), 404
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/health")
def health_check():
    return jsonify({
        "status": "ok",
        "gemini_configured": bool(os.environ.get("GEMINI_API_KEY", "").strip()),
        "model": MODEL_ID,
    })


@app.get("/<path:filename>")
def serve_static(filename):
    safe_path = os.path.normpath(filename)
    if safe_path.startswith("..") or os.path.isabs(safe_path):
        return jsonify({"error": "Invalid path."}), 400
    full_path = os.path.join(BASE_DIR, safe_path)
    if not os.path.isfile(full_path):
        return jsonify({"error": f"File not found: {filename}"}), 404
    return send_from_directory(BASE_DIR, safe_path)


@app.post("/api/assistant")
def assistant_chat():
    payload = request.get_json(silent=True) or {}
    message = (payload.get("message") or "").strip()
    catalog_summary = (payload.get("catalog_summary") or "").strip()

    if not message:
        return jsonify({"error": "Message is required."}), 400

    client = get_gemini_client()
    if client is None:
        return jsonify({
            "error": "GEMINI_API_KEY is not set. Set GEMINI_API_KEY before using AI Helper."
        }), 503

    try:
        from google.genai import types

        system_instruction = (
            "You are the SwiftBasket shopping assistant for customers in Pakistan. "
            "Prices are in Pakistani Rupees (Rs.). "
            "Help users find products, compare items, check coupon rules (SAVE10 for 10% off, "
            "BASKET500 for Rs. 500 off orders of Rs. 5,000 or more), and answer store questions concisely."
        )
        prompt = (
            f"Store Catalog Context:\n{catalog_summary}\n\nCustomer Query:\n{message}"
            if catalog_summary
            else message
        )

        response = client.models.generate_content(
            model=MODEL_ID,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_instruction,
                temperature=0.4,
                max_output_tokens=450,
            ),
        )
        reply_text = (response.text or "").strip() or "No response text was returned by the model."
        return jsonify({"reply": reply_text, "model": MODEL_ID})
    except Exception as exc:
        return jsonify({"error": str(exc)}), 500


if __name__ == "__main__":
    raw_port = os.environ.get("PORT", "5000").strip()
    try:
        port = int(raw_port)
    except ValueError:
        port = 5000

    print(f"Starting SwiftBasket server on http://127.0.0.1:{port}")
    app.run(host="127.0.0.1", port=port, debug=False)