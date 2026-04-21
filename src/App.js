import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ConfigProvider, theme } from "antd";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import Cars from "./pages/Cars";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import { AuthProvider } from "./contexts/AuthContext";
import Drivers from "./pages/Drivers";
import enUs from "antd/locale/en_US";
import Notifications from "./pages/Notifications";

const { darkAlgorithm } = theme;

function App() {
  return (
    <ConfigProvider theme={{ algorithm: darkAlgorithm }} locale={enUs}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/cars" element={<Cars />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/drivers" element={<Drivers />} />
            <Route path="/notifications" element={<Notifications />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
