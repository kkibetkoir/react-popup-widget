// src/index.js
import PopupWidget from "./components/PopupWidget";
import PopupButton from "./components/PopupButton";
import usePopupWidget from "./hooks/usePopupWidget";
import { PopupProvider, usePopup } from "./contexts/PopupContext";

// Export all components
export { PopupWidget, PopupButton, usePopupWidget, PopupProvider, usePopup };

// Default export for convenience
export default PopupWidget;
