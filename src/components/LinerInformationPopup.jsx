import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import PageTransitionWrapper from "./PageTransitionWrapper";
import XIcon from "../assets/x.svg";
import ReturnGelCushLiner from "../assets/products/returnGelCushLiner.png";
import ReturnSilCushLiner from "../assets/products/returnSilCushLiner.png";
import ReturnGelPinLiner from "../assets/products/returnGelPinLiner.png";
import ReturnSilPinLiner from "../assets/products/returnSilPinLiner.png";

export default function LinerInformationPopup({ type, onClose }) {
  const { t } = useTranslation("pages");
  const closeButtonRef = useRef(null);
  const sections = type === "material"
    ? [
        {
          title: "siliconeLinersTitle",
          images: [
            { src: ReturnSilCushLiner, alt: "siliconeCushionAlt" },
            { src: ReturnSilPinLiner, alt: "siliconePinAlt" },
          ],
        },
        {
          title: "gelLinersTitle",
          images: [
            { src: ReturnGelCushLiner, alt: "gelCushionAlt" },
            { src: ReturnGelPinLiner, alt: "gelPinAlt" },
          ],
        },
      ]
    : [
        {
          title: "cushionLinersTitle",
          images: [
            { src: ReturnGelCushLiner, alt: "gelCushionAlt" },
            { src: ReturnSilCushLiner, alt: "siliconeCushionAlt" },
          ],
        },
        {
          title: "pinLinersTitle",
          images: [
            { src: ReturnGelPinLiner, alt: "gelPinAlt" },
            { src: ReturnSilPinLiner, alt: "siliconePinAlt" },
          ],
        },
      ];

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
        aria-labelledby="liner-info-first-title liner-info-second-title"
      >
        <PageTransitionWrapper>
          <div className="bg-white p-6 rounded-xl shadow-xl relative w-full max-w-sm max-h-[90vh] overflow-y-auto text-center font-sans pointer-events-auto">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={t("productInformationsLinerReturn.suspensionClose")}
              className="absolute top-4 right-4 w-5 h-5 cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
            >
              <img src={XIcon} alt="" className="w-5 h-5 pointer-events-none" />
            </button>
            {sections.map((section, index) => (
              <section key={section.title}>
                <h2
                  id={index === 0 ? "liner-info-first-title" : "liner-info-second-title"}
                  className={`text-2xl font-bold ${index === 0 ? "mt-3" : "mt-10"} text-slate-900 leading-tight`}
                >
                  {t(`productInformationsLinerReturn.${section.title}`)}
                </h2>
                <div className="mt-8 grid grid-cols-2 items-center gap-4">
                  {section.images.map((image) => (
                    <img
                      key={image.alt}
                      src={image.src}
                      alt={t(`productInformationsLinerReturn.${image.alt}`)}
                      className="w-full h-auto object-contain rounded-xl"
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </PageTransitionWrapper>
      </div>
    </>
  );
}
