function renderTransactions() {
  const cats = [...new Set(state.transactions.map((t) => t.cat))].sort();
  const tx = getFilteredTx();
  const isAdmin = state.role === "admin";

  const incomeTotal = tx
    .filter((t) => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);
  const expenseTotal = tx
    .filter((t) => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  return `
  <div class="filter-bar">
    <button class="filter-chip ${state.filters.type === "all" ? "active" : ""}" onclick="setFilter('type','all');renderPage()">All</button>
    <button class="filter-chip ${state.filters.type === "income" ? "active" : ""}" onclick="setFilter('type','income');renderPage()">Income</button>
    <button class="filter-chip ${state.filters.type === "expense" ? "active" : ""}" onclick="setFilter('type','expense');renderPage()">Expense</button>

    <select class="filter-select" onchange="setFilter('cat',this.value);renderPage()">
      <option value="all">All Categories</option>
      ${cats.map((c) => `<option value="${c}" ${state.filters.cat === c ? "selected" : ""}>${c}</option>`).join("")}
    </select>

    <select class="filter-select" onchange="setFilter('month',this.value);renderPage()">
      <option value="all">All Months</option>
      <option value="01" ${state.filters.month === "01" ? "selected" : ""}>January</option>
      <option value="02" ${state.filters.month === "02" ? "selected" : ""}>February</option>
      <option value="03" ${state.filters.month === "03" ? "selected" : ""}>March</option>
    </select>

    ${isAdmin ? `<button class="add-btn" onclick="openModal()">+ Add Transaction</button>` : ""}
  </div>

  <div class="card" style="padding:0;overflow:hidden">
    ${
      tx.length === 0
        ? `<div class="empty-state">
           <div class="empty-icon">◈</div>
           <div>No transactions found</div>
           <div style="font-size:12px;margin-top:6px;color:var(--hint)">Try adjusting your filters or search query</div>
         </div>`
        : `<div style="overflow-x:auto">
           <table>
             <thead><tr>
               <th onclick="toggleSort('date')">Date${sortArrow("date")}</th>
               <th onclick="toggleSort('desc')">Description${sortArrow("desc")}</th>
               <th>Category</th>
               <th>Type</th>
               <th onclick="toggleSort('amount')" style="text-align:right">Amount${sortArrow("amount")}</th>
               ${isAdmin ? '<th style="text-align:right">Actions</th>' : ""}
             </tr></thead>
             <tbody>
               ${tx
                 .map(
                   (t) => `
                 <tr>
                   <td style="color:var(--muted);font-family:var(--mono);font-size:12px;white-space:nowrap">${t.date}</td>
                   <td style="max-width:220px">${t.desc}</td>
                   <td>
                     <span class="cat-pill"
                       style="background:${CAT_BG[t.cat] || "rgba(138,143,168,0.12)"};color:${CAT_COLORS[t.cat] || "#8a8fa8"}">
                       ${t.cat}
                     </span>
                   </td>
                   <td><span class="type-badge ${t.type === "income" ? "type-income" : "type-expense"}">${t.type}</span></td>
                   <td style="text-align:right" class="${t.type === "income" ? "amount-pos" : "amount-neg"}">
                     ${t.type === "income" ? "+" : "-"}${fmt(t.amount)}
                   </td>
                   ${
                     isAdmin
                       ? `
                   <td style="text-align:right;white-space:nowrap">
                     <button class="btn-edit" onclick="editTx(${t.id})">Edit</button>
                     <button class="btn-del"  onclick="deleteTx(${t.id})">Del</button>
                   </td>`
                       : ""
                   }
                 </tr>`,
                 )
                 .join("")}
             </tbody>
           </table>
         </div>
         <div class="tbl-footer">
           <span>${tx.length} transaction${tx.length !== 1 ? "s" : ""}</span>
           <span>
             <span style="color:var(--green);font-family:var(--mono)">+${fmt(incomeTotal)}</span>
             &nbsp;·&nbsp;
             <span style="color:var(--red);font-family:var(--mono)">-${fmt(expenseTotal)}</span>
             &nbsp;·&nbsp;
             Net:&nbsp;<span style="font-family:var(--mono);color:${incomeTotal - expenseTotal >= 0 ? "var(--green)" : "var(--red)"}">
               ${fmtSign(incomeTotal - expenseTotal)}
             </span>
           </span>
         </div>`
    }
  </div>`;
}
