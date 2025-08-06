# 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
import requests

OPENROUTER_API_KEY = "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"

def get_ai_response(prompt: str) -> str:
    url = "https://openrouter.ai/api/v1/chat/completions"
    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }
    data = {
        "model": "gpt-4o-mini",  # Or "gpt-3.5-turbo"
        "messages": [
            {"role": "system", "content": "You are a helpful assistant."},
            {"role": "user", "content": prompt}
        ],
        "max_tokens": 500,
    }
    response = requests.post(url, headers=headers, json=data)
    if response.status_code == 200:
        return response.json()["choices"][0]["message"]["content"]
    else:
        return f"OpenRouter.ai error {response.status_code}: {response.text}"
