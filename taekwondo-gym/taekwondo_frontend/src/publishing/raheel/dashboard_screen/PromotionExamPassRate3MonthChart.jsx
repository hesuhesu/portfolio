import React from 'react';
import ReactApexChart from 'react-apexcharts';

const PromotionExamPassRate3MonthChart = () => {
    const series = [{
        name: 'Inflation',
        data: [85, 78, 100]
    }];

    const options = {
        legend: {
            show: false
        },
        chart: {
            height: 280,
            type: 'bar',
            toolbar: { show: false }
        },
        colors: ['#D3F2FF', '#D3F2FF', '#62D0FF'],
        plotOptions: {
            bar: {
                distributed: true,
                borderRadius: 8,
                borderRadiusApplication: 'end',
                borderRadiusWhenStacked: 'all',
                columnWidth: '32%',
                dataLabels: {
                    position: 'top',
                },
            }
        },
        states: {
            hover: {
                filter: {
                    type: 'none'
                }
            }
        },
        dataLabels: {
            enabled: true,
            // formatter: (val) => val + "%",
            offsetY: -30,
            style: {
                fontSize: '16px',
                fontWeight: 700,
                colors: ['#666666', '#666666', '#009CDE']
            }
        },
 
        xaxis: {
            categories: ["2월", "3월", "당월"],
            position: 'bottom',
            axisBorder: {
                show: true,
                color: '#E7EAF3',
                height: 1,
                strokeDashArray: 5,
                offsetX: 0,
                offsetY: 0
            },
            axisTicks: { show: false },
            labels: {
                style: {
                    colors: ['#666666', '#666666', '#009CDE'],  
                    fontSize: '16px',
                    fontWeight: undefined,  
                },
                formatter: function (value, timestamp, opts) { 
                    const index = opts?.dataPointIndex ?? opts?.tickIndex;
                    if (value === "당월") {
                        return value;  
                    }
                    return value;
                }
            },
            crosshairs: {
                fill: {
                    type: 'gradient',
                    gradient: {
                        colorFrom: '#D3F2FF',
                        colorTo: '#D3F2FF',
                        stops: [0, 100],
                        opacityFrom: 0.4,
                        opacityTo: 0.5,
                    }
                }
            },
            tooltip: { enabled: true }
        },
        yaxis: {
            max: 120,
            axisBorder: { show: false },
            axisTicks: { show: false },
            labels: { show: false },
        },
        grid: {
            padding: {
                top: -20,
                bottom: -10,
            },
            show: false,
            borderColor: 'transparent',
        }
    };

    return (
        <div className="promotion_exam_pass_rate">
            <ReactApexChart options={options} series={series} type="bar" height={280} />
        </div>
    );
}

export default PromotionExamPassRate3MonthChart;