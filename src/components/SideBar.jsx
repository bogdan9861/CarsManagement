import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CarOutlined,
  FileTextOutlined,
  HomeOutlined,
  MenuFoldOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router";

const SideBar = () => {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);

  const menu = [
    {
      icon: <HomeOutlined />,
      label: "Dashboard",
      onClick: () => navigate("/"),
    },
    {
      icon: <CarOutlined />,
      label: "Автомобили",
      onClick: () => navigate("/cars"),
    },
    {
      icon: <FileTextOutlined />,
      label: "Отчёты",
      onClick: () => navigate("/reports"),
    },
    {
      icon: <SettingOutlined />,
      label: "Настройки",
      onClick: () => navigate(""),
      onClick: () => navigate("/settings"),
    },
  ];

  return (
    <motion.div
      animate={{ width: expanded ? 260 : 80 }}
      transition={{ duration: 0.25 }}
      className="bg-black border-r border-gray-800 flex flex-col justify-between p-4"
    >
      <div>
        {/* HEADER */}

        <div className="flex items-center justify-between mb-8">
          {expanded && <h1 className="text-xl font-bold">AutoPark</h1>}

          <MenuFoldOutlined
            style={{ margin: expanded ? "0 0 0 auto" : "0 auto" }}
            className="cursor-pointer text-lg"
            onClick={() => setExpanded(!expanded)}
          />
        </div>

        {/* PROFILE */}

        {expanded && (
          <div className="flex items-center gap-3 bg-[#1a1c23] p-3 rounded-xl mb-8">
            <img src="https://i.pravatar.cc/40" className="rounded-full" />
            <div>
              <p className="text-sm font-medium">Admin</p>
              <p className="text-xs text-gray-400">Администратор</p>
            </div>
          </div>
        )}

        {/* MENU */}

        <div className="space-y-2">
          {menu.map((item, i) => (
            <div
              onClick={item?.onClick}
              key={i}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#1a1c23] cursor-pointer"
            >
              <span className="text-lg">{item.icon}</span>

              {expanded && <span className="text-sm">{item.label}</span>}
            </div>
          ))}
        </div>
      </div>

      {/* HELP CARD */}
    </motion.div>
  );
};

export default SideBar;
