import {
  Card,
  Button,
  Form,
  Select,
  Space,
  Table,
  Popconfirm,
  Drawer,
  Input,
  Upload,
  message,
} from "antd";
import { EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import {
  articleCategoryService,
  articleListService,
  articleAddService,
  articleUpdateService,
} from "../../api/notes";

const layout = {
  labelCol: { span: 4 },
  wrapperCol: { span: 12 },
};
const tailLayout = {
  wrapperCol: { offset: 4, span: 12 },
};

const NoteManage = () => {
  const [pageNum, setPageNum] = useState(1);
  const [total, setTotal] = useState(0);
  const [pageSize, setPageSize] = useState(3);
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editId, setEditId] = useState(null);

  const [visibleDrawer, setVisibleDrawer] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [searchForm] = Form.useForm();
  const [addForm] = Form.useForm();

  const token = useSelector((state) => state.token.token);

  // 获取分类列表
  const getCategories = async () => {
    // const res = await articleCategoryService();
    // setCategories(res.data);
    try {
      const res = await articleCategoryService();
      // 使用 setTimeout 避开同步渲染冲突
      setTimeout(() => {
        setCategories(res.data || []);
      }, 0);
    } catch (err) {
      console.error("获取分类失败:", err);
    }
  };

  // 获取笔记列表
  const getArticles = async () => {
    const values = searchForm?.getFieldsValue?.() || {};
    const params = {
      pageNum,
      pageSize,
      categoryId: values.categoryId || null,
      state: values.state || null,
    };
    try {
      const res = await articleListService(params);
      setTimeout(() => {
        setNotes(res.data.items || []);
        setTotal(res.data.total || 0);
      }, 0);
    } catch (err) {
      console.error(err);
    }
  };

  const onSearch = () => {
    setPageNum(1);
    getArticles();
  };

  const onReset = () => {
    searchForm.resetFields();
    setPageNum(1);
    getArticles();
  };

  const onPageChange = (page, size) => {
    setPageNum(page);
    setPageSize(size);
  };

  const onEditArticle = (record) => {
    setEditId(record.id);
    setVisibleDrawer(true);
    setTimeout(() => {
      addForm.setFieldsValue({
        title: record.title,
        categoryId: record.categoryId,
        content: record.content,
      });
      setImageUrl(record.coverImg);
    }, 0);
  };

  const onDrawerClose = () => {
    setVisibleDrawer(false);
    setEditId(null);
    addForm.resetFields();
    setImageUrl("");
  };

  // 上传图片处理
  const handleChange = (info) => {
    if (info.file.status === "done") {
      setImageUrl(info.file.response.data);
      message.success("上传成功");
    }
  };
  // 发布/草稿提交处理
  const onFinish = async (values, state) => {
    const params = {
      ...values,
      state,
      coverImg: imageUrl,
    };
    try {
      if (editId) {
        await articleUpdateService({
          ...params,
          id: editId,
        });
        message.success("更新成功！");
      } else {
        await articleAddService(params);
        message.success(`${state}成功！`);
      }
      setVisibleDrawer(false);
      onDrawerClose();
      getArticles();
    } catch (err) {
      console.error(err);
    }
  };

  const columns = [
    {
      title: "笔记标题",
      dataIndex: "title",
      key: "title",
      width: 400,
    },
    {
      title: "分类",
      dataIndex: "categoryId",
      render: (id) =>
        categories.find((c) => c.id === id)?.categoryName || "未知",
    },
    {
      title: "发表时间",
      dataIndex: "createTime",
      key: "createTime",
    },
    {
      title: "状态",
      dataIndex: "state",
      key: "state",
    },
    {
      title: "操作",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            shape="circle"
            icon={<EditOutlined />}
            onClick={() => onEditArticle(record)}
          />
          <Popconfirm
            title="确认删除吗？"
            onConfirm={() => console.log("删除", record.id)}
          >
            <Button danger shape="circle" icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  useEffect(() => {
    getCategories();
    getArticles();
  }, [pageNum, pageSize]);

  return (
    <Card
      title="笔记管理"
      style={{ marginBottom: 20 }}
      extra={
        <Button
          type="primary"
          onClick={() => {
            setEditId(null);
            setVisibleDrawer(true);
          }}
        >
          添加笔记
        </Button>
      }
    >
      <Form {...layout} form={searchForm}>
        <Form.Item name="categoryId" label="笔记分类">
          <Select allowClear placeholder="选择笔记分类">
            {categories.map((c) => (
              <Select.Option key={c.id} value={c.id}>
                {c.categoryName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="state" label="发布状态">
          <Select allowClear placeholder="选择发布状态">
            <Select.Option value="已发布">已发布</Select.Option>
            <Select.Option value="草稿">草稿</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item {...tailLayout}>
          <Space>
            <Button type="primary" onClick={onSearch}>
              搜索
            </Button>
            <Button onClick={onReset}>重置</Button>
          </Space>
        </Form.Item>
      </Form>
      <Table
        columns={columns}
        dataSource={notes}
        rowKey="id"
        pagination={{
          current: pageNum,
          pageSize: pageSize,
          total: total,
          pageSizeOptions: [3, 5, 10],
          showSizeChanger: true,
          onChange: onPageChange,
        }}
      />
      <Drawer
        title={editId ? "编辑笔记" : "添加笔记"}
        width="50%"
        onClose={() => setVisibleDrawer(false)}
        open={visibleDrawer}
        destroyOnClose
        styles={{ body: { paddingBottom: 80 } }}
      >
        <Form
          form={addForm}
          layout="vertical"
          onFinish={(values) => onFinish(values, "已发布")}
        >
          <Form.Item name="title" label="笔记标题" rules={[{ required: true }]}>
            <Input placeholder="请输入标题" />
          </Form.Item>

          <Form.Item
            name="categoryId"
            label="笔记分类"
            rules={[{ required: true }]}
          >
            <Select placeholder="请选择">
              {categories.map((c) => (
                <Select.Option key={c.id} value={c.id}>
                  {c.categoryName}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item label="笔记封面">
            <Upload
              name="file"
              listType="picture-card"
              showUploadList={false}
              action="/api/upload"
              headers={{ Authorization: token }} // 这里放你的 token
              onChange={handleChange}
            >
              {imageUrl ? (
                <img src={imageUrl} alt="cover" style={{ width: "100%" }} />
              ) : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>上传</div>
                </div>
              )}
            </Upload>
          </Form.Item>

          <Form.Item
            name="content"
            label="笔记内容"
            trigger="onChange"
            rules={[{ required: true, message: "内容不能为空" }]}
          >
            <ReactQuill
              theme="snow"
              placeholder="请输入正文..."
              style={{ height: "300px", marginBottom: "50px" }}
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                发布
              </Button>
              <Button
                type="default"
                onClick={() => {
                  const values = addForm.getFieldsValue();
                  onFinish(values, "草稿");
                }}
              >
                存草稿
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Drawer>
    </Card>
  );
};
export default NoteManage;
