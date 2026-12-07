import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import PageTransitionWrapper from "../../../components/PageTransitionWrapper";
import UnderlayImage from "../../../assets/productInfo/Underlay.png";
import XIcon from "../../../assets/x.svg";
import InfoIcon from "../../../assets/info-icon.svg";

export default function ProductInformationUnderlay() {
  const { t } = useTranslation("pages");
  const [productDesign, setProductDesign] = useState("");
  const [designPopupOpen, setDesignPopupOpen] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!designPopupOpen) return;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setDesignPopupOpen(false);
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
  }, [designPopupOpen]);

  return (
    <PageWrapper showBack={true} backTo="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productInformationsUnderlayReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("productInformationsUnderlayReturn.description")}
        </p>
        {/* Product Information Image */}
        <div className="mt-8 flex justify-center">
          <img
            src={UnderlayImage}
            alt="Underlay"
            className="w-70 h-auto object-contain rounded-xl"
          />
        </div>
        <DropdownSection
          id="underlay-product-design"
          title={t("productInformationsUnderlayReturn.designTitle")}
          titleAccessory={
            <button
              type="button"
              onClick={() => setDesignPopupOpen(true)}
              aria-label={t("productInformationsUnderlayReturn.designInfo")}
              aria-haspopup="dialog"
              className="-ml-2 translate-y-px inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#090C41]"
            >
              <img src={InfoIcon} alt="" className="h-7 w-8 pointer-events-none" />
            </button>
          }
          placeholder={t("productInformationsUnderlayReturn.designPlaceholder")}
          options={[
            { value: "Open", label: t("productInformationsUnderlayReturn.open") },
            { value: "Closed", label: t("productInformationsUnderlayReturn.closed") },
          ]}
          value={productDesign}
          onChange={setProductDesign}
          className="mt-8"
        />
      </div>
      {designPopupOpen && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-10" onClick={() => setDesignPopupOpen(false)} />
          <div
            className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none px-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="underlay-design-popup-title"
          >
            <PageTransitionWrapper>
              <div className="bg-white p-6 rounded-xl shadow-xl relative w-full max-w-sm text-center font-sans pointer-events-auto">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setDesignPopupOpen(false)}
                  aria-label={t("productInformationsUnderlayReturn.designClose")}
                  className="absolute top-4 right-4 w-5 h-5 cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
                >
                  <img src={XIcon} alt="" className="w-5 h-5 pointer-events-none" />
                </button>
                <h2 id="underlay-design-popup-title" className="text-2xl font-bold mt-3 text-slate-900 leading-tight">
                  {t("productInformationsUnderlayReturn.designTitle")}
                </h2>
              </div>
            </PageTransitionWrapper>
          </div>
        </>
      )}
    </PageWrapper>
  );
}
