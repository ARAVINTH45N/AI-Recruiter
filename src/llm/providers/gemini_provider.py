import os

from dotenv import load_dotenv

from google import genai

from src.llm.providers.base_provider import (
    BaseLLMProvider
)


class GeminiProvider(
    BaseLLMProvider
):

    def __init__(self):

        load_dotenv()

        api_key = os.getenv(
            "GEMINI_API_KEY"
        )

        if not api_key:

            raise ValueError(
                "GEMINI_API_KEY not found"
            )

        self.client = genai.Client(
            api_key=api_key
        )

    def generate(
        self,
        prompt: str
    ) -> str:

        response = (
            self.client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )
        )

        return response.text