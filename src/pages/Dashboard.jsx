import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import React, { useEffect, useState } from "react";
import { Skeleton, Table, message } from "antd";

import SideBar from "../components/SideBar";
import { enums } from "../constants";
import { getDashboard } from "../network/endpoints/dashboard";
import { useNavigate } from "react-router";
import { current } from "../network/endpoints/user";

const cars = [
  { key: "1", brand: "Toyota", model: "Camry", number: "A123BC" },
  { key: "2", brand: "BMW", model: "X5", number: "B777TT" },
  { key: "3", brand: "Mercedes", model: "E200", number: "C888OO" },
];

const columns = [
  { title: "Марка", dataIndex: "brand" },
  { title: "Модель", dataIndex: "model" },
  { title: "Номер", dataIndex: "number" },
];

export default function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(false);

  useEffect(() => {
    setUserLoading(true);

    current()
      .then((res) => {
        setUser(res.data);
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => {
        setUserLoading(false);
      });
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(enums.TOKEN);

    if (!token) {
      navigate("/login");
    }
  }, []);

  useEffect(() => {
    if (!user) return;

    if (user?.role !== "ADMIN") {
      navigate("/reports");
    }

    setLoading(true);

    getDashboard()
      .then((res) => {
        setData(res.data);
      })
      .catch((e) => {
        console.dir(e);

        message.error(`Произошла ошибка ${e.response.data.message}`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />

      {/* MAIN */}

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>

        {/* STAT CARDS */}

        <div className="grid grid-cols-3 gap-6 mb-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-[#1a1c23] p-6 rounded-xl">
              {loading ? (
                <>
                  <Skeleton.Input active size="small" style={{ width: 120 }} />
                  <div className="mt-2">
                    <Skeleton.Input active size="large" style={{ width: 80 }} />
                  </div>
                </>
              ) : (
                <>
                  <p className="text-gray-400 text-sm">
                    {i === 1
                      ? "Всего автомобилей"
                      : i === 2
                      ? "Активные поездки"
                      : "Техобслуживание"}
                  </p>
                  <p className="text-3xl font-bold mt-2">
                    {i === 1
                      ? data?.carsCount
                      : i === 2
                      ? data?.busyCarsCount
                      : data?.maintanceCarsCount}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>

        {/* GRAPH */}

        <div className="bg-[#1a1c23] p-6 rounded-xl mb-8">
          <h2 className="mb-4 text-lg">Статистика поездок</h2>

          {loading ? (
            <Skeleton active paragraph={{ rows: 6 }} />
          ) : (
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.tripData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2d36" />
                  <XAxis dataKey="day" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    contentStyle={{
                      background: "#1a1c23",
                      border: "none",
                      color: "white",
                    }}
                  />
                  <Bar dataKey="trips" radius={[6, 6, 0, 0]} fill="#6366f1" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {/* LAST CARS */}

        <div className="bg-[#1a1c23] p-6 rounded-xl">
          <h2 className="text-lg mb-4">Последние автомобили</h2>

          <Table
            columns={columns}
            dataSource={cars}
            pagination={false}
            loading={loading}
          />
        </div>
      </div>
    </div>
  );
}
