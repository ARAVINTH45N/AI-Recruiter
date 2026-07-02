import faiss
from pathlib import Path

from src.utils.logger import logger


class IndexSaver:

    @staticmethod
    def save(
        faiss_index,
        output_path: str
    ):

        try:

            Path(
                output_path
            ).parent.mkdir(
                parents=True,
                exist_ok=True
            )

            faiss.write_index(
                faiss_index.index,
                output_path
            )

            logger.info(
                f"FAISS index saved: {output_path}"
            )

        except Exception as e:

            logger.exception(
                f"Failed to save index: {e}"
            )

            raise