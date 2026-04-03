// src/hooks/usePopupWidget.js
import { useState, useCallback } from "react";

const usePopupWidget = (initialState = false) => {
  const [isOpen, setIsOpen] = useState(initialState);
  const [data, setData] = useState(null);

  const open = useCallback((widgetData = null) => {
    setIsOpen(true);
    if (widgetData) setData(widgetData);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setData(null);
  }, []);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  return {
    isOpen,
    open,
    close,
    toggle,
    data,
  };
};

export default usePopupWidget;
