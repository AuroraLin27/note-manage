import { Card, Form, Input, Button, Row, Col, message } from "antd";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { userInfoSerivce, userInfoUpdateService } from "../../api/user";
import { setInfo } from "../../store/modules/userSlice";

const UserInfo = () => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();

  const getUserInfo = async () => {
    try {
      const res = await userInfoSerivce();
      form.setFieldsValue(res.data);
      dispatch(setInfo(res.data));
    } catch (err) {
      console.error("获取用户信息失败", err);
      message.error("获取用户信息失败");
    }
  };

  useEffect(() => {
    getUserInfo();
  }, []);

  const onFinish = async (values) => {
    try {
      await userInfoUpdateService(values);
      message.success("修改成功！");
      const res = await userInfoSerivce();
      dispatch(setInfo(res.data));
    } catch (err) {
      console.error(err);
      message.error(err);
    }
  };

  return (
    <Card title="基本资料">
      <Row>
        <Col span={12}>
          <Form layout="vertical" size="large" form={form} onFinish={onFinish}>
            <Form.Item name="id" hidden>
              <Input />
            </Form.Item>
            <Form.Item label="用户名" name="username">
              <Input disabled />
            </Form.Item>

            <Form.Item
              label="昵称"
              name="nickname"
              rules={[{ required: true, message: "请输入用户昵称" }]}
            >
              <Input placeholder="请输入昵称" />
            </Form.Item>

            <Form.Item
              label="用户邮箱"
              name="email"
              rules={[
                { required: true, message: "请输入用户邮箱" },
                { type: "email", message: "请输入正确的邮箱格式" },
              ]}
            >
              <Input placeholder="请输入邮箱" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                提交修改
              </Button>
            </Form.Item>
          </Form>
        </Col>
      </Row>
    </Card>
  );
};
export default UserInfo;
