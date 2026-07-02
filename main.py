from src.ingestion.candidate_loader import (
    CandidateLoader
)

from src.preprocessing.context_builder import (
    CandidateContextBuilder
)

from src.embeddings.embedding_service import (
    EmbeddingService
)

from src.retrieval.faiss_index import (
    FAISSIndex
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


def main():

    print("\nLoading Candidates...")

    loader = CandidateLoader(
        "data/raw/candidates.jsonl"
    )

    candidates = loader.load_candidates()

    candidates = candidates[:100]

    print(
        f"\nLoaded {len(candidates)} candidates"
    )

    # -----------------------------
    # Job Description
    # -----------------------------

    job_description = """
    Senior Backend Engineer

    Required Skills:

    Python
    Kafka
    AWS
    FastAPI
    SQL
    Airflow

    Experience:
    5+ years
    """

    parsed_jd = (
        JDParser.parse(
            job_description
        )
    )

    # -----------------------------
    # Build Contexts
    # -----------------------------

    contexts = [

        CandidateContextBuilder.build(
            candidate
        )

        for candidate in candidates
    ]

    # -----------------------------
    # Embeddings
    # -----------------------------

    embedding_service = (
        EmbeddingService()
    )

    candidate_embeddings = (

        embedding_service.encode_batch(
            contexts
        )
    )

    jd_embedding = (

        embedding_service.encode(
            job_description
        )
    )

    # -----------------------------
    # FAISS
    # -----------------------------

    faiss_index = FAISSIndex(
        dimension=384
    )

    faiss_index.add_embeddings(
        candidate_embeddings
    )

    scores, indices = (

        faiss_index.search(
            jd_embedding,
            top_k=10
        )
    )

    # -----------------------------
    # Hybrid Ranking
    # -----------------------------

    ranked_candidates = []

    for score, idx in zip(

        scores[0],
        indices[0]
    ):

        candidate = (
            candidates[idx]
        )

        hybrid_result = (

            HybridRanker.rank_candidate(

                candidate,

                float(score),

                parsed_jd
            )
        )

        hybrid_result[
            "candidate_id"
        ] = candidate[
            "candidate_id"
        ]

        hybrid_result[
            "context"
        ] = contexts[idx]

        ranked_candidates.append(
            hybrid_result
        )

    ranked_candidates = sorted(

        ranked_candidates,

        key=lambda x:
        x["final_score"],

        reverse=True
    )

    # -----------------------------
    # Gemini Evaluation
    # -----------------------------

    agent = RecruiterAgent()

    final_results = []

    top_candidates = (
        ranked_candidates[:3]
    )

    for candidate in top_candidates:

        print(
            f"\nEvaluating {candidate['candidate_id']}..."
        )

        llm_result = (

            agent.evaluate_candidate(

                candidate[
                    "context"
                ],

                job_description
            )
        )

        final_score = (

            FinalRanker.combine_scores(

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

    final_results = sorted(

        final_results,

        key=lambda x:
        x["final_score"],

        reverse=True
    )

    print("\n")
    print("=" * 80)
    print("AI RECRUITER SHORTLIST")
    print("=" * 80)

    for rank, result in enumerate(

        final_results,
        start=1
    ):

        print("\n")

        print(
            f"Rank #{rank}"
        )

        print(result)


if __name__ == "__main__":
    main()