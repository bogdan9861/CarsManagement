import React, { useState } from "react";
import { Table } from "antd";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import SideBar from "../components/SideBar";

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

const tripData = [
  { day: "Пн", trips: 4 },
  { day: "Вт", trips: 7 },
  { day: "Ср", trips: 5 },
  { day: "Чт", trips: 8 },
  { day: "Пт", trips: 6 },
  { day: "Сб", trips: 3 },
  { day: "Вс", trips: 2 },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />

      {/* MAIN */}

      <div className="flex-1 p-8">
        <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>

        {/* STAT CARDS */}

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-[#1a1c23] p-6 rounded-xl">
            <p className="text-gray-400 text-sm">Всего автомобилей</p>
            <p className="text-3xl font-bold mt-2">24</p>
          </div>

          <div className="bg-[#1a1c23] p-6 rounded-xl">
            <p className="text-gray-400 text-sm">Активные поездки</p>
            <p className="text-3xl font-bold mt-2">6</p>
          </div>

          <div className="bg-[#1a1c23] p-6 rounded-xl">
            <p className="text-gray-400 text-sm">Техобслуживание</p>
            <p className="text-3xl font-bold mt-2">3</p>
          </div>
        </div>

        {/* GRAPH */}

        <div className="bg-[#1a1c23] p-6 rounded-xl mb-8">
          <h2 className="mb-4 text-lg">Статистика поездок</h2>

          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tripData}>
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
        </div>

        {/* LAST CARS */}

        <div className="bg-[#1a1c23] p-6 rounded-xl">
          <h2 className="text-lg mb-4">Последние автомобили</h2>

          <Table columns={columns} dataSource={cars} pagination={false} />
        </div>
      </div>
    </div>
  );
}
