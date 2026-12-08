import React from "react";
import { Button, Card, Form, Input, notification, Typography } from "antd";
import { useNavigate } from "react-router-dom";
import { LockOutlined, MailOutlined, UserOutlined } from "@ant-design/icons";
import Header from "../Header";
import "../../Css/Register.css"; // ✅ Add your stylesheet
import { useRegister } from "../../Services/RegisterService";

const { Title, Text } = Typography;

const formItemLayout = {
  labelCol: { xs: { span: 24 }, sm: { span: 8 } },
  wrapperCol: { xs: { span: 24 }, sm: { span: 16 } },
};

const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const registerMutate = useRegister();
  const [api, contextHolder] = notification.useNotification();

  const onFinish = async (values: any) => {
    // const hashedPassword = bcrypt.hashSync(
    //   values.password,
    //   "$2b$13$jtClg6Qdy2xn7Oer8FH3m."
    // );

    try {
      await registerMutate
        .mutateAsync(values)
        .then((res: any) => {
          if (res?.status) {
            api.success({ message: res?.message });
            setTimeout(() => navigate("/login"), 2000);
          } else {
            api.error({ message: res?.message });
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
    } catch (error: any) {
      if (error.response?.status === 409) {
        alert(error.response.data.message || "User already exists.");
      } else {
        console.error("Error:", error);
        alert("Something went wrong during sign up.");
      }
      // form.resetFields();
    }
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
      {contextHolder}
      <Header />
      <div   className="d-flex"
        style={{ justifyContent: "center", marginTop: 30 }}>
        <Card
          className="register-card"
          // title={
          //   <div className="register-title">
          //     <LoginOutlined className="register-icon" />
          //     <p className="register-signin-text">Sign In</p>
          //   </div>
          // }
        >
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            {/* Left Section - Form */}
            <div style={{ flex: 1 }}>
              <Title
                level={3}
                style={{ color: "#45629bff", marginBottom: 0 }}
                // className="d-center"
              >
                {/* <img
                  src="https://cdn-icons-png.flaticon.com/128/295/295128.png"
                  alt="Welcome Icon"
                  style={{ marginRight: 8 }}
                  width={40}
                /> */}
                Welcome to Your Smart Dashboard
              </Title>
              <Text type="secondary" style={{ display: "block", marginTop: 8 }}>
                Join a community that grows with you
              </Text>

              <Form
                // {...formItemLayout}
                name="register"
                // scrollToFirstError
                form={form}
                layout="vertical"
                style={{ marginTop: 30 }}
                autoComplete="off"
                onFinish={onFinish}
                disabled={registerMutate.isPending}
                // onFinishFailed={onFinishFailed}
              >
                    <Form.Item
                  name="name"
                  label="Name"
                  rules={[
                    {
                      required: true,
                      message: "Please input your name!",
                      whitespace: true,
                    },
                  ]}
                >
                  <Input
                    size="large"
                    prefix={<UserOutlined />}
                    placeholder="Enter your name"
                    className="gray"
                  />
                </Form.Item>
                <Form.Item
                  name="email"
                  label="E-mail"
                  rules={[
                    { type: "email", message: "Invalid email!" },
                    { required: true, message: "Please input your email!" },
                  ]}
                >
                  <Input
                    size="large"
                    prefix={<MailOutlined />}
                    placeholder="Enter your email"
                    className="gray"
                  />
                </Form.Item>

                <Form.Item
                  name="password"
                  label="Password"
                  rules={[
                    { required: true, message: "Please input your password!" },
                  ]}
                  hasFeedback
                >
                  <Input.Password
                    size="large"
                    prefix={<LockOutlined />}
                    placeholder="Enter your password"
                    className="gray"
                  />
                </Form.Item>

                {/* <Form.Item
                  name="confirm"
                  label="Confirm Password"
                  dependencies={["password"]}
                  hasFeedback
                  rules={[
                    {
                      required: true,
                      message: "Please confirm your password!",
                    },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue("password") === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error(
                            "The new password that you entered do not match!"
                          )
                        );
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    size="large"
                    prefix={<LockOutlined />}
                    placeholder="Confirm your password"
                    className="gray"
                  />
                </Form.Item> */}

            

                <Form.Item>
                  <Button
                    // type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={registerMutate.isPending}
                    className="btn btn-dark mx-4"
                    // style={{
                    //   backgroundColor: "#2D1A5B",
                    //   borderColor: "#2D1A5B",
                    // }}
                  >
                    {registerMutate.isPending ? "Registering..." : "Register"}
                  </Button>
                </Form.Item>
                <Text type="secondary">
                  Already have an account?
                  <span
                    onClick={() => navigate("/login")}
                    style={{
                      textDecoration: "underline",
                      color: "#45629bff",
                      cursor: "pointer",
                    }}
                  >
                    <span className="register-footer-link">Login</span>
                  </span>
                </Text>
              </Form>
            </div>

            {/* Right Section - Image */}
            <div
              style={{
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 20,
                borderTopRightRadius: 12,
                borderBottomRightRadius: 12,
              }}
            >
              <img
                src="/Signup-amico.png"
                alt="Login Illustration"
                style={{ width: "100%" }}
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Register;
