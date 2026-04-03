function renderSettings() {
  const { income, expense, balance } = getTotals();
  const breakdown = getCatBreakdown();

  return `
  <div class="grid2" style="margin-bottom:16px">

    <!-- Account & Role Panel -->
    <div class="card">
      <div class="section-title">Account & Role</div>

      <div style="margin-bottom:20px">
        <div style="display:flex;align-items:center;gap:14px;padding:16px;background:var(--surface2);border-radius:10px;border:1px solid var(--border)">
          <div style="width:48px;height:48px;border-radius:50%;background:var(--green-dim);border:2px solid var(--green);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">
            ${state.role === "admin" ? "★" : "◎"}
          </div>
          <div>
            <div style="font-weight:500;font-size:14px">${state.role === "admin" ? "Administrator" : "Viewer"}</div>
            <div style="font-size:12px;color:var(--muted);margin-top:2px">
              ${
                state.role === "admin"
                  ? "Full access — can add, edit, and delete transactions"
                  : "Read-only access — can view all data but cannot modify"
              }
            </div>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Switch Role</label>
        <div style="display:flex;gap:10px">
          <button
            onclick="setRole('admin')"
            style="flex:1;padding:10px;border-radius:8px;border:1px solid ${state.role === "admin" ? "var(--green)" : "var(--border)"};
              background:${state.role === "admin" ? "var(--green-dim)" : "var(--surface2)"};
              color:${state.role === "admin" ? "var(--green)" : "var(--muted)"};
              cursor:pointer;font-family:var(--font);font-size:13px;font-weight:500;transition:all .15s">
            ★ Admin
          </button>
          <button
            onclick="setRole('viewer')"
            style="flex:1;padding:10px;border-radius:8px;border:1px solid ${state.role === "viewer" ? "var(--blue)" : "var(--border)"};
              background:${state.role === "viewer" ? "var(--blue-dim)" : "var(--surface2)"};
              color:${state.role === "viewer" ? "var(--blue)" : "var(--muted)"};
              cursor:pointer;font-family:var(--font);font-size:13px;font-weight:500;transition:all .15s">
            ◎ Viewer
          </button>
        </div>
      </div>

      <div style="margin-top:16px">
        <div class="form-label" style="margin-bottom:8px">Role Permissions</div>
        ${[
          ["View dashboard & charts", true, true],
          ["Browse all transactions", true, true],
          ["Filter, sort & search", true, true],
          ["View insights & reports", true, true],
          ["Add new transactions", true, false],
          ["Edit existing transactions", true, false],
          ["Delete transactions", true, false],
          ["Export CSV data", true, false],
        ]
          .map(([perm, adminHas, viewerHas]) => {
            const has = state.role === "admin" ? adminHas : viewerHas;
            return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border);font-size:13px">
              <span style="color:var(--muted)">${perm}</span>
              <span style="color:${has ? "var(--green)" : "var(--hint)"};font-size:14px">${has ? "✓" : "✕"}</span>
            </div>`;
          })
          .join("")}
      </div>
    </div>

    <!-- Appearance Panel -->
    <div class="card">
      <div class="section-title">Appearance</div>

      <div style="margin-bottom:20px">
        <div class="form-label" style="margin-bottom:10px">Theme</div>
        <div style="display:flex;gap:10px">
          <button
            onclick="if(!state.darkMode)return;toggleTheme()"
            style="flex:1;padding:14px;border-radius:10px;border:1px solid ${state.darkMode ? "var(--green)" : "var(--border)"};
              background:${state.darkMode ? "var(--green-dim)" : "var(--surface2)"};
              color:${state.darkMode ? "var(--green)" : "var(--muted)"};
              cursor:${state.darkMode ? "default" : "pointer"};font-family:var(--font);font-size:13px;font-weight:500">
            ◑ Dark Mode ${state.darkMode ? "(Active)" : ""}
          </button>
          <button
            onclick="if(state.darkMode)toggleTheme()"
            style="flex:1;padding:14px;border-radius:10px;border:1px solid ${!state.darkMode ? "var(--green)" : "var(--border)"};
              background:${!state.darkMode ? "var(--green-dim)" : "var(--surface2)"};
              color:${!state.darkMode ? "var(--green)" : "var(--muted)"};
              cursor:${!state.darkMode ? "default" : "pointer"};font-family:var(--font);font-size:13px;font-weight:500">
            ◐ Light Mode ${!state.darkMode ? "(Active)" : ""}
          </button>
        </div>
      </div>

      <div style="padding:14px;background:var(--surface2);border-radius:10px;border:1px solid var(--border);margin-bottom:16px">
        <div style="font-size:12px;color:var(--hint);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.8px;font-weight:500">Preview</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="cat-pill" style="background:var(--green-dim);color:var(--green)">Income</span>
          <span class="cat-pill" style="background:var(--red-dim);color:var(--red)">Expense</span>
          <span class="cat-pill" style="background:var(--amber-dim);color:var(--amber)">Food</span>
          <span class="cat-pill" style="background:var(--blue-dim);color:var(--blue)">Transport</span>
          <span class="cat-pill" style="background:var(--purple-dim);color:var(--purple)">Shopping</span>
        </div>
      </div>

      <div class="section-title" style="margin-top:4px">Data Management</div>

      <div style="display:flex;flex-direction:column;gap:10px">
        <button onclick="exportCSV()" class="settings-action-btn" style="border-color:rgba(46,204,143,0.3);color:var(--green);background:var(--green-dim)">
          ↓ Download CSV Export
          <span style="font-size:11px;opacity:0.7;display:block;margin-top:2px">${state.transactions.length} transactions will be exported</span>
        </button>

        <button onclick="resetToDefaults()" class="settings-action-btn" style="border-color:rgba(91,156,246,0.3);color:var(--blue);background:var(--blue-dim)">
          ↺ Reset to Sample Data
          <span style="font-size:11px;opacity:0.7;display:block;margin-top:2px">Restore the 30 original mock transactions</span>
        </button>

        <button onclick="clearAllData()" class="settings-action-btn" style="border-color:rgba(244,99,122,0.25);color:var(--red);background:var(--red-dim)">
          ✕ Clear All Transactions
          <span style="font-size:11px;opacity:0.7;display:block;margin-top:2px">This will permanently delete all data</span>
        </button>
      </div>
    </div>
  </div>

  <!-- Summary Stats Panel -->
  <div class="card">
    <div class="section-title">Data Summary</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px">
      ${[
        ["Total Records", state.transactions.length, "var(--text)", ""],
        [
          "Income Records",
          state.transactions.filter((t) => t.type === "income").length,
          "var(--green)",
          "",
        ],
        [
          "Expense Records",
          state.transactions.filter((t) => t.type === "expense").length,
          "var(--red)",
          "",
        ],
        ["Categories Used", breakdown.length, "var(--amber)", ""],
        ["Total Income", fmt(income), "var(--green)", ""],
        ["Total Expenses", fmt(expense), "var(--red)", ""],
      ]
        .map(
          ([label, val, color]) => `
        <div style="background:var(--surface2);border-radius:8px;padding:12px 14px;border:1px solid var(--border)">
          <div style="font-size:10px;color:var(--hint);text-transform:uppercase;letter-spacing:0.8px;margin-bottom:6px">${label}</div>
          <div style="font-size:20px;font-weight:600;font-family:var(--mono);color:${color}">${val}</div>
        </div>`,
        )
        .join("")}
    </div>
  </div>`;
}

// ─── SETTINGS ACTIONS ─────────────────────────────────────────────────────────
function resetToDefaults() {
  if (confirm("Reset all transactions to the original 30 sample records?")) {
    state.transactions = [...DEFAULT_TRANSACTIONS];
    persistState();
    renderPage();
    showToast("Reset to sample data");
  }
}

function clearAllData() {
  if (confirm("Delete ALL transactions? This cannot be undone.")) {
    state.transactions = [];
    persistState();
    renderPage();
    showToast("All transactions cleared");
  }
}
