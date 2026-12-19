export type ScheduleRow = {
  month: number;
  payment: number;
  principal: number;
  interest: number;
  balance: number;
  isMoratorium: boolean;
};

function money(n: number): number {
  return Math.round(n * 100) / 100;
}

export function calculateEmi(params: {
  principal: number;
  annualRate: number;
  tenureMonths: number;
  moratoriumMonths?: number;
  monthlyIncome?: number;
}) {
  const { principal, annualRate, tenureMonths, moratoriumMonths = 0, monthlyIncome } = params;
  if (!(principal > 0)) throw new Error("principal must be positive");
  if (tenureMonths < 1) throw new Error("tenure invalid");
  if (moratoriumMonths >= tenureMonths) throw new Error("moratorium invalid");

  const r = annualRate ? annualRate / 1200 : 0;
  let balance = principal;
  const schedule: ScheduleRow[] = [];
  let month = 0;

  for (let m = 1; m <= moratoriumMonths; m++) {
    month = m;
    const interest = money(balance * r);
    balance = money(balance + interest);
    schedule.push({ month: m, payment: 0, principal: 0, interest, balance, isMoratorium: true });
  }

  const repayMonths = tenureMonths - moratoriumMonths;
  let emi: number;
  if (r === 0) {
    emi = money(balance / repayMonths);
  } else {
    const factor = Math.pow(1 + r, repayMonths);
    emi = money((balance * r * factor) / (factor - 1));
  }

  for (let i = 0; i < repayMonths; i++) {
    month += 1;
    const interest = money(balance * r);
    let principalPaid = money(emi - interest);
    let payment = emi;
    if (i === repayMonths - 1) {
      principalPaid = balance;
      payment = money(principalPaid + interest);
    }
    balance = money(balance - principalPaid);
    if (balance < 0) balance = 0;
    schedule.push({ month, payment, principal: principalPaid, interest, balance, isMoratorium: false });
  }

  const totalInterest = money(schedule.reduce((s, row) => s + row.interest, 0));
  const totalPayable = money(schedule.reduce((s, row) => s + row.payment, 0));

  let affordability: { emiPercentOfIncome: number; status: string } | null = null;
  if (monthlyIncome && monthlyIncome > 0) {
    const pct = money((emi / monthlyIncome) * 100);
    const status = pct < 30 ? "green" : pct <= 50 ? "amber" : "red";
    affordability = { emiPercentOfIncome: pct, status };
  }

  return {
    emi,
    totalInterest,
    totalPayable,
    schedule,
    affordability,
    defaultsLabel: "Illustrative, confirm with your lending agency",
  };
}
