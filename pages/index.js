import Link from 'next/link';
import React, { useContext } from 'react';
import { Layout, Menu, Button } from 'antd';
import { HomeOutlined, DashboardOutlined, UserOutlined } from '@ant-design/icons';
import { AppContext } from '../context/AppContext';

const { Sider, Content } = Layout;

export default function Home() {
  const { toggleTheme, theme } = useContext(AppContext);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['home']}
          style={{ height: '100%', borderRight: 0 }}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="students" icon={<UserOutlined />}>
            <Link href="/students">Students</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Content style={{
          padding: '50px 24px',
          background: theme === 'dark' ? 'linear-gradient(135deg, #333 0%, #000 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            textAlign: 'center',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            background: theme === 'dark' ? '#000' : 'rgba(255,255,255,0.95)',
            color: theme === 'dark' ? '#fff' : '#333',
            padding: '40px',
            maxWidth: '500px',
            width: '100%'
          }}>
            <img src="https://media1.tenor.com/m/xwrEEmNxv5gAAAAC/march-7th-evernight.gif" alt="image" style={{ height: '80px', borderRadius: '25px', marginBottom: '20px' }} />
            <h1 style={{ color: '#333', marginBottom: '16px' }}>
              Student Manager
            </h1>
            <p style={{ fontSize: '18px', color: '#666', marginBottom: '30px' }}>
              Major has been switched to Department
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
              <Link href="/students" passHref>
                <Button type="primary" size="large" style={{ height: '50px', fontSize: '16px', borderRadius: '25px', padding: '0 40px' }}>
                  Check out this awesome page!
                </Button>
              </Link>
              <Button size="small" onClick={toggleTheme} style={{ marginTop: '20px' }}>
                Toggle Theme
              </Button>
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
