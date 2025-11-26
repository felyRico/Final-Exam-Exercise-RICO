import React, { useState, useEffect, useContext } from "react";
import { Table, Input, Select, Button, Layout, Typography, Space, Menu } from "antd";
import { AppContext } from "../../context/AppContext";
import axios from "axios";
import Link from "next/link";
import { HomeOutlined, DashboardOutlined, UserOutlined } from '@ant-design/icons';

const { Header, Content, Sider } = Layout;
const { Title } = Typography;
const { Option } = Select;

const StudentsPage = ({ studentsData, categoriesData }) => {
  const { selectedMajor, setSelectedMajor, toggleTheme } = useContext(AppContext);
  const [filteredStudents, setFilteredStudents] = useState(studentsData);
  const [searchText, setSearchText] = useState("");
  const [majorFilter, setMajorFilter] = useState(selectedMajor || "");
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  });

  useEffect(() => {
    setMajorFilter(selectedMajor || "");
  }, [selectedMajor]);

  useEffect(() => {
    let data = studentsData;

    if (searchText) {
      data = data.filter((student) =>
        `${student.firstName} ${student.lastName}`
          .toLowerCase()
          .includes(searchText.toLowerCase())
      );
    }

    if (majorFilter) {
      data = data.filter((student) => {
        const studentDept = student.company?.department?.toLowerCase().trim();
        const filterVal = majorFilter.toLowerCase().trim();
        return studentDept === filterVal;
      });
    }

    setFilteredStudents(data);
    setSelectedMajor(majorFilter);
    setPagination((prev) => ({ ...prev, current: 1 }));
  }, [searchText, majorFilter, studentsData, setSelectedMajor]);

  const columns = [
    {
      title: "Name",
      dataIndex: "firstName",
      key: "name",
      render: (_, record) => `${record.firstName} ${record.lastName}`,
      sorter: (a, b) =>
        (a.firstName + a.lastName).localeCompare(b.firstName + b.lastName),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "University",
      dataIndex: "university",
      key: "university",
    },
    {
      title: "Major",
      dataIndex: ["company", "department"],
      key: "major",
      filters: categoriesData.map((c) => ({ text: c, value: c })),
      onFilter: (value, record) => {
        const studentDept = record.company?.department?.toLowerCase().trim();
        const filterVal = value.toLowerCase().trim();
        return studentDept === filterVal;
      },
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Link href={`/students/${record.id}`} passHref legacyBehavior>
          <Button type="primary">View Details</Button>
        </Link>
      ),
    },
  ];

  const handleTableChange = (pagination, filters) => {
    setPagination(pagination);
    if (filters.major) {
      setMajorFilter(filters.major[0] || "");
    } else {
      setMajorFilter("");
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={200} style={{ background: '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['students']}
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
        <Header style={{ background: "inherit", padding: "24px" }}>
          <Title level={2} style={{ margin: 0 }}>
            Students List
          </Title>
        </Header>
        <Content style={{ padding: "0 24px 24px 24px" }}>
        <Space style={{ marginBottom: 16 }}>
          <Input.Search
            placeholder="Search by name"
            onChange={(e) => setSearchText(e.target.value)}
            value={searchText}
            allowClear
            style={{ width: 200 }}
          />
          <Select
            placeholder="Filter by Major"
            style={{ width: 200 }}
            value={majorFilter || undefined}
            onChange={(value) => setMajorFilter(value)}
            allowClear
          >
            {categoriesData.map((category) => (
              <Option key={category} value={category}>
                {category}
              </Option>
            ))}
          </Select>
          <Button
            onClick={() => {
              setSearchText("");
              setMajorFilter("");
            }}
          >
            Reset Filters
          </Button>
          <Button size="small" onClick={toggleTheme}>
            Toggle Theme
          </Button>
        </Space>
        <Table
          columns={columns}
          dataSource={filteredStudents}
          rowKey="id"
          pagination={pagination}
          onChange={handleTableChange}
        />
        </Content>
      </Layout>
    </Layout>
  );
};


export async function getServerSideProps() {
  try {
    const studentsRes = await axios.get("https://dummyjson.com/users");
    const studentsData = studentsRes.data.users || [];

    // Extract unique department names from studentsData
    const departmentsSet = new Set();
    studentsData.forEach((student) => {
      if (student.company && student.company.department) {
        departmentsSet.add(student.company.department);
      }
    });

    const categoriesData = Array.from(departmentsSet);

    return {
      props: {
        studentsData,
        categoriesData,
      },
    };
  } catch (error) {
    console.error("Failed to fetch data", error);
    return {
      props: {
        studentsData: [],
        categoriesData: [],
      },
    };
  }
}

export default StudentsPage;
