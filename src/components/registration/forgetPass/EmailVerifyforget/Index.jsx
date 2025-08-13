
import { useNavigate } from 'react-router-dom';
import React from 'react'
import "./index.css"
import { Button, Form, Input, Checkbox } from 'antd';
import { Link } from "react-router-dom";
const BASE_URL = process.env.REACT_APP_ROOT_URL;
function EmailVerifyForget(props) {
    const onFinish = (values) => {
        console.log('Success:', values);

        props.continueSubmit()
    };
    return (
        <section style={{ background: "#000" }} >
            <div className='emailverifyforget-container'>
                <div className="emailverifyforget-left">
                    <img src={`${BASE_URL}/assets/registration/svg/forgetpassleft.svg`} alt='loginimage' />
                </div>
                <div className="emailverifyforget-right">
                    <div className="emailverifyforget-right-card">
                        <div className="emailverifyforget-log-img">
                            <img src={`${BASE_URL}/assets/registration/webp/logo1.webp`} alt="logo" />
                            {/* <h1>Log In</h1> */}
                            <p>Forgot Password?</p>
                                <p>Don’t worry.</p>
                                <p>Enter your email and we’ll send </p>
                                <p>you a link to reset your password.</p>
                            {/* <p>your expense for you.</p> */}
                        </div>
                        <div className="emailverifyforget-form-main">
                            <Form
                                name="normal_emailverifyforget"
                                className="emailverifyforget-form"
                                initialValues={{
                                    remember: true,
                                }}
                                onFinish={onFinish}
                            >
                                <Form.Item
                                    name="email"

                                    rules={[
                                        {
                                            required: true,
                                            message: 'Please input your Email!',
                                        },
                                    ]}
                                >
                                    <Input placeholder="Email" type='email' name="email" />
                                </Form.Item>

                                <Form.Item >
                                    <Button htmlType="submit" className="emailverifyforget-form-button" >
                                        Next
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

export default EmailVerifyForget