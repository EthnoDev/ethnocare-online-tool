import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import PageTransitionWrapper from "./PageTransitionWrapper";
import ReturnOpenUnderlayImage from "../assets/products/returnOpenUnderlay.png";
import ReturnClosedUnderlayImage from "../assets/products/returnClosedUnderlay.png";
import XIcon from "../assets/x.svg";

export default function UnderlayDesignPopup({ onClose }) {
  const { t } = useTranslation("pages");
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-10" onClick={onClose} />
      <div
        className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none px-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="underlay-design-popup-title"
      >
        <PageTransitionWrapper>
          <div className="bg-white p-6 rounded-xl shadow-xl relative w-full max-w-sm max-h-[90vh] overflow-y-auto text-center font-sans pointer-events-auto">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t("productInformationsUnderlayReturn.designClose")}
              className="absolute top-4 right-4 w-5 h-5 cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <img src={XIcon} alt="" className="w-5 h-5 pointer-events-none" />
            </button>
            <h2 id="underlay-design-popup-title" className="text-2xl font-bold mt-3 text-slate-900 leading-tight">
              {t("productInformationsUnderlayReturn.designTitle")}
            </h2>
            <div className="mt-8 flex justify-center">
              <img
                src={ReturnOpenUnderlayImage}
                alt={t("productInformationsUnderlayReturn.openLabel")}
                className="w-70 h-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-xl text-slate-900">
              {t("productInformationsUnderlayReturn.openLabel")}
            </p>
            <div className="mt-6 flex justify-center">
              <img
                src={ReturnClosedUnderlayImage}
                alt={t("productInformationsUnderlayReturn.closedLabel")}
                className="w-70 h-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-xl text-slate-900">
              {t("productInformationsUnderlayReturn.closedLabel")}
            </p>
          </div>
        </PageTransitionWrapper>
      </div>
    </>
  );
}
