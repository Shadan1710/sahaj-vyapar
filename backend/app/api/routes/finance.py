from decimal import Decimal, InvalidOperation
from typing import Optional

from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.core.errors import AppError
from app.services.loan import classify_loan
from app.services.emi import calculate_emi

router = APIRouter(prefix="/finance", tags=["finance"])


class ClassifyRequest(BaseModel):
    margin_capital: float = Field(alias="marginCapital")
    model_config = {"populate_by_name": True}


class CalculateRequest(BaseModel):
    principal: float
    annual_rate: float = Field(alias="annualRate")
    tenure_months: int = Field(alias="tenureMonths")
    moratorium_months: int = Field(default=0, alias="moratoriumMonths")
    monthly_income: Optional[float] = Field(default=None, alias="monthlyIncome")
    model_config = {"populate_by_name": True}


@router.post("/classify")
def classify(body: ClassifyRequest):
    try:
        margin = Decimal(str(body.margin_capital))
        if margin <= 0:
            raise AppError(
                "invalid_margin",
                "Margin capital must be a positive number.",
                "मार्जिन पूंजी एक धनात्मक संख्या होनी चाहिए।",
                "ಮಾರ್ಜಿನ್ ಬಂಡವಾಳ ಧನಾತ್ಮಕ ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.",
                422,
            )
        return classify_loan(margin)
    except (InvalidOperation, ValueError) as e:
        raise AppError("invalid_input", str(e), status_code=422) from e


@router.post("/calculate")
def calculate(body: CalculateRequest):
    try:
        result = calculate_emi(
            principal=Decimal(str(body.principal)),
            annual_rate=Decimal(str(body.annual_rate)),
            tenure_months=body.tenure_months,
            moratorium_months=body.moratorium_months,
            monthly_income=Decimal(str(body.monthly_income))
            if body.monthly_income is not None
            else None,
        )
        return result
    except ValueError as e:
        raise AppError("invalid_input", str(e), status_code=422) from e
