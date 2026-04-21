import {
  Button,
  Form,
  Input,
  Modal,
  Select,
  Typography,
  Upload,
  message,
} from "antd";
import React, { useEffect, useMemo, useRef, useState } from "react";

import { UploadOutlined } from "@ant-design/icons";
import { createCar } from "../../../../network/endpoints/cars";
import {
  createDriver,
  editDriver,
} from "../../../../network/endpoints/drivers";

const CreateDriver = ({
  open,
  onClose,
  setDrivers,
  data,
  setSelectedDriver,
}) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(data?.driver?.user);

  console.log(setSelectedDriver);

  useEffect(() => {
    if (!setSelectedDriver || !data) return;

    setUser(data?.driver?.user);

    if (!open) {
      setSelectedDriver(null);
      form.resetFields();
    }
  }, [data, open, setSelectedDriver]);

  const onCreate = (values) => {
    setLoading(true);
    if (data) {
      editDriver({ ...values, id: data.driverId })
        .then((res) => {
          setDrivers((prev) => [
            {
              driver: {
                user: res.data.user,
                driverId: res.data.id,
                adminId: res.data.userId,
              },
            },
            ...prev.filter((d) => d.driverId !== res.data.id),
          ]);

          onClose();
          form.resetFields();
        })
        .catch((e) => {
          message.error("Не удалось изменить данные водителя");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      createDriver(values)
        .then((res) => {
          message.success("Водитель успешно добавлен");

          console.log(res.data);

          setDrivers((prev) => [...prev, { driver: res.data }]);
          onClose();
          form.resetFields();
        })
        .catch((e) => {
          message.error("Не удалось создать водителя");

          console.log(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={data ? "Изменить водителя" : "Добавление водителя"}
      footer={null}
    >
      <Form form={form} onFinish={onCreate} initialValues={user}>
        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Имя
        </Typography.Text>
        <Form.Item name={"firstName"}>
          <Input placeholder="Иван" style={{ height: 38 }} />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Фамилия
        </Typography.Text>
        <Form.Item name="lastName">
          <Input placeholder="Иванов" style={{ height: 38 }} />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Электронная почта
        </Typography.Text>
        <Form.Item name="email">
          <Input placeholder="ivan@example.com" style={{ height: 38 }} />
        </Form.Item>

        {!data && (
          <>
            <Typography.Text style={{ marginBottom: 10, display: "block" }}>
              Пароль
            </Typography.Text>
            <Form.Item name="password">
              <Input
                placeholder="******"
                style={{ height: 38 }}
                minLength={6}
              />
            </Form.Item>
          </>
        )}

        <Button
          loading={loading}
          style={{ width: "100%", height: 40, display: "block" }}
          type="primary"
          htmlType="submit"
        >
          {data ? "Изменить" : "Добавить"}
        </Button>
      </Form>
    </Modal>
  );
};

export default CreateDriver;
