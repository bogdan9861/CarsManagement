import React, { useState } from "react";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router";
import { register } from "../network/endpoints/user";
import { enums } from "../constants";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = (values) => {
    setLoading(true);

    register(values)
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

        <div className="w-1/2 bg-gradient-to-br from-green-900 via-green-700 to-teal-600 text-white p-12 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-semibold mb-4">
              Учёт служебных автомобилей
            </h1>

            <p className="text-gray-200">
              Зарегистрируйтесь для работы с системой управления корпоративным
              автопарком.
            </p>
          </div>

          <div>
            <h2 className="text-2xl mb-6 font-medium">Возможности системы</h2>

            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">🚗</div>
                <p className="text-sm">Управление автопарком</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">📊</div>
                <p className="text-sm">Отчёты и статистика</p>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-4 rounded-lg w-40">
                <div className="text-lg font-semibold mb-1">📍</div>
                <p className="text-sm">Учёт поездок</p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="w-1/2 bg-black text-white flex items-center justify-center">
          <div className="w-[360px]">
            <h2 className="text-2xl font-semibold mb-2">Регистрация</h2>

            <p className="text-gray-400 mb-6 text-sm">
              Создайте аккаунт для работы в системе
            </p>

            <Form layout="vertical" onFinish={onFinish}>
              <div className="flex gap-4">
                <Form.Item
                  name="firstName"
                  className="w-1/2"
                  rules={[{ required: true, message: "Введите имя" }]}
                >
                  <Input
                    size="large"
                    prefix={<UserOutlined />}
                    placeholder="Имя"
                  />
                </Form.Item>

                <Form.Item
                  name="lastName"
                  className="w-1/2"
                  rules={[{ required: true, message: "Введите фамилию" }]}
                >
                  <Input
                    size="large"
                    prefix={<UserOutlined />}
                    placeholder="Фамилия"
                  />
                </Form.Item>
              </div>

              <Form.Item
                name="email"
                rules={[{ required: true, message: "Введите email" }]}
              >
                <Input
                  size="large"
                  prefix={<MailOutlined />}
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

              <Form.Item
                name="confirmPassword"
                dependencies={["password"]}
                rules={[
                  { required: true, message: "Подтвердите пароль" },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue("password") === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error("Пароли не совпадают"));
                    },
                  }),
                ]}
              >
                <Input.Password
                  size="large"
                  prefix={<LockOutlined />}
                  placeholder="Подтвердите пароль"
                />
              </Form.Item>

              <Form.Item>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={loading}
                  >
                    Зарегистрироваться
                  </Button>
                </motion.div>
              </Form.Item>
            </Form>

            <p className="text-gray-500 text-sm text-center">
              Уже есть аккаунт?{" "}
              <Link className="text-blue-400 cursor-pointer" to={"/login"}>
                Войти
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
