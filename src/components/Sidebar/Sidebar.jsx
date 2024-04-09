import { Layout} from 'antd'
import { BarChartOutlined, ReadOutlined, BookOutlined , TrophyOutlined} from '@ant-design/icons' 
import { useState } from 'react'
import { Menu } from 'antd'
import './Sidebar.css'

const {Sider} = Layout
function Sidebar() {
    const [collapsed, setCollapsed] = useState(false)
    const toggleCollapsed = () => {
        setCollapsed(!collapsed)
    }

    let items=[
        { 
            key: '1',
            icon: <BookOutlined />,
            label: 'Courses',
        },
        {
            key: '2',
            icon: <BarChartOutlined />,
            label: 'Progression',
        },
        {
            key: '3',
            icon: <TrophyOutlined />,
            label: 'Leaderboard',
        },
        {
            key: '4',
            icon: <ReadOutlined />,
            label: 'My Courses',
        }
    ]

    return (
        <>
            <Layout className='fixed-bar' >
                <Sider collapsed={collapsed} collapsible onCollapse={toggleCollapsed} className='sidebar'>
                <Menu
                    theme="dark"
                    mode="inline"
                    defaultSelectedKeys={['1']}
                    className='menu-bar'
                    items={items}
                />
                </Sider>
            </Layout>
        </>
    )
}

export default Sidebar
