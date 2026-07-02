from src.llm.prompts import (
    RecruiterPrompts
)

from src.llm.response_parser import (
    LLMResponseParser
)

from src.llm.providers.gemini_provider import (
    GeminiProvider
)


class RecruiterAgent:

    def __init__(self):

        self.provider = (
            GeminiProvider()
        )

    def evaluate_candidate(
        self,
        candidate_context: str,
        job_description: str
    ):

        prompt = (

            RecruiterPrompts
            .candidate_evaluation_prompt(
                candidate_context,
                job_description
            )
        )

        response_text = (

            self.provider.generate(
                prompt
            )
        )

        parsed_response = (

            LLMResponseParser.parse(
                response_text
            )
        )

        return parsed_response