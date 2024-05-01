import React from 'react'
import './PieChartCompo.css'
import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, Tooltip, Legend, ArcElement} from 'chart.js/auto'

ChartJS.register(Tooltip, Legend, ArcElement)

const data = {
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
}

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'left',
    },
  },
}

const PieChartCompo = () => {
  return (
    <div className="pie-chart">
      <h2>Students by institutional level</h2>
      <Pie data={data} options={options} />
    </div>
  )
}

export default PieChartCompo







// import React, { useState, useEffect } from 'react';
// import './PieChartCompo.css';
// import { Pie } from 'react-chartjs-2';
// import axiosInstance from '../../utils/axiosInstance';

// const PieChartCompo = () => {
//   const [studentData, setStudentData] = useState({});

//   useEffect(() => {
//     Load();
//   }, []);
        
//   async function Load() {
//     const response = await axiosInstance.get('student-count-by-level'); 
//     setStudentData(response.data);
//   }

//   const formattedData = {
//     labels: Object.keys(studentData),
//     datasets: [
//       {
//         label: '# of Students',
//         data: Object.values(studentData),
//         backgroundColor: [
//           '#853f8d',
//           '#8977db',
//           '#7d0185',
//           '#b133c9',
//           '#a15dea'
//         ],
//         borderColor: ['transparent'],
//         hoverOffSet: 4,
//       },
//     ],
//   };

//   const options = {
//     responsive: true,
//     plugins: {
//       legend: {
//         position: 'left',
//       },
//     },
//   };

//   return (
//     <div className="pie-chart">
//       <h2>Students by institutional level</h2>
//       <Pie data={formattedData} options={options} />
//     </div>
//   );
// };

// export default PieChartCompo;
