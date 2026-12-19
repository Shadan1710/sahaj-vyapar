from decimal import Decimal
import pytest
from app.services.loan import classify_loan, LoanType


def test_micro_below():
    r = classify_loan(Decimal("10000"))
    assert r["loanType"] == LoanType.MICRO_FINANCE.value
    assert r["inRange"] is True
    assert r["loanAmount"] == 90000.0
    assert r["projectCost"] == 100000.0


def test_term_loan():
    r = classify_loan(Decimal("50000"))
    assert r["loanType"] == LoanType.TERM_LOAN.value
    assert r["inRange"] is True


def test_out_of_range():
    r = classify_loan(Decimal("600000"))
    assert r["loanType"] == LoanType.OUT_OF_RANGE.value
    assert r["inRange"] is False


def test_rejects_non_positive():
    with pytest.raises(ValueError):
        classify_loan(Decimal("0"))
