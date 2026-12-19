from decimal import Decimal, ROUND_HALF_UP
from enum import Enum


class LoanType(str, Enum):
    MICRO_FINANCE = "MICRO_FINANCE"
    TERM_LOAN = "TERM_LOAN"
    OUT_OF_RANGE = "OUT_OF_RANGE"


MARGIN_RATIO = Decimal("0.10")
AGENCY_SHARE = Decimal("0.90")
MICRO_FINANCE_LIMIT = Decimal("140000")
TERM_LOAN_MAX = Decimal("5000000")


def _money(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def classify_loan(margin_capital: Decimal) -> dict:
    if margin_capital <= 0:
        raise ValueError("margin_capital must be positive")
    project_cost = _money(margin_capital / MARGIN_RATIO)
    loan_amount = _money(project_cost * AGENCY_SHARE)
    if loan_amount <= MICRO_FINANCE_LIMIT:
        loan_type = LoanType.MICRO_FINANCE
        in_range = True
    elif loan_amount <= TERM_LOAN_MAX:
        loan_type = LoanType.TERM_LOAN
        in_range = True
    else:
        loan_type = LoanType.OUT_OF_RANGE
        in_range = False
    return {
        "marginCapital": float(_money(margin_capital)),
        "projectCost": float(project_cost),
        "loanAmount": float(loan_amount),
        "loanType": loan_type.value,
        "inRange": in_range,
    }
