import { message, Select, Tag } from "antd";

import { motion, useScroll } from "framer-motion";
import { changeCarStatus } from "../../../network/endpoints/cars";
import { useEffect, useState } from "react";

const CarItem = ({ car, user }) => {
  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(car?.status);

  useEffect(() => {
    setValue(car?.status);
  }, [car]);

  const handleChangeStatus = (value) => {
    setValue(value);
    setLoading(true);

    changeCarStatus({ carId: car.id, status: value })
      .then((res) => {
        message.success("Статус успешно изменён");
      })
      .catch((e) => {
        message.error("Не удалось изменить статус");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <motion.div
      key={car.id}
      whileHover={{ scale: 1.04 }}
      transition={{ duration: 0.2 }}
      className="bg-[#1a1c23] rounded-xl overflow-hidden shadow-lg"
    >
      {/* IMAGE */}

      <img src={car.imageUrl} className="h-[160px] w-full object-cover" />

      {/* CONTENT */}

      <div className="p-5">
        <h2 className="text-lg font-semibold">{car.name}</h2>

        <p className="text-gray-400 text-sm mt-1">Гос номер: {car.number}</p>

        <p className="text-gray-400 text-sm">Год выпуска: {car.year}</p>

        {/* STATUS */}

        {user?.role === "ADMIN" ? (
          <div className="mt-3">
            {car.status === "READY" && <Tag color="green">Свободен</Tag>}

            {car.status === "BUSY" && <Tag color="blue">В поездке</Tag>}

            {car.status === "MAINTANCE" && (
              <Tag color="orange">Обслуживание</Tag>
            )}
          </div>
        ) : (
          <Select
            style={{ width: "100%", marginTop: 10 }}
            value={value}
            onChange={handleChangeStatus}
            options={[
              { value: "READY", label: "Свободна" },
              { value: "BUSY", label: "В поездке" },
              { value: "MAINTANCE", label: "Тех. обслуживание" },
            ]}
          />
        )}
      </div>
    </motion.div>
  );
};

export default CarItem;
