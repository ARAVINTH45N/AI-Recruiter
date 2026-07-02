class FinalRanker:

    @staticmethod
    def combine_scores(

        hybrid_score: float,

        llm_result: dict

    ):

        llm_score = (

            llm_result[
                "semantic_fit_score"
            ]

            * 0.40

            +

            llm_result[
                "technical_fit"
            ]

            * 0.25

            +

            llm_result[
                "career_alignment"
            ]

            * 0.20

            +

            llm_result[
                "behavioral_fit"
            ]

            * 0.15
        )

        final_score = (

            hybrid_score
            * 0.60

            +

            llm_score
            * 0.40
        )

        return round(
            final_score,
            2
        )