import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext(null);

const API_URL = "http://localhost:6000/api/v1/auth";

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Get currently authenticated user
  const getAuthUser = async () => {
    try {
      const response = await axios.get(`${API_URL}/me`, {
        withCredentials: true,
      });

      setUserData(response.data.user);
    } catch (error) {
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  // Register user
  const signup = async (fullName, userName, password) => {
    try {
      const response = await axios.post(
        `${API_URL}/register`,
        { name: fullName, userName, password },
        { withCredentials: true },
      );

      // setUserData(response.data.user);
      return { success: true, data: response.data };
    } catch (error) {
      throw new Error(error.response?.data?.message || "signup failed");
    }
  };

  // Login user
  const login = async (userName, password) => {
    try {
      const response = await axios.post(
        `${API_URL}/login`,
        { userName, password },
        { withCredentials: true },
      );

      setUserData(response.data.user);

      return { success: true, data: response.data };
    } catch (error) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  };
  // Logout user
  const logout = async () => {
    try {
      await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });

      setUserData(null);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Logout failed",
      };
    }
  };

  // Check authentication when app loads
  useEffect(() => {
    getAuthUser();
  }, []);

  const value = {
    userData,
    setUserData,
    loading,
    isAuthenticated: Boolean(userData),
    signup,
    login,
    logout,
    getAuthUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to access authentication
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
