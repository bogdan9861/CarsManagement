import React from "react";
import { Form, Input, Button, Switch, Select, Card } from "antd";
import { motion } from "framer-motion";
import SideBar from "../components/SideBar";

const { Option } = Select;

export default function Settings() {
  const onProfileSave = (values) => {
    console.log("Profile:", values);
  };

  const onPasswordSave = (values) => {
    console.log("Password:", values);
  };

  const onSystemSave = (values) => {
    console.log("System settings:", values);
  };

  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />
      <div
        className="p-8 bg-[#0f1117] min-h-screen text-white"
        style={{ width: "100vw"}}
      >
        <h1 className="text-3xl font-semibold mb-8">Настройки</h1>

        <div className="grid grid-cols-2 gap-6">
          {/* PROFILE SETTINGS */}

          <motion.div whileHover={{ scale: 1.01 }}>
            <Card
              title="Профиль пользователя"
              className="bg-[#1a1c23]"
              headStyle={{ color: "white" }}
            >
              <Form layout="vertical" onFinish={onProfileSave}>
                <Form.Item name="name" label="Имя" rules={[{ required: true }]}>
                  <Input placeholder="Введите имя" />
                </Form.Item>

                <Form.Item
                  name="email"
                  label="Email"
                  rules={[{ required: true }]}
                >
                  <Input placeholder="Введите email" />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                  Сохранить
                </Button>
              </Form>
            </Card>
          </motion.div>

          {/* PASSWORD SETTINGS */}

          <motion.div whileHover={{ scale: 1.01 }}>
            <Card
              title="Смена пароля"
              className="bg-[#1a1c23]"
              headStyle={{ color: "white" }}
            >
              <Form layout="vertical" onFinish={onPasswordSave}>
                <Form.Item
                  name="currentPassword"
                  label="Текущий пароль"
                  rules={[{ required: true }]}
                >
                  <Input.Password />
                </Form.Item>

                <Form.Item
                  name="newPassword"
                  label="Новый пароль"
                  rules={[{ required: true }]}
                >
                  <Input.Password />
                </Form.Item>

                <Form.Item
                  name="confirmPassword"
                  label="Подтвердите пароль"
                  rules={[{ required: true }]}
                >
                  <Input.Password />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                  Обновить пароль
                </Button>
              </Form>
            </Card>
          </motion.div>

          {/* SYSTEM SETTINGS */}

          <motion.div whileHover={{ scale: 1.01 }}>
            <Card
              title="Системные настройки"
              className="bg-[#1a1c23]"
              headStyle={{ color: "white" }}
            >
              <Form layout="vertical" onFinish={onSystemSave}>
                <Form.Item name="language" label="Язык системы">
                  <Select defaultValue="ru">
                    <Option value="ru">Русский</Option>
                    <Option value="en">English</Option>
                  </Select>
                </Form.Item>

                <Form.Item
                  name="darkMode"
                  label="Тёмная тема"
                  valuePropName="checked"
                >
                  <Switch defaultChecked />
                </Form.Item>

                <Button type="primary" htmlType="submit">
                  Сохранить настройки
                </Button>
              </Form>
            </Card>
          </motion.div>

          {/* SYSTEM INFO */}

          <motion.div whileHover={{ scale: 1.01 }}>
            <Card
              title="Информация о системе"
              className="bg-[#1a1c23]"
              headStyle={{ color: "white" }}
            >
              <p className="text-gray-400 mb-2">
                Система учёта служебных автомобилей предприятия
              </p>

              <p className="text-gray-400">Версия: 1.0.0</p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
