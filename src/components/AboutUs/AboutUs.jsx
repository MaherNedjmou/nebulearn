import React from 'react'
import { VerticalTimeline, VerticalTimelineElement }  from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import { GiTeamIdea } from "react-icons/gi";
import { FaAward } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa";
import { PiChatsFill } from "react-icons/pi";
import './AboutUs.css'


const AboutUs = () => {
    const about_data=[
        {
            id: 1,
            title: 'Passionate Team',
            description: 'We at Nabulearn have a team that is passionate about revolutionizing computer science education',
            icon: <GiTeamIdea className='about-icon'/>
        },
        {
            id: 2,
            title: 'Gamified Platform',
            description: 'Our platform transforms learning into a fun and engaging experience through gamification',
            icon: <FaAward className='about-icon'/>
        },
        {
            id: 3,
            title: 'Personalized Learning',
            description: 'We provide personalized learning experiences that are tailored to your individual needs and preferences ',
            icon: <FaGraduationCap className='about-icon'/>
        },
        {
            id: 4,
            title: 'Supportive Community',
            description: 'Join our community of learners and experience collaboration and growth in a supportive environment',
            icon: <PiChatsFill className='about-icon'/>
        }
    ]

    return (
        <div className='about-us' id='About'>
            <div className="banner-left">
                <svg className='wave-down' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#2B2E4A" fillOpacity="1" d="M0,128L15,138.7C30,149,60,171,90,192C120,213,150,235,180,218.7C210,203,240,149,270,154.7C300,160,330,224,360,229.3C390,235,420,181,450,160C480,139,510,149,540,128C570,107,600,53,630,69.3C660,85,690,171,720,181.3C750,192,780,128,810,96C840,64,870,64,900,90.7C930,117,960,171,990,181.3C1020,192,1050,160,1080,144C1110,128,1140,128,1170,154.7C1200,181,1230,235,1260,256C1290,277,1320,267,1350,224C1380,181,1410,107,1425,69.3L1440,32L1440,320L1425,320C1410,320,1380,320,1350,320C1320,320,1290,320,1260,320C1230,320,1200,320,1170,320C1140,320,1110,320,1080,320C1050,320,1020,320,990,320C960,320,930,320,900,320C870,320,840,320,810,320C780,320,750,320,720,320C690,320,660,320,630,320C600,320,570,320,540,320C510,320,480,320,450,320C420,320,390,320,360,320C330,320,300,320,270,320C240,320,210,320,180,320C150,320,120,320,90,320C60,320,30,320,15,320L0,320Z"></path>
                </svg>
            </div>
            <div className="banner-right">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
                    <path fill="#2B2E4A" fillOpacity="1" d="M0,32L15,58.7C30,85,60,139,90,186.7C120,235,150,277,180,293.3C210,309,240,299,270,282.7C300,267,330,245,360,245.3C390,245,420,267,450,256C480,245,510,203,540,160C570,117,600,75,630,80C660,85,690,139,720,133.3C750,128,780,64,810,85.3C840,107,870,213,900,240C930,267,960,213,990,208C1020,203,1050,245,1080,224C1110,203,1140,117,1170,85.3C1200,53,1230,75,1260,117.3C1290,160,1320,224,1350,229.3C1380,235,1410,181,1425,154.7L1440,128L1440,0L1425,0C1410,0,1380,0,1350,0C1320,0,1290,0,1260,0C1230,0,1200,0,1170,0C1140,0,1110,0,1080,0C1050,0,1020,0,990,0C960,0,930,0,900,0C870,0,840,0,810,0C780,0,750,0,720,0C690,0,660,0,630,0C600,0,570,0,540,0C510,0,480,0,450,0C420,0,390,0,360,0C330,0,300,0,270,0C240,0,210,0,180,0C150,0,120,0,90,0C60,0,30,0,15,0L0,0Z"></path>
                </svg>
            </div>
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