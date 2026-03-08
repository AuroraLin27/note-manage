import React, { useState, useEffect, useCallback } from "react";
import {
  Card,
  Button,
  Table,
  Space,
  Modal,
  Form,
  Input,
  message,
  Popconfirm,
} from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import {
  articleCategoryService,
  articleCategoryUpdateService,
  articleCategoryDeleteService,
  articleCategoryAddService,
} from "../../api/notes";

const NoteCategory = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("添加分类");
  const [categoryList, setCategoryList] = useState([]);
  const [form] = Form.useForm();

  const getCategories = useCallback(async () => {
    try {
      const res = await articleCategoryService();
      setTimeout(() => {
        setCategoryList(res.data);
      }, 0);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  const onDelete = async (id) => {
    try {
      await articleCategoryDeleteService(id);
      message.success("删除成功");
      getCategories();
    } catch (err) {
      console.error(err);
    }
  };

  const onFinish = async () => {
    try {
      const values = await form.validateFields();
      if (modalTitle === "添加分类") {
        await articleCategoryAddService(values);
        message.success("添加成功");
      } else {
        await articleCategoryUpdateService({
          ...values,
          id: form.getFieldValue("id"),
        });
        message.success("修改成功");
      }
      setIsModalOpen(false);
      form.resetFields();
      getCategories();
    } catch (err) {
      message.error("校验或请求失败", err);
    }
  };
  const showEditModal = (record) => {
    setModalTitle("编辑分类");
    setIsModalOpen(true);
    setTimeout(() => {
      form.setFieldsValue(record);
    }, 0);
  };
  const columns = [
    {
      title: "序号",
      render: (text, record, index) => index + 1,
      width: 100,
    },
    {
      title: "分类名称",
      dataIndex: "categoryName",
      key: "categoryName",
    },
    {
      title: "分类别名",
      dataIndex: "categoryAlias",
      key: "categoryAlias",
    },
    {
      title: "操作",
      key: "action",
      width: 150,
      render: (_, record) => (
        <Space size="middle">
          <Button
            type="primary"
            ghost
            shape="circle"
            icon={<EditOutlined />}
            onClick={() => {
              showEditModal(record);
            }}
          />
          <Popconfirm
            title="确认删除该分类吗？"
            onConfirm={() => onDelete(record.id)}
            okText="确定"
            cancelText="取消"
          >
            <Button danger ghost shape="circle" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="笔记分类"
      extra={
        <Button
          type="primary"
          onClick={() => {
            setModalTitle("添加分类");
            setIsModalOpen(true);
            form.resetFields();
          }}
        >
          添加分类
        </Button>
      }
    >
      <Table
        dataSource={categoryList}
        columns={columns}
        rowKey="id"
        pagination={false}
      />
      <Modal
        title={modalTitle}
        open={isModalOpen}
        onOk={onFinish}
        onCancel={() => setIsModalOpen(false)}
        okText="确认"
        cancleText="取消"
        destroyOnHidden
      >
        <Form
          form={form}
          labelCol={{ span: 6 }}
          wrapperCol={{ span: 18 }}
          style={{ marginTop: 20 }}
          autoComplete="off"
        >
          <Form.Item name="id" hidden>
            <Input />
          </Form.Item>
          <Form.Item
            label="分类名称"
            name="categoryName"
            rules={[{ required: true, message: "请输入分类名称" }]}
          >
            <Input minLength={1} maxLength={10} placeholder="请输入分类名称" />
          </Form.Item>
          <Form.Item
            label="分类别名"
            name="categoryAlias"
            rules={[{ required: true, message: "请输入分类别名" }]}
          >
            <Input minLength={1} maxLength={15} placeholder="请输入分类别名" />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
};
export default NoteCategory;
