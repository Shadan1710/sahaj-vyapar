from typing import Any

from fastapi import HTTPException, Request
from fastapi.responses import JSONResponse


class AppError(Exception):
    def __init__(
        self,
        code: str,
        message: str,
        message_hi: str = "",
        message_kn: str = "",
        status_code: int = 400,
        details: Any = None,
    ):
        self.code = code
        self.message = message
        self.message_hi = message_hi or message
        self.message_kn = message_kn or message
        self.status_code = status_code
        self.details = details


def error_body(
    code: str,
    message: str,
    message_hi: str = "",
    message_kn: str = "",
    details: Any = None,
) -> dict:
    return {
        "error": {
            "code": code,
            "message": message,
            "messageHi": message_hi or message,
            "messageKn": message_kn or message,
            "details": details,
        }
    }


async def app_error_handler(_request: Request, exc: AppError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content=error_body(exc.code, exc.message, exc.message_hi, exc.message_kn, exc.details),
    )


async def http_exception_handler(_request: Request, exc: HTTPException) -> JSONResponse:
    detail = exc.detail
    if isinstance(detail, dict) and "error" in detail:
        return JSONResponse(status_code=exc.status_code, content=detail)
    msg = detail if isinstance(detail, str) else str(detail)
    return JSONResponse(status_code=exc.status_code, content=error_body("http_error", msg))


async def unhandled_exception_handler(_request: Request, _exc: Exception) -> JSONResponse:
    return JSONResponse(
        status_code=500,
        content=error_body(
            "internal_error",
            "Something went wrong. Please try again.",
            "कुछ गलत हो गया। कृपया पुनः प्रयास करें।",
            "ಏನೋ ತಪ್ಪಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
        ),
    )
