import { useEffect } from "react";
import {  Form, Card, Typography, notification, Input, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import Header from "../Header";
import { useLogin } from "../../Services/loginService";
import "../../Css/Auth.css";
// import { ProForm, ProFormText } from "@ant-design/pro-components";
const { Title, Text } = Typography;

const Login = () => {
  const navigate = useNavigate();
  const Id = localStorage.getItem("Id");
  const jwtToken = localStorage.getItem("jwtToken");
  const [form] = Form.useForm();
  const loginMutate = useLogin();
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    if (Id && jwtToken) {
      navigate("/chat/");
    }
  }, []);

  const onFinish = (values: any) => {
    loginMutate
      .mutateAsync(values)
      .then((res: any) => {
        if (res?.status) {
          api.success({ message: res?.message });
          setTimeout(() => navigate("/chat/"), 1000);
        } else {
          api.error({ message: res?.message || "Login failed." });
        }
      })
      .catch((error: any) => {
        api.error({
          message: error?.response?.data?.message || "Something went wrong",
        });
      })
      .finally(() => {
        form.resetFields();
      });
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
      {contextHolder}
      <Header />
      <main className="auth-content">
        <Card
          className="auth-card"
          style={{
            borderRadius: 12,
            backgroundColor: "#E8F0F8",
          }}
        >
          <div className="auth-layout">
            {/* Left Section - Form */}
            <div className="auth-form">
              <Title level={3} style={{ color: "#45629bff", marginBottom: 0 }}>
                {/* <img  src="https://cdn-icons-png.flaticon.com/128/295/295128.png" className="px-8" width={40}/> */}
                Welcome Back To Your Dashboard
              </Title>
              <Text type="secondary" className="mt-8">
                Login to your HiveChat account
              </Text>

              <Form
                form={form}
                layout="vertical"
                style={{ marginTop: 30 }}
                autoComplete="off"
                // onFinishFailed={onFinishFailed}
                onFinish={onFinish}
                disabled={loginMutate.isPending}
              >
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Please input your email!" },
                  ]}
                >
                  <Input
                    size="large"
                    prefix={<MailOutlined />}
                    placeholder="Enter your email"
                  />
                </Form.Item>

                <Form.Item
                  label="Password"
                  name="password"
                  rules={[
                    { required: true, message: "Please input your password!" },
                  ]}
                >
                  <Input.Password
                    size="large"
                    prefix={<LockOutlined />}
                    placeholder="Enter your password"
                  />
                </Form.Item>

                <Form.Item>
                  <Button
                    // type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    className="btn btn-dark mx-4"
                    loading={loginMutate.isPending}
                    // style={{
                    //   backgroundColor: "#2D1A5B",
                    //   borderColor: "#2D1A5B",
                    // }}
                  >
                   {loginMutate.isPending ? "Logging in..." : "Login"}
                  </Button>
                </Form.Item>

                <Text type="secondary">
                  New to HiveChat?{" "}
                  <span
                    onClick={() => navigate("/register")}
                    style={{
                      textDecoration: "underline",
                      color: "#45629bff",
                      cursor: "pointer",
                    }}
                  >
                    Create an account
                  </span>
                </Text>
              </Form>
              {/* <ProForm
              style={{ marginTop: 20 }}
              form={form}
                submitter={{
                  resetButtonProps: false,
                  searchConfig: {
                    submitText: "Login",
                  },
                  submitButtonProps: {
                    size: "large",
                    className: "btn btn-dark mx-4",
                    block: true,
                  },
                }}
                onFinish={onFinish}
              >
                <ProFormText
                  label="Email"
                  name="email"
                  placeholder={"Enter your email"}
                  fieldProps={{
                    size: "large",
                    prefix: <MailOutlined />,
                  }}
                  rules={[
                    { required: true, message: "Please input your email!" },
                  ]}
                />

                <ProFormText.Password
                  name="password"
                  label="Password"
                  placeholder="Enter password"
                  fieldProps={{
                    size: "large",
                    prefix: <LockOutlined />,
                  }}
                  rules={[
                    { required: true, message: "Please enter your password" },
                  ]}
                />
                
              </ProForm> */}
            </div>

            {/* Right Section - Image */}
            <div className="auth-image-panel">
              <img
                src="/Signup-amico.png"
                alt="Login Illustration"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Login;
