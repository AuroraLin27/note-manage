import React, { useState } from "react";
import {
  Row,
  Col,
  Form,
  Input,
  Button,
  Checkbox,
  Typography,
  Card,
  message,
} from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setToken } from "../../store/modules/tokenSlice";
import { userRegisterService, userLoginService } from "../../api/user";

const { Title, Link } = Typography;

const Login = () => {
  const [isRegister, setIsRegister] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    if (isRegister) {
      if (values.password !== values.rePassword) {
        return message.error("两次输入密码不一致");
      }
      try {
        await userRegisterService(values);
        message.success("注册成功，请登录");
        setIsRegister(false);
        form.resetFields();
      } catch (err) {
        console.log(err);
      }
    } else {
      try {
        const res = await userLoginService(values);
        message.success("登录成功");

        dispatch(setToken(res.data));
        navigate("/");
      } catch (err) {
        console.log(err);
      }
    }
  };
  return (
    <Row
      justify="center"
      align="middle"
      style={{
        height: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      <Col xs={22} sm={16} md={12} lg={8} xl={6}>
        <Card
          bordered={false}
          style={{
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            borderRadius: "8px",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <Title level={2}>{isRegister ? "注册" : "登录"}</Title>
          </div>
          <Form
            form={form}
            size="large"
            layout="vertical"
            autoComplete="off"
            onFinish={onFinish}
          >
            <Form.Item
              name="username"
              rules={[
                { required: true, message: "请输入用户名" },
                {
                  pattern: /^[a-zA-Z0-9_-]{5,16}$/,
                  message: "用户名必须是5-16位的字母、数字或下划线的组合",
                },
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[
                { required: true, message: "请输入密码" },
                {
                  pattern: /^[a-zA-Z0-9_-]{5,16}$/,
                  message: "密码必须是5-16位的字母、数字或下划线的组合",
                },
              ]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="请输入密码"
              />
            </Form.Item>

            {isRegister ? (
              <>
                <Form.Item
                  name="rePassword"
                  rules={[{ required: true, message: "请再次输入密码" }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="请再次输入密码"
                  />
                </Form.Item>
                <Form.Item>
                  <Button type="primary" block htmlType="submit">
                    注册
                  </Button>
                </Form.Item>
                <Form.Item style={{ textAlign: "center", marginBottom: 0 }}>
                  <Link
                    onClick={() => {
                      setIsRegister(false);
                      form.resetFields();
                    }}
                  >
                    ← 返回登录
                  </Link>
                </Form.Item>
              </>
            ) : (
              <>
                {/* 已移除“记住我”和“忘记密码”区域 */}
                <Form.Item>
                  <Button type="primary" block htmlType="submit">
                    登录
                  </Button>
                </Form.Item>
                <Form.Item style={{ textAlign: "center", marginBottom: 0 }}>
                  <span>还没有账号？ </span>
                  <Link
                    onClick={() => {
                      setIsRegister(true);
                      form.resetFields();
                    }}
                  >
                    立即注册
                  </Link>
                </Form.Item>
              </>
            )}
          </Form>
        </Card>
      </Col>
    </Row>
  );
};

export default Login;
