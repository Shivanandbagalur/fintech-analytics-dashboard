// routings for the Different pages(rendering)
function renderPage() {
  destroyCharts();
  const el = document.getElementById("pageContent");
  if (state.page === "dashboard") el.innerHTML = renderDashboard();
  else if (state.page === "transactions") el.innerHTML = renderTransactions();
  else if (state.page === "insights") el.innerHTML = renderInsights();
  else if (state.page === "settings") el.innerHTML = renderSettings();
  setTimeout(buildCharts, 60);
}

function showPage(p, btn) {
  state.page = p;
  document
    .querySelectorAll(".nav-item")
    .forEach((b) => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const titles = {
    dashboard: "Overview",
    transactions: "Transactions",
    insights: "Insights",
    settings: "Settings",
  };
  document.getElementById("pageTitle").textContent = titles[p] || p;
  if (p !== "transactions") {
    state.search = "";
    const gs = document.getElementById("globalSearch");
    if (gs) gs.value = "";
  }
  renderPage();
}

// sidebar
function toggleSidebar() {
  const s = document.getElementById("sidebar");
  const m = document.getElementById("mainContent");
  if (window.innerWidth <= 700) {
    s.classList.toggle("open");
  } else {
    s.classList.toggle("collapsed");
    m.classList.toggle("expanded");
  }
}

// Close mobile sidebar when clicking outside
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.querySelector(".menu-btn");
  if (window.innerWidth <= 700 && sidebar.classList.contains("open")) {
    if (!sidebar.contains(e.target) && e.target !== menuBtn) {
      sidebar.classList.remove("open");
    }
  }
});

// role setting(changing)
function setRole(r) {
  state.role = r;
  persistState();
  // Sync sidebar dropdown
  const sel = document.getElementById("roleSelect");
  if (sel) sel.value = r;
  // Sync badge
  const badge = document.getElementById("roleBadge");
  if (badge) {
    badge.className =
      "role-badge " + (r === "admin" ? "badge-admin" : "badge-viewer");
    badge.textContent = r === "admin" ? "★ Admin" : "◎ Viewer";
  }
  renderPage();
  showToast("Switched to " + (r === "admin" ? "Admin" : "Viewer") + " role");
}

// filers and sorting
function setFilter(k, v) {
  state.filters[k] = v;
}

function toggleSort(col) {
  if (state.sort.col === col)
    state.sort.dir = state.sort.dir === "asc" ? "desc" : "asc";
  else {
    state.sort.col = col;
    state.sort.dir = "desc";
  }
  renderPage();
}

function handleGlobalSearch(v) {
  state.search = v;
  if (state.page !== "transactions") {
    showPage("transactions", document.getElementById("nav-transactions"));
  } else {
    renderPage();
  }
}

// CRUD operations
function openModal(id = null) {
  state.editId = id;
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modalTitle").textContent = id
    ? "Edit Transaction"
    : "Add Transaction";

  if (id) {
    const t = state.transactions.find((x) => x.id === id);
    if (t) {
      document.getElementById("fDesc").value = t.desc;
      document.getElementById("fAmount").value = t.amount;
      document.getElementById("fType").value = t.type;
      document.getElementById("fCat").value = t.cat;
      document.getElementById("fDate").value = t.date;
    }
  } else {
    document.getElementById("fDesc").value = "";
    document.getElementById("fAmount").value = "";
    document.getElementById("fType").value = "expense";
    document.getElementById("fCat").value = "Food";
    document.getElementById("fDate").value = new Date()
      .toISOString()
      .split("T")[0];
  }
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
  state.editId = null;
}

function saveTransaction() {
  const desc = document.getElementById("fDesc").value.trim();
  const amount = parseFloat(document.getElementById("fAmount").value);
  const type = document.getElementById("fType").value;
  const cat = document.getElementById("fCat").value;
  const date = document.getElementById("fDate").value;

  if (!desc || !amount || isNaN(amount) || amount <= 0 || !date) {
    showToast("Please fill all fields correctly", "error");
    return;
  }

  if (state.editId) {
    const idx = state.transactions.findIndex((t) => t.id === state.editId);
    if (idx !== -1) {
      state.transactions[idx] = {
        ...state.transactions[idx],
        desc,
        amount,
        type,
        cat,
        date,
      };
    }
    showToast("Transaction updated");
  } else {
    const newId = Math.max(...state.transactions.map((t) => t.id), 0) + 1;
    state.transactions.push({ id: newId, desc, amount, type, cat, date });
    showToast("Transaction added");
  }

  persistState();
  closeModal();
  renderPage();
}

function editTx(id) {
  openModal(id);
}

function deleteTx(id) {
  if (confirm("Delete this transaction?")) {
    state.transactions = state.transactions.filter((t) => t.id !== id);
    persistState();
    renderPage();
    showToast("Transaction deleted");
  }
}

// export as a CSV file
function exportCSV() {
  const rows = [
    ["Date", "Description", "Category", "Type", "Amount"],
    ...state.transactions.map((t) => [
      t.date,
      `"${t.desc}"`,
      t.cat,
      t.type,
      t.amount,
    ]),
  ];
  const content = rows.map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: "text/csv" }));
  a.download = `finance_dashboard_export_${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  showToast("CSV downloaded");
}

// theme toggling
function applyTheme(dark) {
  const r = document.documentElement.style;
  if (dark) {
    r.setProperty("--bg", "#0d0f14");
    r.setProperty("--surface", "#161a23");
    r.setProperty("--surface2", "#1e2330");
    r.setProperty("--surface3", "#252b3b");
    r.setProperty("--border", "rgba(255,255,255,0.07)");
    r.setProperty("--border2", "rgba(255,255,255,0.12)");
    r.setProperty("--text", "#e8eaf0");
    r.setProperty("--muted", "#8a8fa8");
    r.setProperty("--hint", "#545870");
  } else {
    r.setProperty("--bg", "#f0f2f7");
    r.setProperty("--surface", "#ffffff");
    r.setProperty("--surface2", "#f5f6fa");
    r.setProperty("--surface3", "#eceef5");
    r.setProperty("--border", "rgba(0,0,0,0.08)");
    r.setProperty("--border2", "rgba(0,0,0,0.15)");
    r.setProperty("--text", "#1a1d2e");
    r.setProperty("--muted", "#5a5e78");
    r.setProperty("--hint", "#9a9eb8");
  }
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  applyTheme(state.darkMode);
  persistState();
  destroyCharts();
  setTimeout(buildCharts, 60);
  // Re-render settings if open (buttons are stateful)
  if (state.page === "settings") renderPage();
  showToast(state.darkMode ? "Dark mode on" : "Light mode on");
}

// toast notifications
let toastTimer;
function showToast(msg, type = "success") {
  const t = document.getElementById("toast");
  document.getElementById("toastMsg").textContent = msg;
  t.className = "toast" + (type === "error" ? " error" : "");
  clearTimeout(toastTimer);
  void t.offsetWidth; // force reflow for transition
  t.classList.add("show");
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

// initialization on page load
loadState();
applyTheme(state.darkMode);
document.getElementById("roleSelect").value = state.role;
// Sync initial badge without calling setRole (avoids double persist)
const initBadge = document.getElementById("roleBadge");
if (initBadge) {
  initBadge.className =
    "role-badge " + (state.role === "admin" ? "badge-admin" : "badge-viewer");
  initBadge.textContent = state.role === "admin" ? "★ Admin" : "◎ Viewer";
}
renderPage();
