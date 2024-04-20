import { Layout, Menu } from 'antd';
import { BarChartOutlined, ReadOutlined, BookOutlined, TrophyOutlined, PieChartFilled } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { FaUserFriends } from "react-icons/fa";
import { MdOutlineSpeed } from "react-icons/md";
import { useState } from 'react';
import './Sidebar.css';

const { Sider } = Layout;

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [userRole] = useState('student'); // HERE WE RETRIEVE THE USER ROLE

    const toggleCollapsed = () => {
        setCollapsed(!collapsed);
    };

    const menuItems = [
        {
            key: '1',
            icon: <ReadOutlined />,
            label: 'Courses',
            // link: '/courses',
        },
        {
            key: '2',
            icon: <BarChartOutlined />,
            label: 'Progression',
            // link: '/progression',
        },
        {
            key: '3',
            icon: <TrophyOutlined />,
            label: 'Leaderboard',
            // link: '/leaderboard',
        },
        {
            key: '4',
            icon: <BookOutlined />,
            label: 'My Courses',
            // link: '/my-courses',
        },
        {
            key: '5',
            icon: <PieChartFilled />,
            label: 'Statistics',
            // link: '/statistics',
        },
        {
            key: '6',
            icon: <FaUserFriends />,
            label: 'Users',
            // link: '/users',
        },
        {
            key: '7',
            icon: <MdOutlineSpeed />,
            label: 'System\'s performance',
            // link: '/performance',
        },
    ];

    const getMenuItems = () => {
        switch (userRole) {
            case 'student':
                return [menuItems[0], menuItems[1], menuItems[2], menuItems[3]];
            case 'teacher':
                return [menuItems[0], menuItems[4]];
            case 'admin':
                return [menuItems[5], menuItems[6]]; 
            default:
                return []; 
        }
    };

    const filteredMenuItems = getMenuItems(); 

    return (
        <Layout className='fixed-bar'>
            <Sider collapsed={collapsed} collapsible onCollapse={toggleCollapsed} className='sidebar'>
                <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']} className='menu-bar'>
                    {filteredMenuItems.map(item => (
                        <Menu.Item key={item.key} icon={item.icon}>
                            <Link to={item.link}>{item.label}</Link>
                        </Menu.Item>
                    ))}
                </Menu>
            </Sider>
        </Layout>
    );
}

export default Sidebar;
