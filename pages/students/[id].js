import React, { useState, useContext } from "react";
import { useRouter } from "next/router";
import axios from "axios";
import {
  Layout,
  Typography,
  Button,
  Skeleton,
  Modal,
  Form,
  Input,
  message,
  Space,
  Descriptions,
  Avatar,
  Popconfirm,
} from "antd";
import { AppContext } from "../../context/AppContext";

const { Content, Header } = Layout;
const { Title } = Typography;

const StudentDetail = ({ student }) => {
  const router = useRouter();
  const { theme } = useContext(AppContext);

  const [editModalVisible, setEditModalVisible] = useState(false);
  const [loading, setLoading] = useState(router.isFallback);
  const [studentData, setStudentData] = useState(student);

  const [form] = Form.useForm();

  React.useEffect(() => {
    if (!router.isFallback) {
      setLoading(false);
    }
  }, [router.isFallback]);

  const showEditModal = () => {
    form.setFieldsValue({
      firstName: studentData.firstName,
      lastName: studentData.lastName,
      email: studentData.email,
      phone: studentData.phone,
      age: studentData.age,
      address: studentData?.address?.address,
      university: studentData.university,
      company: studentData?.company?.name,
    });
    setEditModalVisible(true);
  };

  const handleEditCancel = () => {
    setEditModalVisible(false);
  };

  const handleEditSubmit = (values) => {
    // Simulate local update
    setStudentData((prev) => ({
      ...prev,
      ...values,
      address: { ...prev.address, address: values.address },
      company: { ...prev.company, name: values.company },
    }));
    setEditModalVisible(false);
    message.success("Student updated successfully (locally)");
  };

  const handleDelete = () => {
    message.success("Student deleted locally (simulation)");
    router.push("/students");
  };

  if (router.isFallback || loading) {
    return (
      <Layout style={{ minHeight: "100vh", padding: 24 }}>
        <Skeleton active paragraph={{ rows: 6 }} />
      </Layout>
    );
  }

  return (
    <Layout style={{ minHeight: "100vh", padding: 24 }}>
      <Header style={{ background: "inherit", marginBottom: 24 }}>
        <Space>
          <Button onClick={() => router.back()}>Back</Button>
          <Button type="primary" onClick={showEditModal}>
            Edit Student
          </Button>
          <Popconfirm
            title="Are you sure to delete this student?"
            onConfirm={handleDelete}
            okText="Yes"
            cancelText="No"
          >
            <Button danger>Delete Student</Button>
          </Popconfirm>
        </Space>
      </Header>
      <Content>
        <Avatar
          size={128}
          src={studentData.image}
          alt={`${studentData.firstName} ${studentData.lastName}`}
          style={{ marginBottom: 24 }}
        />
        <Descriptions
          title={`${studentData.firstName} ${studentData.lastName}`}
          bordered
          column={1}
          size="middle"
        >
          <Descriptions.Item label="Email">{studentData.email}</Descriptions.Item>
          <Descriptions.Item label="Phone">{studentData.phone}</Descriptions.Item>
          <Descriptions.Item label="Age">{studentData.age}</Descriptions.Item>
          <Descriptions.Item label="Address">
            {studentData?.address?.address || "-"}
          </Descriptions.Item>
          <Descriptions.Item label="Company">
            {studentData?.company?.name || "-"}
          </Descriptions.Item>
          <Descriptions.Item label="University">{studentData.university}</Descriptions.Item>
        </Descriptions>
      </Content>

      <Modal
        title="Edit Student"
        visible={editModalVisible}
        onCancel={handleEditCancel}
        onOk={() => form.submit()}
        okText="Save"
      >
        <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
          <Form.Item
            label="First Name"
            name="firstName"
            rules={[{ required: true, message: "Please input first name" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Phone" name="phone" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Age" name="age" rules={[{ required: true }]}>
            <Input type="number" />
          </Form.Item>
          <Form.Item label="Address" name="address">
            <Input />
          </Form.Item>
          <Form.Item label="University" name="university">
            <Input />
          </Form.Item>
          <Form.Item label="Company" name="company">
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </Layout>
  );
};

export async function getStaticPaths() {
  try {
    const res = await axios.get("https://dummyjson.com/users");
    const users = res.data.users || [];
    const paths = users.map((user) => ({
      params: { id: user.id.toString() },
    }));
    return { paths, fallback: true };
  } catch (error) {
    console.error(error);
    return { paths: [], fallback: true };
  }
}

export async function getStaticProps({ params }) {
  try {
    const res = await axios.get(`https://dummyjson.com/users/${params.id}`);
    return {
      props: {
        student: res.data,
      },
      revalidate: 10,
    };
  } catch (error) {
    console.error(error);
    return { notFound: true };
  }
}

export default StudentDetail;
