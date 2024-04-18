import React from 'react';
import { Collapse } from 'antd';
import './Faq.css'

const qsts = [
    {
        answ: 'Yes, Nabulearn is completely free to use! Dive into our platform and start exploring computer science without any cost.'
    },
    {
        answ: 'Once you enroll in a course, you\'ll have access to interactive lessons and games. Simply navigate to the course page  and click on the \'Play Game\' button to start playing.'
    },
    {
        answ: 'We value your feedback! To leave feedback for a course, go to the course page and click on the \'Leave Feedback\' button. You can share your thoughts, suggestions, and ratings.'
    },
    {
        answ: 'Absolutely! Nebulearn provides a chatroom feature where you can engage in discussions with fellow students. Simply go to the chatroom section and start chatting with your peers.'
    }
]
const items = (panelStyle) => [
    {
        key: '1',
        label: 'Is Nebulearn free to use?',
        children: <p>{qsts[0].answ}</p>,
        style: panelStyle
    },
    {
        key: '2',
        label: 'How do I play games?',
        children: <p>{qsts[1].answ}</p>,
        style: panelStyle
    },
    {
        key: '3',
        label: 'How can I leave feedback?',
        children: <p>{qsts[2].answ}</p>,
        style: panelStyle
    },
    {
        key: '4',
        label: 'Can I discuss in chatroom?',
        children: <p>{qsts[3].answ}</p>,
        style: panelStyle
    }
];
const Faq = () => {
    const panelStyle = {  borderRadius: 4, marginBottom: 1};
    return (
        <div className='faq'>
            <h1>Frequently Asked Questions</h1>
            <Collapse 
            className='accordion'
            items={items(panelStyle)}
            expandIconPosition={'right'}
            bordered={false}
            />
        </div>
    )
};
export default Faq;