document.addEventListener("DOMContentLoaded", function () {
    const ctx = document.getElementById("revenueChart");

    // Nếu không tìm thấy canvas, thoát luôn
    if (!ctx) {
        console.warn("Không tìm thấy canvas #revenueChart");
        return;
    }

    console.log("Đang khởi tạo biểu đồ...");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["16/10", "17/10", "18/10", "19/10", "20/10", "21/10", "22/10"],
            datasets: [{
                label: "Doanh thu (triệu ₫)",
                data: [8, 10, 12, 9, 14, 18, 22],
                fill: true,
                backgroundColor: "rgba(0, 123, 255, 0.1)",
                borderColor: "#007bff",
                tension: 0.3,
                borderWidth: 2,
                pointBackgroundColor: "#007bff",
                pointBorderWidth: 1.5,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + "M";
                        }
                    }
                },
                x: {
                    grid: { color: "#eee" },
                    ticks: { color: "#666" }
                }
            },
            plugins: {
                legend: { display: true },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.parsed.y + " triệu ₫";
                        }
                    }
                }
            }
        }
    });
});