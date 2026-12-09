'use client'

import React, { createContext, useContext, useState } from "react";
import { usePathname } from "next/navigation";

const NotificationContext = createContext();

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState({
    chat: true,
    order: true,
  });

  const pathname = usePathname() || "";

  const effectiveNotifications = {
    chat: pathname.startsWith("/chat") ? false : notifications.chat,
    order:
      pathname.startsWith("/orders") || pathname.startsWith("/order-history")
        ? false
        : notifications.order,
  };

  const clearNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: false,
    }));
  };

  const setNotification = (key, value = true) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications: effectiveNotifications,
        clearNotification,
        setNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    return {
      notifications: { chat: false, order: false },
      clearNotification: () => {},
      setNotification: () => {},
    };
  }
  return context;
}

