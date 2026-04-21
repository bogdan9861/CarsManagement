import React, { useEffect, useState } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  message,
  Typography,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";
import SideBar from "../components/SideBar";
import { Link, useNavigate } from "react-router";
import { enums } from "../constants";
import { getReports, removeReport } from "../network/endpoints/reports";
import CreateReport from "../components/ui/Modals/reports/CreateReport";
import { useAuth } from "../contexts/AuthContext";
import { current } from "../network/endpoints/user";

const { Option } = Select;

export default function Reports() {
  const [reports, setReports] = useState();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userLoading, setUserLoading] = useState(false);

  useEffect(() => {
    if (!user) return;

    setLoading(true);

    getReports(user?.role === "DRIVER")
      .then((res) => {
        console.log(res.data);

        setReports(res.data);
      })
      .catch((e) => {
        message.error("При получении отчетов произошла ошибка");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  useEffect(() => {
    setUserLoading(true);

    current()
      .then((res) => {
        setUser(res.data);
      })
      .catch((e) => {
        message.error("Не удалось получить данные пользователя");
      })
      .finally(() => {
        setUserLoading(false);
      });
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem(enums.TOKEN);

    if (!token) {
      navigate("/login");
    }
  }, []);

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

  const handleDelete = (id) => {
    setReports(reports.filter((r) => r.id !== id));

    removeReport(id)
      .then((res) => {
        message.success("Отчет успешно удален");
      })
      .catch((e) => {
        message.error("Не удалось удалить отчет");
      });
  };

  const columns = [
    { title: "Название", dataIndex: "name" },
    {
      title: "Автомобиль",
      render: (_, record) => (
        <Typography.Text>
          {record?.reportedCar?.name} {record?.reportedCar?.number}
        </Typography.Text>
      ),
    },
    {
      title: "Водитель",
      render: (_, record) => (
        <Typography.Text>
          {record?.driver?.firstName} {record?.driver?.lastName}
        </Typography.Text>
      ),
    },
    { title: "Дата", dataIndex: "date" },
    {
      title: "Действия",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button
            icon={<UploadOutlined />}
            onClick={() => window.open(record.fileUrl, "_blank")}
          >
            Открыть
          </Button>
          <Button icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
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

          {user?.role === "DRIVER" && (
            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={openCreate}
              >
                Добавить отчёт
              </Button>
            </motion.div>
          )}
        </div>

        {/* TABLE */}

        <div className="bg-[#1a1c23] p-6 rounded-xl">
          <Table
            columns={columns}
            dataSource={reports}
            pagination={false}
            loading={loading}
          />
        </div>

        {/* MODAL */}

        {open && (
          <CreateReport
            open={open}
            onClose={() => setOpen(false)}
            reports={reports}
            setReports={setReports}
            userLoading={userLoading}
            user={user}
            editing={editing}
          />
        )}
      </div>
    </div>
  );
}
