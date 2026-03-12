import React from "react";
import { Tag } from "antd";
import { motion } from "framer-motion";
import { CarOutlined } from "@ant-design/icons";
import SideBar from "../components/SideBar";

const cars = [
  {
    id: 1,
    brand: "Toyota",
    model: "Camry",
    number: "A123BC",
    year: 2022,
    status: "Свободен",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb",
  },
  {
    id: 2,
    brand: "BMW",
    model: "X5",
    number: "B456CD",
    year: 2023,
    status: "В поездке",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e",
  },
  {
    id: 3,
    brand: "Mercedes",
    model: "E200",
    number: "C789DE",
    year: 2021,
    status: "Обслуживание",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
  },
  {
    id: 4,
    brand: "Audi",
    model: "A6",
    number: "D321FG",
    year: 2020,
    status: "Свободен",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a",
  },
];

export default function Cars() {
  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />
      <div className="p-8 bg-[#0f1117] min-h-screen text-white">
        {/* PAGE HEADER */}

        <div className="flex items-center gap-3 mb-8">
          <CarOutlined className="text-2xl" />
          <h1 className="text-3xl font-semibold">Автомобили предприятия</h1>
        </div>

        {/* CARS GRID */}

        <div className="grid grid-cols-4 gap-6">
          {cars.map((car) => (
            <motion.div
              key={car.id}
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.2 }}
              className="bg-[#1a1c23] rounded-xl overflow-hidden shadow-lg"
            >
              {/* IMAGE */}

              <img src={car.image} className="h-[160px] w-full object-cover" />

              {/* CONTENT */}

              <div className="p-5">
                <h2 className="text-lg font-semibold">
                  {car.brand} {car.model}
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Гос номер: {car.number}
                </p>

                <p className="text-gray-400 text-sm">Год выпуска: {car.year}</p>

                {/* STATUS */}

                <div className="mt-3">
                  {car.status === "Свободен" && (
                    <Tag color="green">Свободен</Tag>
                  )}

                  {car.status === "В поездке" && (
                    <Tag color="blue">В поездке</Tag>
                  )}

                  {car.status === "Обслуживание" && (
                    <Tag color="orange">Обслуживание</Tag>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
