from fastapi import Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError
from starlette.exceptions import HTTPException as StarletteHTTPException
from helpers.logger_manager import logger
async def http_exception_handler(request: Request, exc: StarletteHTTPException):
    logger.info(exc.detail)
    return JSONResponse(
        status_code=exc.status_code,
        content={"message": f"Oops! {exc.detail}"},
    )

async def validation_exception_handler(request: Request, exc: RequestValidationError):
    logger.info(exc.errors())
    return JSONResponse(
        status_code=422,
        content={"message": "Validation Error", "errors": exc.errors()},
    )