from src.retrieval.retrieval_engine import (
    RetrievalEngine
)

from src.parsing.jd_parser import (
    JDParser
)

from src.ranking.hybrid_ranker import (
    HybridRanker
)

from src.ranking.final_ranker import (
    FinalRanker
)

from src.llm.recruiter_agent import (
    RecruiterAgent
)


class RankingService:

    retrieval_engine = (
        RetrievalEngine()
    )

    recruiter_agent = (
        RecruiterAgent()
    )

    @staticmethod
    def rank(
        job_description: str
    ):

        parsed_jd = (
            JDParser.parse(
                job_description
            )
        )

        retrieval_results = (

            RankingService
            .retrieval_engine
            .search(

                job_description,

                top_k=10
            )
        )

        hybrid_ranked = []

        for item in retrieval_results:

            candidate = (
                item["candidate"]
            )

            ranking = (

                HybridRanker.rank_candidate(

                    candidate,

                    item[
                        "semantic_score"
                    ],

                    parsed_jd
                )
            )

            ranking[
                "candidate_id"
            ] = candidate[
                "candidate_id"
            ]

            ranking[
                "context"
            ] = item[
                "context"
            ]

            hybrid_ranked.append(
                ranking
            )

        hybrid_ranked = sorted(

            hybrid_ranked,

            key=lambda x:
            x["final_score"],

            reverse=True
        )

        top_candidates = (
            hybrid_ranked[:3]
        )

        final_results = []

        for candidate in top_candidates:

            try:

                llm_result = (

                    RankingService
                    .recruiter_agent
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

                    "recommendation":
                    llm_result[
                        "overall_recommendation"
                    ],

                    "justification":
                    llm_result[
                        "justification"
                    ],

                    "final_score":
                    final_score
                })

            except Exception as e:

                print(
                    f"LLM ERROR: {e}"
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
                    0,

                    "recommendation":
                    "LLM Unavailable",

                    "justification":
                    (
                        "Gemini quota exceeded "
                        "or LLM temporarily unavailable. "
                        "Showing hybrid ranking only."
                    ),

                    "final_score":
                    candidate[
                        "final_score"
                    ]
                })

        return sorted(

            final_results,

            key=lambda x:
            x.get(
                "final_score",
                0
            ),

            reverse=True
        )