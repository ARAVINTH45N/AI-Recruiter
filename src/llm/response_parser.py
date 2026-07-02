import json
import re

from typing import Dict
from typing import Any


class LLMResponseParser:

    REQUIRED_FIELDS = [

        "semantic_fit_score",

        "technical_fit",

        "career_alignment",

        "behavioral_fit",

        "overall_recommendation",

        "justification"
    ]

    @staticmethod
    def parse(
        response_text: str
    ) -> Dict[str, Any]:

        try:

            cleaned = (
                response_text
                .replace(
                    "```json",
                    ""
                )
                .replace(
                    "```",
                    ""
                )
                .strip()
            )

            json_match = re.search(

                r"\{.*\}",

                cleaned,

                re.DOTALL
            )

            if json_match:

                cleaned = (
                    json_match.group(0)
                )

            data = json.loads(
                cleaned
            )

            for field in (

                LLMResponseParser
                .REQUIRED_FIELDS
            ):

                if field not in data:

                    raise ValueError(
                        f"Missing field: {field}"
                    )

            return data

        except Exception as e:

            raise ValueError(
                f"Invalid LLM response: {e}"
            )