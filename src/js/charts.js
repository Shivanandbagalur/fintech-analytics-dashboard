// this is chart instances registry
let chartInstances = {};

function destroyCharts() {
  Object.values(chartInstances).forEach((c) => c.destroy());
  chartInstances = {};
}

function buildCharts() {
  const monthly = getMonthlyData();
  const breakdown = getCatBreakdown();

  // Line chart for the Income vs Expenses trend
  const trendEl = document.getElementById("trendChart");
  if (trendEl) {
    chartInstances.trend = new Chart(trendEl, {
      type: "line",
      data: {
        labels: monthly.map((m) => m.m),
        datasets: [
          {
            label: "Income",
            data: monthly.map((m) => m.inc),
            borderColor: "#2ecc8f",
            backgroundColor: "rgba(46,204,143,0.08)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#2ecc8f",
            pointRadius: 5,
            pointHoverRadius: 7,
            borderWidth: 2,
          },
          {
            label: "Expenses",
            data: monthly.map((m) => m.exp),
            borderColor: "#f4637a",
            backgroundColor: "rgba(244,99,122,0.08)",
            tension: 0.4,
            fill: true,
            pointBackgroundColor: "#f4637a",
            pointRadius: 5,
            pointHoverRadius: 7,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (c) => " " + fmt(c.raw) } },
        },
        scales: {
          x: {
            ticks: { color: "#8a8fa8" },
            grid: { color: "rgba(255,255,255,0.04)" },
          },
          y: {
            ticks: {
              color: "#8a8fa8",
              callback: (v) => "₹" + (v / 1000).toFixed(0) + "k",
            },
            grid: { color: "rgba(255,255,255,0.04)" },
          },
        },
      },
    });
  }

  // Doughnut chart for the Spending breakdown
  const donutEl = document.getElementById("donutChart");
  if (donutEl) {
    const top5 = breakdown.slice(0, 5);
    chartInstances.donut = new Chart(donutEl, {
      type: "doughnut",
      data: {
        labels: top5.map((c) => c[0]),
        datasets: [
          {
            data: top5.map((c) => c[1]),
            backgroundColor: top5.map((c) => CAT_COLORS[c[0]] || "#8a8fa8"),
            borderWidth: 2,
            borderColor: "#161a23",
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "68%",
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: { label: (c) => " " + c.label + ": " + fmt(c.raw) },
          },
        },
      },
    });
  }

  // Bar chart for the Monthly overview
  const barEl = document.getElementById("monthlyBar");
  if (barEl) {
    chartInstances.bar = new Chart(barEl, {
      type: "bar",
      data: {
        labels: monthly.map((m) => m.m),
        datasets: [
          {
            label: "Income",
            data: monthly.map((m) => m.inc),
            backgroundColor: "rgba(46,204,143,0.7)",
            borderRadius: 6,
            borderSkipped: false,
          },
          {
            label: "Expenses",
            data: monthly.map((m) => m.exp),
            backgroundColor: "rgba(244,99,122,0.7)",
            borderRadius: 6,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (c) => " " + fmt(c.raw) } },
        },
        scales: {
          x: { ticks: { color: "#8a8fa8" }, grid: { display: false } },
          y: {
            ticks: {
              color: "#8a8fa8",
              callback: (v) => "₹" + (v / 1000).toFixed(0) + "k",
            },
            grid: { color: "rgba(255,255,255,0.04)" },
          },
        },
      },
    });
  }
}
