import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import PageWrapper from "../../components/PageWrapper";
import LinerAvailabilityNotice from "../../components/LinerAvailabilityNotice";
import { useTranslation } from "react-i18next";
import { trackProductSelected } from "../../components/trackProductSelected";
import { trackAssistanceStarted } from "../../components/trackAssistanceStarted";

// product images
import OverlayImg from "../../assets/products/overlay.png";
import UnderlayImg from "../../assets/products/underlay.png"; // or .webp
import LinerImg from "../../assets/products/liner.png";

export default function ProductSelection() {
  const navigate = useNavigate();
  const { t } = useTranslation("pages");

  useEffect(() => {
    trackAssistanceStarted();
  }, []);

  const handleSelect = (productName) => {
    trackProductSelected(productName);
    // Save the selection to localStorage
    localStorage.setItem("product", productName);

    // Brief delay for visual feedback before navigating
    setTimeout(() => {
      navigate("/assistance/amputation");
    }, 200);
  };

  return (
    <PageWrapper
      showBack={true}
      backTo="/"
    >
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productAssistance.title")}
        </h1>

        <p className="mt-3 text-center text-base text-slate-500">
          {t("productAssistance.description")}
        </p>

        {/* Product options */}
        <div className="mt-8 space-y-6 flex flex-col items-center">
          
          {/* Overlay - Always visible */}
          <button
            type="button"
            onClick={() => handleSelect("overlay")}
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
            onClick={() => handleSelect("underlay")}
            className="cursor-pointer focus:outline-none"
          >
            <img
              src={UnderlayImg}
              alt="Underlay"
              className="w-70 h-auto object-contain transition-opacity hover:opacity-70"
            />
          </button>

          {/* Liner */}
          <div className="w-full flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => handleSelect("liner")}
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