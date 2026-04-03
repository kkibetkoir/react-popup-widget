// src/contexts/PopupContext.js
import React, { createContext, useContext, useState, useCallback } from "react";

const PopupContext = createContext();

export const PopupProvider = ({ children }) => {
  const [popupState, setPopupState] = useState({
    isOpen: false,
    content: null,
    options: {},
  });

  const showPopup = useCallback((content, options = {}) => {
    setPopupState({
      isOpen: true,
      content,
      options,
    });
  }, []);

  const hidePopup = useCallback(() => {
    setPopupState({
      isOpen: false,
      content: null,
      options: {},
    });
  }, []);

  return (
    <PopupContext.Provider value={{ popupState, showPopup, hidePopup }}>
      {children}
      {popupState.isOpen && (
        <PopupWidget
          isOpen={popupState.isOpen}
          onClose={hidePopup}
          {...popupState.options}
        >
          {popupState.content}
        </PopupWidget>
      )}
    </PopupContext.Provider>
  );
};

export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) {
    throw new Error("usePopup must be used within PopupProvider");
  }
  return context;
};
