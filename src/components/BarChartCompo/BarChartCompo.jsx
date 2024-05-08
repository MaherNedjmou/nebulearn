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








// import './BarChartCompo.css'
// import { Bar } from 'react-chartjs-2'
// import { useState, useEffect } from 'react'
// import axiosInstance from '../../utils/axiosInstance'
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js/auto'
// import { useParams } from 'react-router-dom'

// ChartJS.register(
//     CategoryScale,
//     LinearScale,
//     BarElement,
//     Title,
//     Tooltip,
//     Legend
// )

// const BarChartCompo = () => {
//     const [studentData, setStudentData] = useState({});
//     const { id } = useParams();

//     useEffect(() => {
//       Load();
//     }, [id]);

//     async function Load() {
//       const response = await axiosInstance.get(`student-count-by-course/${id}/`); 
//       setStudentData(response.data.level_counts);
//     }

//     return (
//         <Bar 
//             options={{
//                 responsive: true,
//                 plugins: {
//                     legend: {
//                         display: false
//                     },
//                     title: {
//                         display: true,
//                         text: '# of Students per level',
//                     }
//                 },
//             }}

//             data={{
//                 labels: Object.keys(studentData),
//                 datasets: [
//                     {
//                         label: '# of Students',
//                         data: Object.values(studentData),
//                         backgroundColor: [
//                             '#853f8d',
//                             '#8977db',
//                             '#7d0185',
//                             '#b133c9',
//                             '#a15dea'
//                         ],
//                         borderColor: [
//                             'transparent',
//                         ],
//                         hoverOffSet: 4,
//                     }
//                 ]
//             }}
//         />
//     )
// }

// export default BarChartCompo