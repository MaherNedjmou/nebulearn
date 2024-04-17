import React from 'react'
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Bs1Circle } from "react-icons/bs";
import './AboutUs.css'


const AboutUs = () => {
    const about_data=[
        {
            id: 1,
            title: 'Software Engineering',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, maxime. ',
            icon: <Bs1Circle />
        },
        {
            id: 2,
            title: 'Software Engineering',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, maxime. ',
            icon: <Bs1Circle/>
        },
        {
            id: 3,
            title: 'Software Engineering',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, maxime. ',
            icon: <Bs1Circle/>
        },
        {
            id: 4,
            title: 'Software Engineering',
            description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque, maxime. ',
            icon: <Bs1Circle/>
        }
    ]

    return (
        <div className='about-us'>
            <h1>About Us</h1>
            <VerticalTimeline 
                className="vertical-timeline"
                lineColor="var(--cyber-gray)"
            >
                {about_data.map((data, index) => (
                    <VerticalTimelineElement
                        key={index}
                        icon={data.icon}
                        contentArrowStyle={{ borderRight: '15px solid  var(--cyber-blue)' }}
                    >
                        <h3 className="vertical-timeline-element-title">{data.title}</h3>
                        <p>{data.description}</p>
                    </VerticalTimelineElement>
                ))}
            </VerticalTimeline>
        </div>
    )
}

export default AboutUs