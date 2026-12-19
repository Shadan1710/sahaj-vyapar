from decimal import Decimal, ROUND_HALF_UP
from typing import Any, Optional

AFFORDABILITY_GREEN = Decimal("30")
AFFORDABILITY_AMBER = Decimal("50")


def _money(d: Decimal) -> Decimal:
    return d.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


def calculate_emi(
    principal: Decimal,
    annual_rate: Decimal,
    tenure_months: int,
    moratorium_months: int = 0,
    monthly_income: Optional[Decimal] = None,
) -> dict[str, Any]:
    if principal <= 0:
        raise ValueError("principal must be positive")
    if tenure_months < 1:
        raise ValueError("tenure_months must be >= 1")
    if moratorium_months < 0:
        raise ValueError("moratorium_months must be >= 0")
    if moratorium_months >= tenure_months:
        raise ValueError("moratorium_months must be < tenure_months")

    r = (annual_rate / Decimal("1200")) if annual_rate else Decimal("0")
    balance = principal
    schedule: list[dict] = []
    month = 0

    for m in range(1, moratorium_months + 1):
        month = m
        interest = _money(balance * r) if r else Decimal("0")
        balance = _money(balance + interest)
        schedule.append(
            {
                "month": m,
                "payment": 0.0,
                "principal": 0.0,
                "interest": float(interest),
                "balance": float(balance),
                "isMoratorium": True,
            }
        )

    repay_months = tenure_months - moratorium_months
    if r == 0:
        emi = _money(balance / Decimal(repay_months))
    else:
        factor = (Decimal("1") + r) ** repay_months
        emi = _money(balance * r * factor / (factor - Decimal("1")))

    for i in range(repay_months):
        month += 1
        interest = _money(balance * r) if r else Decimal("0")
        principal_paid = _money(emi - interest) if r else emi
        if i == repay_months - 1:
            principal_paid = balance
            payment = _money(principal_paid + interest)
        else:
            payment = emi
        balance = _money(balance - principal_paid)
        if balance < 0:
            balance = Decimal("0")
        schedule.append(
            {
                "month": month,
                "payment": float(payment),
                "principal": float(principal_paid),
                "interest": float(interest),
                "balance": float(balance),
                "isMoratorium": False,
            }
        )

    total_interest = sum((Decimal(str(row["interest"])) for row in schedule), Decimal("0"))
    total_payable = _money(sum((Decimal(str(row["payment"])) for row in schedule), Decimal("0")))

    affordability = None
    if monthly_income is not None and monthly_income > 0:
        pct = _money((emi / monthly_income) * Decimal("100"))
        if pct < AFFORDABILITY_GREEN:
            status = "green"
        elif pct <= AFFORDABILITY_AMBER:
            status = "amber"
        else:
            status = "red"
        affordability = {"emiPercentOfIncome": float(pct), "status": status}

    return {
        "emi": float(emi),
        "totalInterest": float(_money(total_interest)),
        "totalPayable": float(total_payable),
        "schedule": schedule,
        "affordability": affordability,
        "defaultsLabel": "Illustrative, confirm with your lending agency",
    }
