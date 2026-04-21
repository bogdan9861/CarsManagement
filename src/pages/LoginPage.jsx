import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";
import { login } from "../network/endpoints/user";
import { enums } from "../constants";

export default function LoginPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish = (values) => {
    setLoading(true);

    login(values)
      .then((res) => {
        localStorage.setItem(enums.TOKEN, res.data.token);
        navigate("/");
      })
      .catch((e) => {
        console.log(e);

        message.error("Не удалось войти");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1c1c1c] p-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-[1100px] h-[650px] rounded-xl overflow-hidden shadow-2xl flex"
      >
        {/* LEFT SIDE */}

        <div className="w-1/2 bg-gradient-to-br from-gray-900 via-white-700 to-teal-600 text-white p-12 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-semibold mb-4">
              Учёт служебных автомобилей
            </h1>

            <p className="text-gray-200">
              Система управления корпоративным автопарком предприятия.
            </p>
          </div>

          <div>
            <h2 className="text-2xl mb-6 font-medium">Начните работу</h2>

            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">1</div>
                <p className="text-sm">Авторизация в системе</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">2</div>
                <p className="text-sm">Просмотр автопарка</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">3</div>
                <p className="text-sm">Управление данными</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="w-1/2 bg-black text-white flex items-center justify-center">
          <div className="w-[340px]">
            <h2 className="text-2xl font-semibold mb-2">Вход в систему</h2>

            <p className="text-gray-400 mb-6 text-sm">
              Введите данные для входа
            </p>

            <Form layout="vertical" onFinish={onFinish}>
              <Form.Item
                name="email"
                rules={[{ required: true, message: "Введите email" }]}
              >
                <Input
                  size="large"
                  prefix={<UserOutlined />}
                  placeholder="Email"
                />
              </Form.Item>

              <Form.Item
                name="password"
                rules={[{ required: true, message: "Введите пароль" }]}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined />}
                  placeholder="Пароль"
                />
              </Form.Item>

              <Form.Item>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    htmlType="submit"
                    type="primary"
                    block
                    size="large"
                    loading={loading}
                  >
                    Войти
                  </Button>
                </motion.div>
              </Form.Item>
            </Form>

            <p className="text-gray-500 text-sm text-center mb-5">
              Ещё нет аккаунта?{" "}
              <Link className="text-blue-400 cursor-pointer" to={"/register"}>
                зарегистрировать
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
