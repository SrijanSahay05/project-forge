import logging
import os
import sys

from pythonjsonlogger import jsonlogger


def setup_logging():
    """
    Configures the root logger to output structured JSON logs.
    This ensures standard format across the Agents service.
    """
    logger = logging.getLogger()
    
    # Remove all existing handlers to prevent duplicate logs
    for handler in logger.handlers[:]:
        logger.removeHandler(handler)

    log_level = os.environ.get("LOG_LEVEL", "INFO").upper()
    logger.setLevel(getattr(logging, log_level, logging.INFO))

    log_handler = logging.StreamHandler(sys.stdout)
    
    # Standard fields for the JSON formatter
    formatter = jsonlogger.JsonFormatter(
        "%(levelname)s %(asctime)s %(module)s %(process)d %(thread)d %(message)s"
    )
    
    log_handler.setFormatter(formatter)
    logger.addHandler(log_handler)
    
    # Optional: Suppress overly verbose logs from third-party libraries
    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)
    logging.getLogger("httpx").setLevel(logging.WARNING)
