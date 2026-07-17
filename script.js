let chart;

/* Sample data (replace with backend later) */
let data = [
    { time: "1", cpu: 45, cost: 120 },
    { time: "2", cpu: 60, cost: 140 },
    { time: "3", cpu: 35, cost: 110 },
    { time: "4", cpu: 70, cost: 160 },
    { time: "5", cpu: 50, cost: 130 }
];

/* Animate metric numbers */
function animateValue(el, end, suffix = "") {
    if (!el) return; // ✅ Prevent undefined errors
    let start = 0;
    const step = end / 40;
    const timer = setInterval(() => {
        start += step;
        if (start >= end) {
            el.textContent = end.toFixed(1) + suffix;
            clearInterval(timer);
        } else {
            el.textContent = start.toFixed(1) + suffix;
        }
    }, 20);
}

/* Update metrics */
function updateMetrics() {
    const avgCPU = data.reduce((a, b) => a + b.cpu, 0) / data.length;
    const totalCost = data.reduce((a, b) => a + b.cost, 0);

    animateValue(document.getElementById("cpu"), avgCPU, "%");
    animateValue(document.getElementById("cost"), totalCost, "");
}

/* Chart rendering */
function renderChart() {
    const ctx = document.getElementById("cpuChart");
    if (!ctx) return; // ✅ Prevent undefined errors

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "line",
        data: {
            labels: data.map(d => d.time),
            datasets: [{
                label: "CPU Usage",
                data: data.map(d => d.cpu),
                borderColor: "#3b82f6",
                backgroundColor: "rgba(59,130,246,0.2)",
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true, max: 100 }
            }
        }
    });
}

/* AI Analyze */
function analyze() {
    const btn = document.getElementById("analyzeBtn");
    if (!btn) return;

    btn.disabled = true;
    btn.textContent = "🤖 Analyzing...";
    document.getElementById("status").textContent = "AI processing workloads...";

    setTimeout(() => {
        document.getElementById("savings").textContent = "$12,450";
        document.getElementById("optBtn").disabled = false;
        document.getElementById("status").textContent = "✅ AI Analysis Complete!";
        document.getElementById("recommendations").innerHTML = `
            <div class="rec">Scale down underutilized instances</div>
            <div class="rec">Use spot instances</div>
            <div class="rec">Enable auto shutdown at night</div>
        `;
        btn.disabled = false;
        btn.textContent = "🔮 AI Analyze";
    }, 2000);
}

/* Optimize */
function optimize() {
    const statusEl = document.getElementById("status");
    if (statusEl) {
        statusEl.textContent = "⚡ Optimization Applied — 35% Cost Saved!";
    }
}

/* Button bindings */
document.addEventListener("DOMContentLoaded", () => {
    const analyzeBtn = document.getElementById("analyzeBtn");
    const optBtn = document.getElementById("optBtn");

    if (analyzeBtn) analyzeBtn.onclick = analyze;
    if (optBtn) optBtn.onclick = optimize;

    updateMetrics();
    renderChart();
});
