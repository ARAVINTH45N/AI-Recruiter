import faiss
import numpy as np
from typing import Tuple

from src.utils.logger import logger


class FAISSIndex:

    def __init__(self, dimension: int):

        self.dimension = dimension

        logger.info(
            f"Creating FAISS index with dimension {dimension}"
        )

        self.index = faiss.IndexFlatIP(
            dimension
        )

        logger.info(
            "FAISS index initialized"
        )

    def add_embeddings(
        self,
        embeddings: np.ndarray
    ) -> None:

        try:

            embeddings = embeddings.astype(
                np.float32
            )

            self.index.add(
                embeddings
            )

            logger.info(
                f"Added {len(embeddings)} vectors to FAISS"
            )

        except Exception as e:

            logger.exception(
                f"Failed to add embeddings: {e}"
            )

            raise

    def search(
        self,
        query_embedding: np.ndarray,
        top_k: int = 10
    ) -> Tuple[np.ndarray, np.ndarray]:

        try:

            query_embedding = (
                query_embedding
                .astype(np.float32)
                .reshape(1, -1)
            )

            scores, indices = self.index.search(
                query_embedding,
                top_k
            )

            return scores, indices

        except Exception as e:

            logger.exception(
                f"Search failed: {e}"
            )

            raise