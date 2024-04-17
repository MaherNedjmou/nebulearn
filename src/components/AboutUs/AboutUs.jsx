import React from 'react'
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { Bs1Circle } from "react-icons/bs";
import './AboutUs.css'


const AboutUs = () => {
    const about_data=[
        {
            id: 1,
            title: 'Passionate Team',
            description: 'We at Nabulearn have a team that is passionate about revolutionizing computer science education',
            icon: <Bs1Circle className='about-icon'/>
        },
        {
            id: 2,
            title: 'Gamified Platform',
            description: 'Our platform transforms learning into a fun and engaging experience through gamification',
            icon: <Bs1Circle className='about-icon'/>
        },
        {
            id: 3,
            title: 'Personalized Learning',
            description: 'We provide personalized learning experiences that are tailored to your individual needs and preferences ',
            icon: <Bs1Circle className='about-icon'/>
        },
        {
            id: 4,
            title: 'Supportive Community',
            description: 'Join our community of learners and experience collaboration and growth in a supportive environment',
            icon: <Bs1Circle className='about-icon'/>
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