import { useState, useEffect} from 'react';
import { Layout, Menu } from 'antd';
import { BarChartOutlined, ReadOutlined, BookOutlined, TrophyOutlined, PieChartFilled } from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { FaUserFriends } from "react-icons/fa";
import { MdOutlineSpeed } from "react-icons/md";
import { GiNotebook } from "react-icons/gi";
import { FiLogOut } from "react-icons/fi";
import { CgProfile } from "react-icons/cg";
import { FaRegEdit } from "react-icons/fa";
import './Sidebar.css';


const { Sider } = Layout;

function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [userRole] = useState('teacher'); // HERE WE RETRIEVE THE USER ROLE
    const [open, setOpen] = useState(false);

    const toggleCollapsed = () => {
        setCollapsed(!collapsed);
    };

    const menuItems = [
        {
            key: '1',
            icon: <ReadOutlined />,
            label: 'Courses',
            link: '/dashboard/courses',
        },
        {
            key: '2',
            icon: <BarChartOutlined />,
            label: 'Progress',
            link: '/dashboard/progress',
        },
        {
            key: '3',
            icon: <TrophyOutlined />,
            label: 'Leaderboard',
            link: '/dashboard/leaderboard',
        },
        {
            key: '4',
            icon: <BookOutlined />,
            label: 'My Courses',
            link: '/dashboard/my-courses',
        },
        {
            key: '5',
            icon: <PieChartFilled />,
            label: 'Statistics',
            link: '/dashboard/statistics',
        },
        {
            key: '6',
            icon: <FaUserFriends />,
            label: 'Users',
            link: '/dashboard/users',
        },
        {
            key: '7',
            icon: <MdOutlineSpeed />,
            label: 'System performance',
            link: '/dashboard/performance',
        },
        {
            key: '8',
            icon: <GiNotebook />,
            label: 'Course management',
            link: '/dashboard/course-management',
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
                return [menuItems[7]]; 
        }
    };

    const filteredMenuItems = getMenuItems(); 

    return (
        <Layout className='fixed-bar'>
            <Sider collapsed={collapsed} collapsible onCollapse={toggleCollapsed} className='sidebar'>
                <div className='logo' onClick={() => setOpen(!open)}>
                    <img src='https://images.pexels.com/photos/1524484/pexels-photo-1524484.jpeg?' className='logo-icon'/>
                    {!collapsed && <div className='logo-text'>
                        <p>Username</p>
                        <p>Title</p>
                    </div>}
                </div>
                <div className={`dropdown-menu ${open ? 'active' : 'inactive'}`}>
                    <DropdownMenu />
                </div>

                <Menu theme="dark" mode="inline" className='menu-bar'>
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

function DropdownMenu() {
    return (
        <>
            <div className='dropdown-header'>
                <img src="https://images.pexels.com/photos/1524484/pexels-photo-1524484.jpeg?"/>
                <div className='dropdown-text'>
                    <p>Username</p>
                </div>
            </div>
            <ul>
                <DropdownItem icon={<CgProfile />} label='My Profile' />
                <DropdownItem icon={<FaRegEdit />} label='Edit Profile' />
                <DropdownItem icon={<FiLogOut />} label='Log out' />
            </ul>
        </>

    )
}

function DropdownItem({icon, label}) {
    return (
        <li className='dropdown-item'>
            <div className='dropdown-icon'>{icon}</div>
            <div className='dropdown-label'>{label}</div>
        </li>
    )
}

export default Sidebar;




// import { Layout, Menu } from 'antd';
// import { BarChartOutlined, ReadOutlined, BookOutlined, TrophyOutlined, PieChartFilled } from '@ant-design/icons';
// import { Link, useLocation } from 'react-router-dom';
// import { FaUserFriends } from "react-icons/fa";
// import { MdOutlineSpeed } from "react-icons/md";
// import { GiNotebook } from "react-icons/gi";
// import { useState, useEffect } from 'react';
// import './Sidebar.css';
// import axiosInstance from '../../utils/axiosInstance';

// const { Sider } = Layout;

// function Sidebar() {
//     const [collapsed, setCollapsed] = useState(false);
//     const [userRole, setUserRole] = useState();
//     const location = useLocation();

//     useEffect(() => {
//         getUserRole();  
//     }, []);

//     const getUserRole = async () => {
//         const response = await axiosInstance.get('role');
//         setUserRole(response.data.role);
//     };

//     const toggleCollapsed = () => {
//         setCollapsed(!collapsed);
//     };

//     const menuItems = [
//         {
//             key: '1',
//             icon: <ReadOutlined />,
//             label: 'Courses',
//             link: '/dashboard/courses',
//         },
//         {
//             key: '2',
//             icon: <BarChartOutlined />,
//             label: 'Progress',
//             link: '/dashboard/progress',
//         },
//         {
//             key: '3',
//             icon: <TrophyOutlined />,
//             label: 'Leaderboard',
//             link: '/dashboard/leaderboard',
//         },
//         {
//             key: '4',
//             icon: <BookOutlined />,
//             label: 'My Courses',
//             link: '/dashboard/my-courses',
//         },
//         {
//             key: '5',
//             icon: <PieChartFilled />,
//             label: 'Statistics',
//             link: '/dashboard/statistics',
//         },
//         {
//             key: '6',
//             icon: <FaUserFriends />,
//             label: 'Users',
//             link: '/dashboard/users',
//         },
//         {
//             key: '7',
//             icon: <MdOutlineSpeed />,
//             label: 'System performance',
//             link: '/dashboard/performance',
//         },
//         {
//             key: '8',
//             icon: <GiNotebook />,
//             label: 'Course management',
//             link: '/dashboard/course-management',
//         },
//     ];

//     const getMenuItems = () => {
//         if (userRole === 'student') {
//             return [menuItems[0], menuItems[1], menuItems[2], menuItems[3]];
//         } else if (userRole === 'teacher') {
//             return [menuItems[0], menuItems[4]];
//         } else if (userRole === 'admin') {
//             return [menuItems[5], menuItems[6]];
//         } else {
//             return [menuItems[7]];
//         }
//     };

//     const filteredMenuItems = getMenuItems(); 

//     return (
//         <Layout className='fixed-bar'>
//             <Sider collapsed={collapsed} collapsible onCollapse={toggleCollapsed} className='sidebar'>
//                 <Menu theme="dark" mode="inline" className='menu-bar' defaultSelectedKeys={[location.pathname]}>
//                     {filteredMenuItems.map(item => (
//                         <Menu.Item key={item.link} icon={item.icon}>
//                             <Link to={item.link}>{item.label}</Link>
//                         </Menu.Item>
//                     ))}
//                 </Menu>
//             </Sider>
//         </Layout>
//     );
// }

// export default Sidebar;
