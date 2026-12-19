from decimal import Decimal
from app.services.emi import calculate_emi


def test_basic_emi_zero_rate():
    r = calculate_emi(Decimal("100000"), Decimal("0"), 10, 0)
    assert r["emi"] == 10000.0
    assert abs(r["schedule"][-1]["balance"]) < 0.02


def test_schedule_ends_at_zero():
    r = calculate_emi(Decimal("100000"), Decimal("12"), 12, 0)
    assert r["schedule"][-1]["balance"] == 0.0
    assert r["emi"] > 0


def test_moratorium():
    r = calculate_emi(Decimal("100000"), Decimal("12"), 12, 2)
    assert r["schedule"][0]["isMoratorium"] is True
    assert r["schedule"][1]["isMoratorium"] is True
    assert r["schedule"][2]["isMoratorium"] is False
    assert r["schedule"][-1]["balance"] == 0.0


def test_affordability():
    r = calculate_emi(Decimal("100000"), Decimal("12"), 12, 0, monthly_income=Decimal("50000"))
    assert r["affordability"] is not None
    assert r["affordability"]["status"] in ("green", "amber", "red")
