import React, { createContext, useState, useContext, useEffect } from "react";
import { enums } from "../constants";
import {
  current,
  login as loginUser,
  register as registerUser,
} from "../network/endpoints/user";
import { useNavigate } from "react-router";
import { UNSAFE_getTurboStreamSingleFetchDataStrategy } from "react-router";
import { message } from "antd";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const token = sessionStorage.getItem(enums.TOKEN);
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUser = async () => {
    setLoading(true);

    try {
      const response = await current();
      setUser(response.data);

      console.log("response user ===>", response);
    } catch (error) {
      console.log(error);

      localStorage.removeItem(enums.TOKEN);
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await loginUser(credentials);
      localStorage.setItem(enums.TOKEN, response.data.token);
      setUser(response.data.user);

      return response;
    } catch (error) {
      message.error("Не удалось войти");
    }
  };

  const logout = async () => {
    localStorage.removeItem(enums.TOKEN);
    setUser(null);
  };

  const register = async (data) => {
    return await registerUser(data);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        register,
        isAuthenticated: !!user,
        hasRole: (roles) => roles.includes(user?.role),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
