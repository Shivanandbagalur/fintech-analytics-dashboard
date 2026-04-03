function renderInsights() {
  const breakdown = getCatBreakdown();
  const monthly = getMonthlyData();
  const { income, expense, balance } = getTotals();

  const top = breakdown[0] || ["None", 0];
  const savingsRate =
    income > 0 ? Math.round(((income - expense) / income) * 100) : 0;
  const avgMonthly = Math.round(expense / 3);
  const prevMonth = monthly[1];
  const curMonth = monthly[2];
  const spendChange =
    prevMonth && prevMonth.exp > 0
      ? Math.round(((curMonth.exp - prevMonth.exp) / prevMonth.exp) * 100)
      : 0;
  const incomeStreams = [
    ...new Set(
      state.transactions.filter((t) => t.type === "income").map((t) => t.cat),
    ),
  ].length;

  return `
  <div class="insights-grid">
    <div class="insight-card ic-amber">
      <div class="insight-title">Top Spending Category</div>
      <div class="insight-value" style="color:var(--amber)">${top[0]}</div>
      <div class="insight-desc">
        ${fmt(top[1])} spent - ${income > 0 ? Math.round((top[1] / income) * 100) : 0}% of total income.
        Consider reviewing this category for savings opportunities.
      </div>
    </div>

    <div class="insight-card ic-green">
      <div class="insight-title">Savings Rate</div>
      <div class="insight-value" style="color:var(--green)">${savingsRate}%</div>
      <div class="insight-desc">
        Saved ${fmt(balance)} of ${fmt(income)} earned.
        ${
          savingsRate >= 20
            ? "Great job! You are above the recommended 20% target."
            : "Try to reach the 20% savings rate for better financial health."
        }
      </div>
    </div>

    <div class="insight-card ${spendChange > 0 ? "ic-red" : "ic-green"}">
      <div class="insight-title">Month-on-Month Spend</div>
      <div class="insight-value" style="color:${spendChange > 0 ? "var(--red)" : "var(--green)"}">
        ${spendChange > 0 ? "+" : ""}${spendChange}%
      </div>
      <div class="insight-desc">
        vs. February 2026.
        ${
          spendChange > 0
            ? "Spending increased - watch your discretionary expenses."
            : "Spending decreased - great cost control this month!"
        }
      </div>
    </div>

    <div class="insight-card ic-blue">
      <div class="insight-title">Avg Monthly Spend</div>
      <div class="insight-value" style="color:var(--blue)">${fmt(avgMonthly)}</div>
      <div class="insight-desc">
        Average across the 3 tracked months.
        Projected annual spend: ${fmt(avgMonthly * 12)}.
      </div>
    </div>

    <div class="insight-card ic-purple">
      <div class="insight-title">Income Streams</div>
      <div class="insight-value" style="color:var(--purple)">${incomeStreams}</div>
      <div class="insight-desc">
        Diversified income sources provide financial resilience.
        ${incomeStreams >= 3 ? "Excellent diversification!" : "Consider adding more income sources."}
      </div>
    </div>

    <div class="insight-card ic-red">
      <div class="insight-title">Expense Categories</div>
      <div class="insight-value" style="color:var(--red)">${breakdown.length}</div>
      <div class="insight-desc">
        Spending spread across ${breakdown.length} categories.
        Housing and Food are the biggest drivers.
      </div>
    </div>
  </div>

  <div class="card" style="margin-bottom:16px">
    <div class="section-title">Category Breakdown — % of Income</div>
    ${breakdown
      .map(([cat, amt]) => {
        const pct =
          income > 0 ? Math.min(Math.round((amt / income) * 100), 100) : 0;
        return `
        <div class="progress-row">
          <div class="progress-top">
            <span style="display:flex;align-items:center;gap:6px">
              <span style="width:8px;height:8px;border-radius:50%;background:${CAT_COLORS[cat] || "#888"};display:inline-block;flex-shrink:0"></span>
              ${cat}
            </span>
            <span style="display:flex;gap:14px">
              <span style="font-family:var(--mono)">${fmt(amt)}</span>
              <span style="color:var(--muted);font-family:var(--mono)">${pct}%</span>
            </span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width:${pct}%;background:${CAT_COLORS[cat] || "#888"}"></div>
          </div>
        </div>`;
      })
      .join("")}
  </div>

  <div class="grid2">
    <div class="card">
      <div class="section-title">Monthly Net Comparison</div>
      ${monthly
        .map(
          (m) => `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid var(--border);font-size:13px">
          <span style="color:var(--muted);min-width:70px">${m.m} 2026</span>
          <span style="display:flex;gap:12px;flex-wrap:wrap;justify-content:flex-end">
            <span style="color:var(--green);font-family:var(--mono)">+${fmt(m.inc)}</span>
            <span style="color:var(--red);font-family:var(--mono)">-${fmt(m.exp)}</span>
            <span style="font-family:var(--mono);font-weight:500;color:${m.bal >= 0 ? "var(--green)" : "var(--red)"}">
              ${m.bal >= 0 ? "+" : "-"}${fmt(m.bal)}
            </span>
          </span>
        </div>`,
        )
        .join("")}
    </div>

    <div class="card">
      <div class="section-title">Top 5 Single Expenses</div>
      ${state.transactions
        .filter((t) => t.type === "expense")
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5)
        .map(
          (t, i) => `
          <div style="display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--border);font-size:13px">
            <span style="color:var(--hint);font-family:var(--mono);font-size:11px;min-width:22px">${String(i + 1).padStart(2, "0")}</span>
            <span style="flex:1;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${t.desc}</span>
            <span class="cat-pill"
              style="background:${CAT_BG[t.cat] || "rgba(138,143,168,0.12)"};color:${CAT_COLORS[t.cat] || "#8a8fa8"};font-size:10px;flex-shrink:0">
              ${t.cat}
            </span>
            <span style="font-family:var(--mono);color:var(--red);flex-shrink:0">${fmt(t.amount)}</span>
          </div>`,
        )
        .join("")}
    </div>
  </div>`;
}
