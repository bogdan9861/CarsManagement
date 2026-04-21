import React, { useEffect, useState } from "react";
import SideBar from "../components/SideBar";
import { Button, message, Popconfirm, Table, Typography } from "antd";
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { getDrivers } from "../network/endpoints/user";
import CreateDriver from "../components/ui/Modals/drivers/CreateDriver";
import { removeDriver } from "../network/endpoints/drivers";
import { useNavigate } from "react-router";
import { enums } from "../constants";

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [loading, setLoading] = useState();
  const [selectedDriver, setSelectedDriver] = useState(null);

    const navigate = useNavigate();
    
    useEffect(() => {
      const token = localStorage.getItem(enums.TOKEN);
  
      if (!token) {
        navigate("/login");
      }
    }, []);

  const columns = [
    {
      title: "Имя",
      render: (_, record) => (
        <Typography.Text>{record?.driver?.user?.firstName}</Typography.Text>
      ),
    },
    {
      title: "Фамилия",
      render: (_, record) => (
        <Typography.Text>{record?.driver?.user?.lastName}</Typography.Text>
      ),
    },
    {
      title: "Автомобиль",
      render: (_, record) => (
        <Typography.Text>
          {record?.driver?.cars?.[0]
            ? record?.driver?.cars?.[0]?.name +
              ` ${record?.driver?.cars?.[0]?.number}`
            : "Не назначено"}
        </Typography.Text>
      ),
    },
    {
      title: "Действия",
      render: (_, record) => (
        <div className="flex gap-2">
          <Button
            icon={<EditOutlined />}
            onClick={() => {
              setEditModalOpen(true);
              setSelectedDriver(record);
            }}
          />
          <Popconfirm
            title="Удалить водителя?"
            okText="Удалить"
            cancelText="Отмена"
            onConfirm={() => handleDelete(record.driver.user.id)}
            okButtonProps={{ style: { backgroundColor: "red" } }}
          >
            <Button danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
    },
  ];

  const handleDelete = (id) => {
    setDrivers((prev) => prev.filter((d) => d.driver.user.id !== id));

    removeDriver(id)
      .then((res) => {
        message.success("Водитель успешно удалён");
      })
      .catch((e) => {
        message.error("Не удалось удалить водителя");
      });
  };

  useEffect(() => {
    setLoading(true);

    getDrivers()
      .then((res) => {
        setDrivers(res.data);
      })
      .catch((e) => {
        message.error(
          "Не удалось получить водителей. Проверьте подключение к сети"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <>
      <div className="flex min-h-screen bg-[#0f1117] text-white">
        <SideBar />
        <div className="p-8 bg-[#0f1117] min-h-screen text-white">
          <div className="flex justify-between" style={{ width: "90vw" }}>
            <div className="flex items-center gap-3 mb-8">
              <UserOutlined className="text-2xl" />
              <h1 className="text-3xl font-semibold">Водители</h1>
            </div>
            <Button onClick={() => setCreateModalOpen(true)}>
              <PlusOutlined /> Добавить водителя
            </Button>
          </div>

          <div className="bg-[#1a1c23] p-6 rounded-xl">
            <Table
              columns={columns}
              dataSource={drivers}
              pagination={false}
              loading={loading}
            />
          </div>
        </div>
      </div>
      <CreateDriver
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        setDrivers={setDrivers}
      />

      {editModalOpen && (
        <CreateDriver
          open={editModalOpen}
          onClose={() => setEditModalOpen(false)}
          setDrivers={setDrivers}
          data={selectedDriver}
          setSelectedDriver={setSelectedDriver}
        />
      )}
    </>
  );
};

export default Drivers;
