import React, { useState } from "react";
import { Table, Button, Modal, Form, Input, Select, DatePicker } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";
import SideBar from "../components/SideBar";

const { Option } = Select;

const initialReports = [
  {
    key: "1",
    title: "Отчёт по поездке",
    car: "Toyota Camry",
    driver: "Иванов И.И.",
    date: "2026-03-01",
  },
  {
    key: "2",
    title: "Отчёт по обслуживанию",
    car: "BMW X5",
    driver: "Петров П.П.",
    date: "2026-03-05",
  },
];

export default function Reports() {
  const [reports, setReports] = useState(initialReports);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    form.setFieldsValue(record);
    setOpen(true);
  };

  const handleDelete = (key) => {
    setReports(reports.filter((r) => r.key !== key));
  };

  const handleSubmit = (values) => {
    if (editing) {
      setReports(
        reports.map((r) =>
          r.key === editing.key ? { ...editing, ...values } : r
        )
      );
    } else {
      setReports([...reports, { key: Date.now().toString(), ...values }]);
    }

    setOpen(false);
  };

  const columns = [
    { title: "Название", dataIndex: "title" },
    { title: "Автомобиль", dataIndex: "car" },
    { title: "Водитель", dataIndex: "driver" },
    { title: "Дата", dataIndex: "date" },
    {
      title: "Действия",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.key)}
          />
        </div>
      ),
    },
  ];

  return (
    <div
      className="flex min-h-screen bg-[#0f1117] text-white"
      style={{ width: "100vw" }}
    >
      <SideBar />

      <div
        className="p-8 bg-[#0f1117] min-h-screen text-white"
        style={{ width: "100vw" }}
      >
        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold">Отчёты</h1>

          <motion.div whileHover={{ scale: 1.05 }}>
            <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
              Добавить отчёт
            </Button>
          </motion.div>
        </div>

        {/* TABLE */}

        <div className="bg-[#1a1c23] p-6 rounded-xl">
          <Table columns={columns} dataSource={reports} pagination={false} />
        </div>

        {/* MODAL */}

        <Modal
          title={editing ? "Редактировать отчёт" : "Добавить отчёт"}
          open={open}
          onCancel={() => setOpen(false)}
          footer={null}
        >
          <Form layout="vertical" form={form} onFinish={handleSubmit}>
            <Form.Item
              name="title"
              label="Название отчёта"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              name="car"
              label="Автомобиль"
              rules={[{ required: true }]}
            >
              <Select>
                <Option value="Toyota Camry">Toyota Camry</Option>
                <Option value="BMW X5">BMW X5</Option>
                <Option value="Mercedes E200">Mercedes E200</Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="driver"
              label="Водитель"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Form.Item name="date" label="Дата" rules={[{ required: true }]}>
              <DatePicker className="w-full" />
            </Form.Item>

            <Button type="primary" htmlType="submit" block>
              {editing ? "Сохранить изменения" : "Создать отчёт"}
            </Button>
          </Form>
        </Modal>
      </div>
    </div>
  );
}
