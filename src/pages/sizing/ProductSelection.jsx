// src/pages/sizing/ProductSelection.jsx
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PageWrapper from "../../components/PageWrapper";
import LinerAvailabilityNotice from "../../components/LinerAvailabilityNotice";
import { useTranslation } from "react-i18next";
import { trackProductSelected } from "../../components/trackProductSelected";
import { trackSizingStarted } from "../../components/trackSizingStarted";

// Product images
import OverlayImg from "../../assets/products/overlay.png";
import UnderlayImg from "../../assets/products/underlay.png"; // or .webp
import LinerImg from "../../assets/products/liner.png";

export default function ProductSelection() {
  const navigate = useNavigate();
  const { t } = useTranslation("pages");

  useEffect(() => {
    trackSizingStarted();
  }, []);

  const handleSelect = (product) => {
    localStorage.setItem("product", product);
    trackProductSelected(product);

    setTimeout(() => navigate("/sizing/amputation"), 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productSizing.title")}
        </h1>

        <p className="mt-3 text-center text-base text-slate-500">
          {t("productSizing.description")}
        </p>

        <div className="mt-8 space-y-6 flex flex-col items-center">
          {/* Overlay - Always Shown */}
          <button
            type="button"
            onClick={() => handleSelect("Overlay")}
            className="cursor-pointer focus:outline-none"
          >
            <img
              src={OverlayImg}
              alt="Overlay"
              className="w-70 h-auto object-contain transition-opacity hover:opacity-70"
            />
          </button>

          {/* Underlay - transtibial only, enforced on the amputation step */}
          <button
            type="button"
            onClick={() => handleSelect("Underlay")}
            className="cursor-pointer focus:outline-none"
          >
            <img
              src={UnderlayImg}
              alt="Underlay"
              className="w-70 h-auto object-contain transition-opacity hover:opacity-70"
            />
          </button>

          {/* Liner - Always Shown */}
          <div className="w-full flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelect("Liner")}
              className="cursor-pointer focus:outline-none"
            >
              <img
                src={LinerImg}
                alt="Liner"
                className="w-70 h-auto object-contain transition-opacity hover:opacity-70"
              />
            </button>
            <LinerAvailabilityNotice />
          </div>
        </div>
      </div>

    </PageWrapper>
  );
}