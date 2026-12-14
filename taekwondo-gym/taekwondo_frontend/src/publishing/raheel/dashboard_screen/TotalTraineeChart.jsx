import React from 'react';
import ReactApexChart from 'react-apexcharts';

const TotalTraineeChart = () => {
    const total = 38;
    const studentCount = 37;
    const pausedCount = 1;

    const chartOptions = {
        chart: {
            type: 'donut',
            animations: {
                enabled: false
            }
        },
        series: [studentCount, pausedCount],
        labels: ['수련생', '휴관생'],
        legend: { 
            show: false 
        },
        colors: ['#62D0FF', '#EEEEEE'],
        plotOptions: {
            pie: {
                donut: {
                    size: '65%',
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            showAlways: true,
                            label: '전체',
                            color: '#666666',
                            fontSize: '16px',
                            fontWeight: 700,
                            offsetY: -15
                        },
                        value: {
                            show: true,
                            color: '#060606',
                            fontSize: '22px',
                            fontWeight: 700,
                            formatter: () => total.toString(),
                            offsetY: 15
                        }
                    }
                }
            }
        },
        dataLabels: { 
            enabled: false 
        },
        stroke: {
            show: true,
            width: 0,
            colors: ['#ffffff']
        },
        states: {
            hover: {
                filter: {
                    type: 'none'
                }
            }
        },
        tooltip: { 
            enabled: false 
        }
    };

    return (
        <div className="total_trainee_container">
            <div className="total_trainee_chart">
                <ReactApexChart
                    options={chartOptions}
                    series={[studentCount, pausedCount]}
                    type="donut"
                    width={175}
                    height={175}
                />
            </div>
            <div className="total_trainee_legend">
                <div className="total_trainee_item">
                    <div className='d-flex align-items-center'>
                        <div className="total_trainee_dot dot_blue"></div>
                        <div className="total_trainee_label">수련생</div>
                    </div>
                    <div className="total_trainee_count">{studentCount}</div>
                </div>
                <div className="total_trainee_item">
                    <div className='d-flex align-items-center'>
                        <div className="total_trainee_dot dot_gray"></div>
                        <div className="total_trainee_label">휴관생</div>
                    </div>
                    <div className="total_trainee_count">{pausedCount}</div>
                </div>
            </div>
        </div>
    );
};

export default TotalTraineeChart;