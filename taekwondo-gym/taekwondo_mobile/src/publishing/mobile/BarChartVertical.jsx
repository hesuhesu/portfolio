import React from "react";
import { Line } from "react-chartjs-2";
import Chart from 'chart.js/auto';
import { Chart as ChartJS, registerables } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { useEffect } from "react";
ChartJS.register(...registerables);

export const BarChartVertical = () => {

    const labels = ["", "", "", "20일", "", "", "", "", "", "", "", ""];
    const data = {
        labels: ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"],
        datasets: [
            {
                yAxisID: "left-y-axis",
                type: "bar",
                label: "",
                borderColor: "#fff",
                backgroundColor: ["#DFDFDF", "#DFDFDF", "#DFDFDF", "#DFDFDF", "#2B69F5", "#DFDFDF", "#DFDFDF", "#DFDFDF", "#DFDFDF", "#DFDFDF", "#DFDFDF", "#DFDFDF"],
                borderWidth: 0,
                borderRadius: 3,
                fill: true,
                barThickness: 19,
                data: [100, 50, 50, 50, 50, 5, 5, 50, 50, 50, 50, 50],
                datalabels: {
                    align: 'end',
                    anchor: 'end',
                }
            }
        ]
    };

    const options = {
        plugins: {
            legend: {
                display: false
            },
            datalabels: {
                color: "#808080",
                display: true,
                formatter: (value, ctx) => {
                    return labels[ctx.dataIndex];
                },
                font: {
                    color: '#808080',
                    weight: '400',
                    size: '12px',
                    letterSpacing: '-0.6px'
                },
                anchor: 'center',
            }
        },
        fill: false,
        interaction: {
            intersect: false
        },
        radius: 0,
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                border: {
                    color: '#aaa',
                },
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    callback: function (value) {
                        const maxLineLength = 10;
                        const words = this.getLabelForValue(value)
                            .toString()
                            .split(" ");
                        let lines = [];
                        let currentLine = "";
                        words.forEach((word) => {
                            if (currentLine.length + word.length + 1 <= maxLineLength) {
                                currentLine += (currentLine.length ? " " : "") + word;
                            } else {
                                lines.push(currentLine);
                                currentLine = word;
                            }
                        });
                        lines.push(currentLine);
                        return lines;
                    },
                    color: "#808080",
                    font: {
                        size: '13',
                        fontFamily: "Pretendard"
                    },
                },
            },
            "left-y-axis": {
                max: 110,
                min: 0,
                border: {
                    color: '#fff',
                },
                grid: {
                    display: false,
                    drawBorder: false,
                },
                ticks: {
                    display: false,
                },
            }
        },
        // plugins: [ChartDataLabels]
    };
    return <Line id="barchart" data={data} options={options} plugins={[ChartDataLabels]} />;
};

export default BarChartVertical;
