import { Button, Empty, Select, Spin, Tag, message } from "antd";
import { CarOutlined, PlusOutlined } from "@ant-design/icons";
import React, { useEffect, useState } from "react";

import CreateAuto from "../components/ui/Modals/cars/CreateAuto";
import SideBar from "../components/SideBar";
import { changeCarStatus, getCars } from "../network/endpoints/cars";
import { motion } from "framer-motion";
import { getMyCars } from "../network/endpoints/drivers";
import { current } from "../network/endpoints/user";
import CarItem from "../components/ui/widgets/CarItem";

export default function Cars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false);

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

  useEffect(() => {
    if (!user) return;

    setLoading(true);

    if (user?.role === "ADMIN") {
      getCars()
        .then((res) => {
          setCars(res.data);
        })
        .catch((e) => {
          message.error("Произошла ошибка. Проверьте подключение к сети");
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      getMyCars()
        .then((res) => {
          console.log("cars", res.data);

          setCars(res.data.cars);
        })
        .catch((e) => {
          console.log(e);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [user]);

  return (
    <>
      <div className="flex min-h-screen bg-[#0f1117] text-white">
        <SideBar />
        <div
          className="p-8 bg-[#0f1117] min-h-screen text-white"
          style={{ width: "90vw" }}
        >
          {/* PAGE HEADER */}

          <div className="flex justify-between">
            <div className="flex items-center gap-3 mb-8">
              <CarOutlined className="text-2xl" />
              <h1 className="text-3xl font-semibold">Автомобили предприятия</h1>
            </div>
            {user?.role === "ADMIN" && (
              <Button onClick={() => setCreateModalOpen(true)}>
                <PlusOutlined /> Добавить автомобиль
              </Button>
            )}
          </div>

          {/* CARS GRID */}

          {loading ? (
            <Spin />
          ) : cars?.length === 0 ? (
            <div
              style={{
                flex: 1,
                width: "80vw",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Empty
                description="Список автомобилей пуст"
                style={{ translate: "50%" }}
              />
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-6">
              {cars.map((car) => (
                <CarItem car={car} user={user} />
              ))}
            </div>
          )}
        </div>
      </div>
      <CreateAuto
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        setCars={setCars}
      />
    </>
  );
}
