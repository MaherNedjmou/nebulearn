import React from 'react'
import './LineChartCompo.css'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, scales } from 'chart.js/auto'


ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const data = {
  labels: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  datasets: [
    {
      label: 'Students',
      data: [65, 59, 80, 81, 56, 55, 40],
      fill: false,
      backgroundColor: '#8977db',
      borderColor: '#853f8d',
      tension: 0.1
    }
  ]
}

const options = {
  responsive: true,
  plugins: {
    legend: {
      display: true,
      position: 'top',
    },
    scales: {
      x: {
        ticks: {
          fontColor: '#fff'
        }
      },
      y: {
        ticks: {
          display: false
        }
      }
    }
  },
}

const LineChartCompo = () => {
  return (
    <div className="line-chart">
      <h2>Students' activness in a week</h2>
      <Line options={options} data={data} />
    </div>
  )
}

export default LineChartCompo