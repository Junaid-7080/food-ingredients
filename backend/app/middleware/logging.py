import logging
from fastapi import Request
from time import time

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def log_requests(request: Request, call_next):
    start_time = time()
    response = await call_next(request)
    end_time = time()
    
    logger.info(f"{request.method} {request.url.path} took {end_time - start_time:.2f}s")
    return response