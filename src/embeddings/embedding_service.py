from sentence_transformers import SentenceTransformer
from typing import List
import numpy as np

from src.utils.logger import logger


class EmbeddingService:

    def __init__(
        self,
        model_name: str = "sentence-transformers/all-MiniLM-L6-v2"
    ):

        logger.info(
            f"Loading embedding model: {model_name}"
        )

        self.model = SentenceTransformer(
            model_name
        )

        logger.info(
            "Embedding model loaded successfully"
        )

    def encode(
        self,
        text: str
    ) -> np.ndarray:

        try:

            embedding = self.model.encode(
                text,
                convert_to_numpy=True,
                normalize_embeddings=True
            )

            return embedding

        except Exception as e:

            logger.exception(
                f"Embedding generation failed: {e}"
            )

            raise

    def encode_batch(
        self,
        texts: List[str]
    ) -> np.ndarray:

        try:

            embeddings = self.model.encode(
                texts,
                convert_to_numpy=True,
                normalize_embeddings=True,
                show_progress_bar=True
            )

            return embeddings

        except Exception as e:

            logger.exception(
                f"Batch embedding generation failed: {e}"
            )

            raise