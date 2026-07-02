from loguru import logger
import sys

# Remove default logger
logger.remove()

# Console Logger
logger.add(
    sys.stdout,
    level="INFO",
    format="{time:YYYY-MM-DD HH:mm:ss} | {level} | {message}"
)

# File Logger
logger.add(
    "logs/system.log",
    rotation="10 MB",
    retention="10 days",
    level="INFO"
)

__all__ = ["logger"]