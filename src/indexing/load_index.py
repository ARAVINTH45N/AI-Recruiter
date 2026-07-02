import faiss

from src.retrieval.faiss_index import (
    FAISSIndex
)

from src.utils.logger import logger


class IndexLoader:

    @staticmethod
    def load(
        index_path: str,
        dimension: int = 384
    ):

        try:

            index = FAISSIndex(
                dimension=dimension
            )

            index.index = (
                faiss.read_index(
                    index_path
                )
            )

            logger.info(
                f"FAISS index loaded: {index_path}"
            )

            return index

        except Exception as e:

            logger.exception(
                f"Failed to load index: {e}"
            )

            raise