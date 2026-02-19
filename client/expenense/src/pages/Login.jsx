import React, { useEffect, useState } from "react";
import { Form, Input, message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import Spinner from "../components/Spinner";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setloading] = useState(false);

  const submithandler = async (values) => {
    try {
      setloading(true);
      const { data } = await axios.post(
        "http://localhost:8080/api/v1/user/login",
        values
      );
      console.log(data);
      setloading(false);
      message.success("Login Succesfull");
      localStorage.setItem(
        "user",
        JSON.stringify({ ...data.user, password: undefined })
      );
      navigate("/");
    } catch (error) {
      setloading(false);
      console.log(error);
      message.error("Invalid username and password");
    }
  };

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <>
      <div className="register-page">
        {loading && <Spinner />}
        <Form layout="vertical" onFinish={submithandler}>
          <h1>Login Foam</h1>

          <Form.Item label="Email" name="email">
            <Input type="email" />
          </Form.Item>
          <Form.Item label="Password" name="password">
            <Input type="password" />
          </Form.Item>
          <div className="d-flex justify-content-center">
            <Link to="/register">Not A User ? check Here To Login</Link>
            <button className="btn btn-primary">Login</button>
          </div>
        </Form>
      </div>
    </>
  );
};

export default Login;
