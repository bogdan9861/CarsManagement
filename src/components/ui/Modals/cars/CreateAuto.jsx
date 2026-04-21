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
import React, { useEffect, useState } from "react";

import { UploadOutlined } from "@ant-design/icons";
import { createCar, getCars } from "../../../../network/endpoints/cars";
import { getDrivers } from "../../../../network/endpoints/user";

const CreateAuto = ({ open, onClose, setCars }) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [driversLoading, setDriversLoading] = useState(false);
  const [drivers, setDrivers] = useState([]);

  useEffect(() => {
    setDriversLoading(true);

    getDrivers()
      .then((res) => {
        setDrivers(
          res.data.map((d) => ({
            value: d.driverId,
            label: `${d.driver.user.firstName} ${d.driver.user.lastName}`,
          }))
        );
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => {
        setDriversLoading(false);
      });
  }, []);

  const onCreate = (values) => {
    setLoading(true);

    const valuesCopy = values;
    valuesCopy.image = values.image.file.originFileObj;

    const formData = new FormData();

    Object.keys(values).forEach((key) => {
      formData.append(key, valuesCopy[key]);
    });

    createCar(formData)
      .then((res) => {
        message.success("Автомобиль успешно создан");

        setCars((prev) => [...prev, res.data]);
        onClose();
        form.resetFields();
      })
      .catch((e) => {
        message.error("Не удалось создать автомобиль");

        console.log(e);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title="Добавление автомобиля"
      footer={null}
    >
      <Form form={form} onFinish={onCreate}>
        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Название автомобиля
        </Typography.Text>
        <Form.Item name={"name"}>
          <Input placeholder="Mercedes, BMW и тд." style={{ height: 38 }} />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Гос номер
        </Typography.Text>
        <Form.Item name="number">
          <Input placeholder="А001БВ01" style={{ height: 38 }} />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Год выпуска
        </Typography.Text>
        <Form.Item name="year">
          <Input placeholder="2017" style={{ height: 38 }} />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Назначьте водителя
        </Typography.Text>
        <Form.Item name="driverId">
          <Select
            placeholder="Иван Иванов"
            options={drivers}
            loading={driversLoading}
          />
        </Form.Item>

        <Typography.Text style={{ marginBottom: 10, display: "block" }}>
          Фото автомобиля
        </Typography.Text>
        <Form.Item name="image">
          <Upload maxCount={1} accept={".jpg, .jpeg, .png, .webp"}>
            <Button style={{ padding: 40, borderStyle: "dashed" }}>
              <UploadOutlined />
            </Button>
          </Upload>
        </Form.Item>

        <Button
          loading={loading}
          style={{ width: "100%", height: 40, display: "block" }}
          type="primary"
          htmlType="submit"
        >
          Добавить
        </Button>
      </Form>
    </Modal>
  );
};

export default CreateAuto;
