import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import UnderlayDesignPopup from "../../../components/UnderlayDesignPopup";
import UnderlayImage from "../../../assets/productInfo/Underlay.png";
import InfoIcon from "../../../assets/info-icon.svg";

export default function ProductInformationUnderlay() {
  const { t } = useTranslation("pages");
  const [productDesign, setProductDesign] = useState("");
  const [designPopupOpen, setDesignPopupOpen] = useState(false);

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
        <UnderlayDesignPopup onClose={() => setDesignPopupOpen(false)} />
      )}
    </PageWrapper>
  );
}
