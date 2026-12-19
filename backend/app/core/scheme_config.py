"""Single source of scheme constants. All financial rules live here."""
from decimal import Decimal
from typing import Any

MARGIN_RATIO = Decimal("0.10")
AGENCY_SHARE = Decimal("0.90")
MICRO_FINANCE_LIMIT = Decimal("140000")
TERM_LOAN_MAX = Decimal("5000000")

DEFAULT_ANNUAL_RATE = Decimal("12.0")
DEFAULT_TENURE_MONTHS = 60
DEFAULT_MORATORIUM_MONTHS = 6
MORATORIUM_MODE = "interest_capitalised"

AFFORDABILITY_GREEN = Decimal("30")
AFFORDABILITY_AMBER = Decimal("50")

WEIGHT_DEMAND = Decimal("0.25")
WEIGHT_COMPETITION = Decimal("0.25")
WEIGHT_CAPITAL = Decimal("0.20")
WEIGHT_REPAYMENT = Decimal("0.20")
WEIGHT_SEASONALITY = Decimal("0.10")

FEASIBLE_MIN = 70
RISKY_MIN = 40

COMPETITION_RADIUS_M = 3000
COMPETITION_LOW_MAX = 3
COMPETITION_MEDIUM_MAX = 8

NOMINATIM_USER_AGENT = "SahajVyapar/1.0 (educational; contact@example.com)"
PIPELINE_TIMEOUT_S = 60


def scheme_public_dict() -> dict[str, Any]:
    return {
        "marginRatio": float(MARGIN_RATIO),
        "agencyShare": float(AGENCY_SHARE),
        "microFinanceLimit": float(MICRO_FINANCE_LIMIT),
        "termLoanMax": float(TERM_LOAN_MAX),
        "defaultAnnualRate": float(DEFAULT_ANNUAL_RATE),
        "defaultTenureMonths": DEFAULT_TENURE_MONTHS,
        "defaultMoratoriumMonths": DEFAULT_MORATORIUM_MONTHS,
        "moratoriumMode": MORATORIUM_MODE,
        "affordabilityGreen": float(AFFORDABILITY_GREEN),
        "affordabilityAmber": float(AFFORDABILITY_AMBER),
        "isPlaceholder": {
            "defaultAnnualRate": True,
            "defaultTenureMonths": True,
            "defaultMoratoriumMonths": True,
            "moratoriumMode": True,
        },
    }
