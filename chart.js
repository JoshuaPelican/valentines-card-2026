/*
const xValues = ["Me", "Your Family", "God"]
const yValues = [10, 25, 100]
const barColor ="#aa0c10";
const barColors = [barColor, barColor, barColor]
 

let chart = new Chart("chart", {
    type: "bar",
    data: {
        labels: xValues,
        datasets: [{
            backgroundColor: barColors,
            data: yValues
        }]
    },
    options: {
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                border: {
                    color: "black",
                    width: 1
                },
                grid: {
                    display: false
                }
            },
            y: {
                display: false
            }
        },
        events: []
    }
});



function update() {
    yValues[2] ++;
    chart.update();

    requestAnimationFrame(update);
}

requestAnimationFrame(update);
*/