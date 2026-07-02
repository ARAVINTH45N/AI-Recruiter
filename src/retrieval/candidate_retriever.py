from typing import List, Dict, Any

from src.embeddings.embedding_service import (
    EmbeddingService
)

from src.retrieval.faiss_index import (
    FAISSIndex
)


class CandidateRetriever:

    def __init__(
        self,
        embedding_service: EmbeddingService,
        faiss_index: FAISSIndex,
        candidates: List[Dict[str, Any]]
    ):

        self.embedding_service = (
            embedding_service
        )

        self.faiss_index = (
            faiss_index
        )

        self.candidates = (
            candidates
        )

    def retrieve(
        self,
        job_description: str,
        top_k: int = 10
    ):

        query_embedding = (
            self.embedding_service.encode(
                job_description
            )
        )

        scores, indices = (
            self.faiss_index.search(
                query_embedding,
                top_k=top_k
            )
        )

        results = []

        for score, idx in zip(
            scores[0],
            indices[0]
        ):

            candidate = self.candidates[
                idx
            ]

            results.append(
                {
                    "candidate_id":
                        candidate[
                            "candidate_id"
                        ],

                    "score":
                        float(score)
                }
            )

        return results