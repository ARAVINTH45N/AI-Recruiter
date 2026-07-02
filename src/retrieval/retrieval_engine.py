import pickle

from src.retrieval.faiss_index import (
    FAISSIndex
)

from src.embeddings.embedding_service import (
    EmbeddingService
)

from src.indexing.load_index import (
    IndexLoader
)

from src.preprocessing.context_builder import (
    CandidateContextBuilder
)


class RetrievalEngine:

    def __init__(self):

        self.embedding_service = (
            EmbeddingService()
        )

        self.index = (

            IndexLoader.load(
                "models/faiss/candidates.index"
            )
        )

        with open(
            "models/faiss/candidate_metadata.pkl",
            "rb"
        ) as file:

            self.candidates = (
                pickle.load(file)
            )

    def search(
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

            self.index.search(
                query_embedding,
                top_k
            )
        )

        results = []

        for score, idx in zip(
            scores[0],
            indices[0]
        ):

            candidate = (
                self.candidates[idx]
            )

            results.append({

                "candidate":
                candidate,

                "context":
                CandidateContextBuilder.build(
                    candidate
                ),

                "semantic_score":
                float(score)
            })

        return results