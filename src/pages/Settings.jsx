import React, { useActionState, useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Switch,
  Select,
  Card,
  Spin,
  message,
  Skeleton,
  Typography,
} from "antd";
import { easeIn, motion } from "framer-motion";
import SideBar from "../components/SideBar";
import { useAuth } from "../contexts/AuthContext";
import { changePassword, current, editUser } from "../network/endpoints/user";
import { LogoutOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import { enums } from "../constants";

const { Option } = Select;

export default function Settings() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadings, setLoadings] = useState({
    profile: false,
    password: false,
  });
  const [passwordForm] = Form.useForm();
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem(enums.TOKEN);

    if (!token) {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    setLoading(true);

    current()
      .then((res) => {
        setUser(res.data);
      })
      .catch((e) => {
        message.error("При получении пользователя произошла ошибка");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const onProfileSave = (values) => {
    setLoadings({ ...loadings, profile: true });

    editUser(values)
      .then((res) => {
        message.success("Данные профиля успешно обнолены");
      })
      .catch((e) => {
        message.error("Не удалось изменить данные пользователя");
      })
      .finally(() => {
        setLoadings({ ...loadings, profile: false });
      });
  };

  const onPasswordSave = (values) => {
    if (values.newPassword !== values.confirmPassword) {
      return message.error("Пароли не совпадают");
    }
    setLoadings({ ...loadings, password: true });

    changePassword(values)
      .then((res) => {
        message.success("Пароль обновлён");
        passwordForm.resetFields();
      })
      .catch((e) => {
        message.error("Не удалось сменить пароль");
      })
      .finally(() => {
        setLoadings({ ...loadings, password: false });
      });
  };

  const handleLogOut = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />
      <div
        className="p-8 bg-[#0f1117] min-h-screen text-white"
        style={{ width: "100vw" }}
      >
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-semibold mb-8">Настройки</h1>
          <Button
            className="flex gap-5"
            style={{ borderColor: "red" }}
            icon={<LogoutOutlined style={{ color: "red" }} />}
            onClick={handleLogOut}
          >
            <Typography.Text style={{ color: "red" }}>Выйти</Typography.Text>
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* PROFILE SETTINGS */}

          <motion.div whileHover={{ scale: 1.01 }}>
            {loading ? (
              <Card>
                <Skeleton />
              </Card>
            ) : (
              <Card
                title="Профиль пользователя"
                className="bg-[#1a1c23]"
                headStyle={{ color: "white" }}
                style={{ height: "100%" }}
              >
                <Form
                  layout="vertical"
                  onFinish={onProfileSave}
                  initialValues={user}
                >
                  <Form.Item
                    name="firstName"
                    label="Имя"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Введите имя" />
                  </Form.Item>

                  <Form.Item
                    name="email"
                    label="Email"
                    rules={[{ required: true }]}
                  >
                    <Input placeholder="Введите email" />
                  </Form.Item>

                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loadings.profile}
                  >
                    Сохранить
                  </Button>
                </Form>
              </Card>
            )}
          </motion.div>

          {/* PASSWORD SETTINGS */}

          <motion.div whileHover={{ scale: 1.01 }}>
            {loading ? (
              <Card>
                <Skeleton />
              </Card>
            ) : (
              <Card
                title="Смена пароля"
                className="bg-[#1a1c23]"
                headStyle={{ color: "white" }}
              >
                <Form
                  layout="vertical"
                  onFinish={onPasswordSave}
                  initialValues={user}
                  form={passwordForm}
                >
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

                  <Button
                    type="primary"
                    htmlType="submit"
                    loading={loadings.password}
                  >
                    Обновить пароль
                  </Button>
                </Form>
              </Card>
            )}
          </motion.div>

          {/* SYSTEM INFO */}

          {loading ? (
            <Card>
              <Skeleton />
            </Card>
          ) : (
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
          )}
        </div>
      </div>
    </div>
  );
}
