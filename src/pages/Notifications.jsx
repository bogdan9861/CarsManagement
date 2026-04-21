import {
  BellOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CarOutlined,
  UserOutlined,
  SettingOutlined,
  InfoCircleOutlined,
  WarningOutlined,
  DeleteOutlined,
  CheckOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import {
  Button,
  Empty,
  Spin,
  Tabs,
  Tag,
  message,
  Avatar,
  Space,
  Typography,
  Dropdown,
  Menu,
  Badge,
} from "antd";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SideBar from "../components/SideBar";
import {
  getNotifications,
  deleteNotification,
} from "../network/endpoints/notifications";
import { current } from "../network/endpoints/user";

const { Text, Paragraph } = Typography;
const { TabPane } = Tabs;

const NotificationItem = ({ notification, onDelete, isLast }) => {
  const getIconByType = (type) => {
    switch (type) {
      case "INFO":
      default:
        return <InfoCircleOutlined className="text-cyan-400 text-xl" />;
    }
  };

  const getBgColor = (isRead) => {
    return isRead ? "bg-[#1a1d26]" : "bg-[#1f2230]";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className={`relative ${!isLast ? "mb-3" : ""}`}
    >
      <div
        className={`${getBgColor(
          notification.isRead
        )} rounded-xl p-4 transition-all duration-200 hover:bg-[#252a3a] border border-[#2a2f3f] hover:border-[#3a4055] cursor-pointer group`}
      >
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <Avatar
              icon={getIconByType(notification.type)}
              style={{
                backgroundColor: notification.isRead ? "#2a2f3f" : "#3a4055",
                width: 48,
                height: 48,
              }}
              className="flex items-center justify-center"
            />
          </div>

          {/* Контент уведомления */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Text strong className="text-white text-base">
                  {notification.title}
                </Text>
                {!notification.isRead && (
                  <Tag color="blue" className="text-xs m-0">
                    Новое
                  </Tag>
                )}
              </div>
            </div>

            <Paragraph className="text-gray-300 text-sm mb-2">
              {notification.message}
            </Paragraph>
            {notification?.report?.fileUrl && (
              <Space className="mb-5">
                <Button
                  onClick={() => window.open(notification.report.fileUrl)}
                  style={{ backgroundColor: "rgba(0,0,0,0.2)" }}
                  icon={<UploadOutlined />}
                >
                  Открыть отчёт
                </Button>
              </Space>
            )}

            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>ID отчета: {notification.reportId}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// Основной компонент страницы уведомлений
export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [user, setUser] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    current()
      .then((res) => {
        setUser(res.data);
      })
      .catch((e) => {
        message.error("Не удалось получить данные пользователя");
      });
  }, []);

  const loadNotifications = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const response = await getNotifications();

      const notificationsData = response.data || response;

      const processedNotifications = notificationsData.map((notif) => ({
        ...notif,
        isRead: notif.read || notif.isRead || false,
        type: notif.type || "INFO",
      }));

      setNotifications(processedNotifications);
    } catch (error) {
      console.error("Ошибка загрузки уведомлений:", error);
      message.error(
        "Произошла ошибка при загрузке уведомлений. Проверьте подключение к сети"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadNotifications();
    }
  }, [user]);

  return (
    <div className="flex min-h-screen bg-[#0f1117] text-white">
      <SideBar />
      <div
        className="p-8 bg-[#0f1117] min-h-screen text-white"
        style={{ width: "90vw" }}
      >
        {/* PAGE HEADER */}
        <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <BellOutlined className="text-2xl text-white" />

            <h1 className="text-3xl font-semibold">Уведомления</h1>
          </div>
        </div>

        {/* TABS для фильтрации */}
        <div className="mb-6 border-b border-[#2a2f3f]">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab("all")}
              className={`pb-3 px-1 transition-colors relative ${
                activeTab === "all"
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-400 hover:text-gray-300"
              }`}
            >
              Все
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[#1a1d26]">
                {notifications.length}
              </span>
            </button>
          </div>
        </div>

        {/* Список уведомлений */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Spin size="large" />
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96">
            <Empty
              description={
                <div className="text-gray-400">
                  {activeTab === "all"
                    ? "У вас пока нет уведомлений"
                    : activeTab === "unread"
                    ? "Нет непрочитанных уведомлений"
                    : "Нет прочитанных уведомлений"}
                </div>
              }
              image={Empty.PRESENTED_IMAGE_SIMPLE}
            />
            <p className="text-gray-500 text-sm mt-2">
              Здесь будут отображаться все системные уведомления
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            <AnimatePresence>
              {notifications.map((notification, index) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  isLast={index === filteredNotifications.length - 1}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
