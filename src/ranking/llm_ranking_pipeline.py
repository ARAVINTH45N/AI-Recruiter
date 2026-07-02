from src.llm.recruiter_agent import (
    RecruiterAgent
)

from src.ranking.final_ranker import (
    FinalRanker
)


class LLMRankingPipeline:

    def __init__(self):

        self.agent = (
            RecruiterAgent()
        )

    def evaluate_candidates(

        self,

        ranked_candidates,

        job_description: str,

        top_k: int = 3

    ):

        final_results = []

        candidates_to_evaluate = (
            ranked_candidates[:top_k]
        )

        for candidate in candidates_to_evaluate:

            try:

                print(
                    f"\nEvaluating {candidate['candidate_id']} ..."
                )

                llm_result = (

                    self.agent
                    .evaluate_candidate(

                        candidate[
                            "context"
                        ],

                        job_description
                    )
                )

                final_score = (

                    FinalRanker
                    .combine_scores(

                        candidate[
                            "final_score"
                        ],

                        llm_result
                    )
                )

                final_results.append({

                    "candidate_id":
                    candidate[
                        "candidate_id"
                    ],

                    "hybrid_score":
                    candidate[
                        "final_score"
                    ],

                    "llm_score":
                    llm_result[
                        "semantic_fit_score"
                    ],

                    "final_score":
                    final_score,

                    "recommendation":
                    llm_result[
                        "overall_recommendation"
                    ],

                    "justification":
                    llm_result[
                        "justification"
                    ]
                })

            except Exception as e:

                print(
                    f"LLM Error: {e}"
                )

        return sorted(

            final_results,

            key=lambda x:
            x["final_score"],

            reverse=True
        )