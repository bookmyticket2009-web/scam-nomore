import json
import unittest
from unittest.mock import patch

import server


class ResponseParsingTests(unittest.TestCase):
    def test_extracts_valid_json(self):
        data = {"choices": [{"finish_reason": "stop", "message": {"content": json.dumps({
            "risk": "high", "score": 95, "summary": "Suspicious request.",
            "red_flags": [{"signal": "Urgency", "why": "Pressures the recipient."}],
            "safe_actions": ["Do not click the link."], "tactics": "Urgency"
        })}}]}
        result = server._validate_assessment(
            server._json_object_from_text(server._extract_text(data["choices"][0]["message"]))
        )
        self.assertEqual(result["risk"], "high")
        self.assertEqual(result["score"], 95)

    def test_empty_content_does_not_parse_reasoning(self):
        message = {"content": None, "reasoning_content": "Some internal reasoning"}
        self.assertEqual(server._extract_text(message), "")

    def test_rejects_incomplete_json(self):
        with self.assertRaises(server.ModelResponseError):
            server._json_object_from_text('{"risk": "high"')

    def test_rejects_invalid_risk(self):
        with self.assertRaises(server.ModelResponseError):
            server._validate_assessment({
                "risk": "unknown", "score": 20, "summary": "Test",
                "red_flags": [], "safe_actions": []
            })

    def test_extracts_json_with_preamble(self):
        result = server._json_object_from_text(
            'Result follows: {"risk":"low","score":5,"summary":"Looks ordinary."}'
        )
        self.assertEqual(result["risk"], "low")


if __name__ == "__main__":
    unittest.main()
