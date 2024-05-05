import './BarChartCompo.css'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js/auto'

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
)

const BarChartCompo = () => {
    

    return (
        <Bar 
            options={{
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    },
                    title: {
                        display: true,
                        text: '# of Students per level',
                    }
                },
            }}

            data={{
                labels: ['Bachelor1', 'Bachelor2', 'Bachelor3', 'Master1', 'Master2'],
                datasets: [
                    {
                        label: '# of Students',
                        data: [12, 19, 3, 5, 2 ],
                        backgroundColor: [
                            '#853f8d',
                            '#8977db',
                            '#7d0185',
                            '#b133c9',
                            '#a15dea'
                        ],
                        borderColor: [
                            'transparent',
                        ],
                        hoverOffSet: 4,
                    }
                ]
            }}
        />
    )
}

export default BarChartCompo