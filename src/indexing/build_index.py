import pickle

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

from src.indexing.save_index import (
    IndexSaver
)

from src.utils.logger import logger


def build_index():

    logger.info(
        "Starting Index Build"
    )

    loader = CandidateLoader(
        "data/raw/candidates.jsonl"
    )

    candidates = loader.load_candidates()

    # DEVELOPMENT MODE

    candidates = candidates[:1000]

    contexts = [

        CandidateContextBuilder.build(
            candidate
        )

        for candidate in candidates
    ]

    embedding_service = (
        EmbeddingService()
    )

    embeddings = (
        embedding_service.encode_batch(
            contexts
        )
    )

    faiss_index = FAISSIndex(
        dimension=384
    )

    faiss_index.add_embeddings(
        embeddings
    )

    IndexSaver.save(
        faiss_index,
        "models/faiss/candidates.index"
    )

    with open(
        "models/faiss/candidate_metadata.pkl",
        "wb"
    ) as file:

        pickle.dump(
            candidates,
            file
        )

    logger.info(
        "Metadata Saved"
    )

    logger.info(
        "Index Build Complete"
    )


if __name__ == "__main__":

    build_index()