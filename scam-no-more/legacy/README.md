
# Scam Shield

AI-powered scam and phishing detection using NVIDIA's API.

## Requirements

- Python 3.10+
- NVIDIA API key

## Setup

1. Add your API key to `.env`.
2. Open PowerShell in the project root.
3. Start the server:

   python .\backend\server.py

4. Open:

   http://localhost:8080

## API

POST /api/analyze

Request:

{
  "message": "Your suspicious message here"
}

The API returns a JSON risk assessment.

## Security

- Never commit `.env`.
- Do not expose your NVIDIA API key in frontend JavaScript.
- Treat AI assessments as indicators, not proof.
