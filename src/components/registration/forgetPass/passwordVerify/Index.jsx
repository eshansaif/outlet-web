
import { useNavigate } from 'react-router-dom';
import React from 'react'
import "./index.css"
import { Button, Form, Input, Checkbox } from 'antd';
import { Link } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_ROOT_URL;
function SetPasswordForget(props) {
    const navigate = useNavigate();
    const onFinish = (values) => {
        console.log('Success:', values);

        navigate("/login")
    };
    return (
        <section style={{ background: "#000" }} >
            <div className='SetPasswordForget-container'>
                <div className="SetPasswordForget-left">
                    <img src={`${BASE_URL}/assets/registration/svg/forgetpassveripasss.svg`} alt='loginimage' />
                </div>
                <div className="SetPasswordForget-right">
                    <div className="SetPasswordForget-right-card">
                        <div className="SetPasswordForget-log-img">
                            <img src={`${BASE_URL}/assets/registration/webp/logo1.webp`} alt="logo" />
                            {/* <h1>Log In</h1> */}
                            <p>Set New Your Password</p>

                            {/* <p>your expense for you.</p> */}
                        </div>
                        <div className="SetPasswordForget-form-main">
                            <Form
                                name="normal_login"
                                className="login-form"
                                initialValues={{
                                    remember: true,
                                }}
                                onFinish={onFinish}
                            >

                                <Form.Item
                                    name="password"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your Password!',
                                        },
                                    ]}
                                >
                                    <Input.Password
                                        style={{

                                            backgroundColor: "#FFFFFF",
                                            border: "1px solid #F1F1FA",
                                            borderRadius: "16px",
                                            fontSize: "16px",
                                            paddingTop: "17px",
                                            paddingBottom: "17px"
                                        }}

                                        name="password"
                                        type="password"
                                        placeholder="New Password"

                                    />
                                </Form.Item>
                                <Form.Item
                                    name="confirmpassword"
                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your Password!',
                                        },
                                    ]}
                                >
                                    <Input.Password
                                        style={{

                                            backgroundColor: "#FFFFFF",
                                            border: "1px solid #F1F1FA",
                                            borderRadius: "16px",
                                            fontSize: "16px",
                                            paddingTop: "17px",
                                            paddingBottom: "17px"
                                        }}

                                        name="confirmpassword"
                                        type="password"
                                        placeholder="Confirm New password"

                                    />
                                </Form.Item>
                                <Form.Item >
                                    <Button htmlType="submit" className="SetPasswordForget-form-button" >
                                        Continue
                                    </Button>
                                </Form.Item>

                            </Form>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    )
}

export default SetPasswordForget