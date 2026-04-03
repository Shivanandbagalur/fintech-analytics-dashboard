function renderDashboard() {
  const { income, expense, balance } = getTotals();
  const breakdown = getCatBreakdown();
  const savingsRate =
    income > 0 ? Math.round(((income - expense) / income) * 100) : 0;

  return `
  <div class="grid4">
    <div class="card card-sm">
      <div class="card-icon">◈</div>
      <div class="card-label">Net Balance</div>
      <div class="card-value" style="color:var(--green)">${fmt(balance)}</div>
      <div class="card-sub"><span class="delta up">${savingsRate}%</span>&nbsp;savings rate</div>
    </div>
    <div class="card card-sm">
      <div class="card-icon" style="color:var(--green)">↑</div>
      <div class="card-label">Total Income</div>
      <div class="card-value">${fmt(income)}</div>
      <div class="card-sub">3 months tracked</div>
    </div>
    <div class="card card-sm">
      <div class="card-icon" style="color:var(--red)">↓</div>
      <div class="card-label">Total Expenses</div>
      <div class="card-value" style="color:var(--red)">${fmt(expense)}</div>
      <div class="card-sub"><span class="delta down">${breakdown.length} categories</span></div>
    </div>
    <div class="card card-sm">
      <div class="card-icon">⇄</div>
      <div class="card-label">Transactions</div>
      <div class="card-value">${state.transactions.length}</div>
      <div class="card-sub">this period</div>
    </div>
  </div>

  <div class="grid2">
    <div class="card">
      <div class="section-title">Income vs Expenses — Trend</div>
      <div class="chart-legend">
        <span class="legend-item"><span class="legend-dot" style="background:#2ecc8f"></span>Income</span>
        <span class="legend-item"><span class="legend-dot" style="background:#f4637a"></span>Expenses</span>
      </div>
      <div class="chart-wrap" style="height:220px"><canvas id="trendChart"></canvas></div>
    </div>

    <div class="card">
      <div class="section-title">Spending Breakdown</div>
      <div class="chart-wrap" style="height:160px;margin-bottom:16px"><canvas id="donutChart"></canvas></div>
      <div>
        ${breakdown
          .slice(0, 5)
          .map(
            ([cat, amt]) => `
          <div style="display:flex;align-items:center;justify-content:space-between;padding:5px 0;font-size:12.5px">
            <span style="display:flex;align-items:center;gap:6px">
              <span style="width:8px;height:8px;border-radius:50%;background:${CAT_COLORS[cat] || "#888"};display:inline-block;flex-shrink:0"></span>
              <span style="color:var(--muted)">${cat}</span>
            </span>
            <span style="font-family:var(--mono);color:var(--text)">${fmt(amt)}</span>
          </div>`,
          )
          .join("")}
      </div>
    </div>
  </div>

  <div class="card">
    <div class="section-title">Monthly Overview</div>
    <div class="chart-legend">
      <span class="legend-item"><span class="legend-dot" style="background:rgba(46,204,143,0.7)"></span>Income</span>
      <span class="legend-item"><span class="legend-dot" style="background:rgba(244,99,122,0.7)"></span>Expenses</span>
    </div>
    <div class="chart-wrap" style="height:200px"><canvas id="monthlyBar"></canvas></div>
  </div>
  `;
}
