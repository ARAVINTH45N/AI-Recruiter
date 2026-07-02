from pathlib import Path
import json
from typing import List, Dict, Any

from src.utils.logger import logger


class CandidateLoader:
    """
    Loads candidate records from JSONL files.
    """

    def __init__(self, filepath: str):
        self.filepath = Path(filepath)

    def load_candidates(self) -> List[Dict[str, Any]]:
        """
        Load candidate records from a JSONL file.
        """

        candidates = []

        try:

            logger.info(
                f"Loading candidates from {self.filepath}"
            )

            with open(
                self.filepath,
                "r",
                encoding="utf-8"
            ) as file:

                for line in file:

                    line = line.strip()

                    if not line:
                        continue

                    candidates.append(
                        json.loads(line)
                    )

            logger.info(
                f"Loaded {len(candidates)} candidates"
            )

            return candidates

        except FileNotFoundError:

            logger.error(
                f"File not found: {self.filepath}"
            )
            raise

        except json.JSONDecodeError as e:

            logger.error(
                f"JSON parsing error: {e}"
            )
            raise

        except Exception as e:

            logger.exception(
                f"Unexpected error: {e}"
            )
            raise