import { Card, Form, Input, Button, Row, Col, message, Space } from "antd";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { userPasswordUpdateService } from "@/api/user";
import { removeInfo } from "../../store/modules/userSlice";
import { removeToken } from "../../store/modules/tokenSlice";

const UserResetPassword = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const onFinish = async (values) => {
    try {
      await userPasswordUpdateService(values);

      message.success("密码修改成功，请重新登录");
      dispatch(removeToken());
      dispatch(removeInfo());
      navigate("/login");
    } catch (err) {
      console.error("修改密码失败:", err);
      message.error("修改密码失败");
    }
  };

  const validateNewPwd = ({ getFieldValue }) => ({
    validator(_, value) {
      if (value && getFieldValue("old_pwd") === value) {
        return Promise.reject(new Error("新密码不能与原密码相同"));
      }
      return Promise.resolve();
    },
  });

  const validateRePwd = ({ getFieldValue }) => ({
    validator(_, value) {
      if (!value || getFieldValue("new_pwd") === value) {
        return Promise.resolve();
      }
      return Promise.reject(new Error("两次输入的密码不一致"));
    },
  });
  return (
    <Card title="重置密码">
      <Row>
        <Col span={12}>
          <Form
            layout="vertical"
            size="large"
            form={form}
            onFinish={onFinish}
            autoComplete="off"
          >
            <Form.Item
              label="旧密码"
              name="old_pwd"
              rules={[
                { required: true, message: "请输入原密码" },
                {
                  pattern: /^\S{5,16}$/,
                  message: "密码必须是5-16位的非空字符串",
                },
              ]}
            >
              <Input.Password placeholder="请输入原密码" />
            </Form.Item>

            <Form.Item
              label="新密码"
              name="new_pwd"
              dependencies={["old_pwd"]}
              rules={[
                { required: true, message: "请输入新密码" },
                {
                  pattern: /^\S{5,16}$/,
                  message: "密码必须是5-16位的非空字符串",
                },
                validateNewPwd,
              ]}
            >
              <Input.Password placeholder="请输入新密码" />
            </Form.Item>

            <Form.Item
              label="确认新密码"
              name="re_pwd"
              dependencies={["new_pwd"]}
              rules={[
                { required: true, message: "请再次输入新密码" },
                validateRePwd,
              ]}
            >
              <Input.Password placeholder="请再次输入新密码" />
            </Form.Item>

            <Form.Item>
              <Space size="middle">
                <Button type="primary" htmlType="submit">
                  提交修改
                </Button>
                <Button onClick={() => form.resetFields()}>重置</Button>
              </Space>
            </Form.Item>
          </Form>
        </Col>
      </Row>
    </Card>
  );
};
export default UserResetPassword;
