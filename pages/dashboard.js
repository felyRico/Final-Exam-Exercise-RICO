
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, List, Avatar, Layout, Typography, Spin, message, Button, Menu, Row, Col } from "antd";
import Link from "next/link";
import { HomeOutlined, DashboardOutlined, UserOutlined } from '@ant-design/icons';

const { Content, Header, Sider } = Layout;
const { Title, Paragraph } = Typography;

const Dashboard = ({ totalStudentsCount, majorsList }) => {
  const [randomStudent, setRandomStudent] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchRandomStudent = async () => {
      setLoading(true);
      try {
        const res = await axios.get("https://dummyjson.com/users");
        const users = res.data.users || [];
        if (users.length > 0) {
          const randomIndex = Math.floor(Math.random() * users.length);
          setRandomStudent(users[randomIndex]);
        }
      } catch (error) {
        message.error("Failed to load random student");
      } finally {
        setLoading(false);
      }
    };
    fetchRandomStudent();
  }, []);

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={200} style={{ background: '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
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
      <Layout style={{ padding: 24 }}>
        <Header style={{ background: "inherit", marginBottom: 32 }}>
          <Title level={1} style={{ margin: 0 }}>
            Dashboard
          </Title>
          <Link href="/" passHref legacyBehavior>
            <Button type="primary" size="Large" style={{ marginTop: 16 }}>
              Go back to Home
            </Button>
          </Link>
        </Header>
        <Content style={{ marginTop: 24 }}>
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={24} md={8} lg={8} xl={8}>
              <Card title={<span style={{ fontSize: 24 }}>Total Students</span>} style={{ marginBottom: 16, height: 300, padding: 20 }}>
                <Paragraph style={{ fontSize: 48, marginBottom: 0, textAlign: 'center' }}>
                  {totalStudentsCount}
                </Paragraph>
              </Card>
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8}>
              <Card title={<span style={{ fontSize: 24 }}>Majors / Departments</span>} style={{ marginBottom: 16, height: 300, padding: 20 }}>
                <List
                  dataSource={majorsList}
                  renderItem={(item) => (
                    <List.Item style={{ fontSize: 18 }}>
                      {
                      }
                      {typeof item === 'object' && item !== null
                        ? item.name ?? item.slug ?? item.url ?? JSON.stringify(item)
                        : item}
                    </List.Item>
                  )}
                  style={{ maxHeight: 200, overflowY: "auto" }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={24} md={8} lg={8} xl={8}>
              <Card title={<span style={{ fontSize: 24 }}>Random Student of the Day</span>} style={{ height: 300, padding: 20 }}>
                {loading ? (
                  <Spin size="large" />
                ) : randomStudent ? (
                  <List.Item>
                    <List.Item.Meta
                      avatar={<Avatar src={randomStudent.image} size={64} />}
                      title={<span style={{ fontSize: 20 }}>{`${randomStudent.firstName} ${randomStudent.lastName}`}</span>}
                      description={<span style={{ fontSize: 16 }}>{randomStudent.email}</span>}
                    />
                  </List.Item>
                ) : (
                  <Typography.Text style={{ fontSize: 18 }}>No student available</Typography.Text>
                )}
              </Card>
            </Col>
          </Row>
        </Content>
      </Layout>
    </Layout>
  );
};

export async function getServerSideProps() {
  try {
    const resCategories = await axios.get("https://dummyjson.com/products/categories");
    // Normalize incoming data into an array of strings. Some APIs return
    // string categories, others may return objects like { slug, name, url }.
    let majorsList = resCategories.data || [];
    if (Array.isArray(majorsList)) {
      majorsList = majorsList.map((item) =>
        typeof item === "string"
          ? item
          : item?.name ?? item?.slug ?? item?.url ?? JSON.stringify(item)
      );
    }

    const resUsers = await axios.get("https://dummyjson.com/users");
    const totalStudentsCount = resUsers.data.total || 0;

    return {
      props: {
        majorsList,
        totalStudentsCount,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      props: {
        majorsList: [],
        totalStudentsCount: 0,
      },
    };
  }
}

export default Dashboard;
