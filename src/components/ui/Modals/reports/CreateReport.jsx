import { Button, Form, Input, message, Modal, Select, Upload } from "antd";
import React, { useEffect, useState } from "react";
import {
  createReport,
  editReport,
} from "../../../../network/endpoints/reports";
import { getCars } from "../../../../network/endpoints/cars";
import { UploadOutlined } from "@ant-design/icons";
import { current } from "../../../../network/endpoints/user";
import { getMyCars } from "../../../../network/endpoints/drivers";

const CreateReport = ({
  open,
  onClose,
  editing,
  reports,
  setReports,
  user,
  userLoading,
}) => {
  const [form] = Form.useForm();

  const [cars, setCars] = useState([]);

  const [loading, setLoading] = useState({
    submit: false,
    cars: false,
  });

  console.log("editing", editing);

  useEffect(() => {
    setLoading({ ...loading, cars: true });

    getMyCars()
      .then((res) => {
        setCars(
          res.data.cars.map((c) => ({
            value: c.id,
            label: `${c.name} ${c.number}`,
          }))
        );
      })
      .catch((e) => {
        console.log(e);
        message.error("Не удалось создать отчет");
      })
      .finally(() => {
        setLoading({ ...loading, cars: false });
      });
  }, []);

  const handleSubmit = (values) => {
    console.log(values);

    setLoading({ ...loading, submit: true });

    const valuesCopy = values;

    if (valuesCopy?.file) {
      valuesCopy.file = values.file.file.originFileObj;
    }

    const formData = new FormData();

    Object.keys(values).forEach((key) => {
      formData.append(key, valuesCopy[key]);
    });

    formData.append("userId", user.id);

    if (editing) {
      editReport(formData, editing.id)
        .then((res) => {
          setReports((prev) => [
            res.data,
            ...prev.filter((r) => r.id !== res.data.id),
          ]);

          message.success("Отчет успешно изменён");
          onClose();
        })
        .finally(() => {
          setLoading({ ...loading, submit: false });
        });
    } else {
      createReport(formData)
        .then((res) => {
          setReports([...reports, { key: Date.now().toString(), ...res.data }]);

          message.success("Отчет успешно создан");

          form.resetFields();
          onClose();
        })
        .catch((e) => {
          message.error(`Не удалось создать отчет ${e.response.data.message}`);
        })
        .finally(() => {
          setLoading({ ...loading, submit: false });
        });
    }
  };

  return (
    <Modal
      loading={userLoading}
      title={editing ? "Редактировать отчёт" : "Добавить отчёт"}
      open={open}
      onCancel={onClose}
      footer={null}
    >
      <Form
        layout="vertical"
        form={form}
        onFinish={handleSubmit}
        initialValues={editing}
      >
        <Form.Item
          name="name"
          label="Название отчёта"
          rules={[{ required: !editing }]}
        >
          <Input placeholder="Введите название отчета" />
        </Form.Item>

        <Form.Item
          name="carId"
          label="Автомобиль"
          rules={[{ required: !editing }]}
        >
          <Select
            options={cars}
            placeholder="Выберите автомобиль"
            loading={loading.cars}
          />
        </Form.Item>

        <Form.Item
          name="file"
          label="Автомобиль"
          rules={[{ required: !editing }]}
        >
          <Upload options={cars} placeholder="Выберите файл" maxCount={1}>
            <Button style={{ padding: 50, borderStyle: "dashed" }}>
              <UploadOutlined />
            </Button>
          </Upload>
        </Form.Item>

        <Button type="primary" htmlType="submit" block loading={loading.submit}>
          {editing ? "Сохранить изменения" : "Создать отчёт"}
        </Button>
      </Form>
    </Modal>
  );
};

export default CreateReport;
