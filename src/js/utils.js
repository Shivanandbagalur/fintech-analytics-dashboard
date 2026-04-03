// formatters
const fmt = (n) => "₹" + Math.abs(n).toLocaleString("en-IN");
const fmtSign = (n) =>
  (n >= 0 ? "+₹" : "-₹") + Math.abs(n).toLocaleString("en-IN");

// computed data helpers
function getTotals() {
  let income = 0,
    expense = 0;
  state.transactions.forEach((t) =>
    t.type === "income" ? (income += t.amount) : (expense += t.amount),
  );
  return { income, expense, balance: income - expense };
}

function getCatBreakdown() {
  const map = {};
  state.transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => (map[t.cat] = (map[t.cat] || 0) + t.amount));
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

function getMonthlyData() {
  const months = ["Jan", "Feb", "Mar"];
  return months.map((m, i) => {
    const mo = String(i + 1).padStart(2, "0");
    let inc = 0,
      exp = 0;
    state.transactions
      .filter((t) => t.date.startsWith("2026-" + mo))
      .forEach((t) =>
        t.type === "income" ? (inc += t.amount) : (exp += t.amount),
      );
    return { m, inc, exp, bal: inc - exp };
  });
}

function getFilteredTx() {
  return state.transactions
    .filter((t) => {
      if (state.filters.type !== "all" && t.type !== state.filters.type)
        return false;
      if (state.filters.cat !== "all" && t.cat !== state.filters.cat)
        return false;
      if (
        state.filters.month !== "all" &&
        !t.date.startsWith("2026-" + state.filters.month)
      )
        return false;
      if (state.search) {
        const q = state.search.toLowerCase();
        if (
          ![t.desc, t.cat, String(t.amount)].some((s) =>
            s.toLowerCase().includes(q),
          )
        )
          return false;
      }
      return true;
    })
    .sort((a, b) => {
      const { col, dir } = state.sort;
      let va = a[col],
        vb = b[col];
      if (col === "amount") {
        va = +va;
        vb = +vb;
      }
      if (va < vb) return dir === "asc" ? -1 : 1;
      if (va > vb) return dir === "asc" ? 1 : -1;
      return 0;
    });
}

// sort arrow helper for table headers
const sortArrow = (col) =>
  state.sort.col === col ? (state.sort.dir === "asc" ? " ↑" : " ↓") : " ↕";
