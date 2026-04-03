// application state
const state = {
  transactions: [],
  role: "admin",
  page: "dashboard",
  filters: { type: "all", cat: "all", month: "all" },
  sort: { col: "date", dir: "desc" },
  search: "",
  editId: null,
  darkMode: true,
};

// persisted state in localStorage
function loadState() {
  try {
    const saved = localStorage.getItem("finance_dashboard_v1");
    if (saved) {
      const p = JSON.parse(saved);
      state.transactions =
        p.transactions && p.transactions.length
          ? p.transactions
          : [...DEFAULT_TRANSACTIONS];
      state.role = p.role || "admin";
      state.darkMode = p.darkMode !== undefined ? p.darkMode : true;
    } else {
      state.transactions = [...DEFAULT_TRANSACTIONS];
    }
  } catch (e) {
    state.transactions = [...DEFAULT_TRANSACTIONS];
  }
}

function persistState() {
  localStorage.setItem(
    "finance_dashboard_v1",
    JSON.stringify({
      transactions: state.transactions,
      role: state.role,
      darkMode: state.darkMode,
    }),
  );
}
