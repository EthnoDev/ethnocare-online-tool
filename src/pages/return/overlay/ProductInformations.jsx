import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import OverlayImage from "../../../assets/productInfo/Overlay.png";

export default function ProductInformationOverlay() {
  const { t } = useTranslation("pages");
  const [productVersion, setProductVersion] = useState("");

  return (
    <PageWrapper showBack={true} backTo="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productInformationsOverlayReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("productInformationsOverlayReturn.description")}
        </p>
        {/* Product Information Image */}
        <div className="mt-8 flex justify-center">
          <img
            src={OverlayImage}
            alt="Overlay"
            className="w-70 h-auto object-contain rounded-xl"
          />
        </div>
        <DropdownSection
          id="overlay-product-version"
          title={t("productInformationsOverlayReturn.versionTitle")}
          placeholder={t("productInformationsOverlayReturn.versionPlaceholder")}
          options={[
            { value: "OV", label: t("productInformationsOverlayReturn.transtibial") },
            { value: "OVTF", label: t("productInformationsOverlayReturn.transfemoral") },
          ]}
          value={productVersion}
          onChange={setProductVersion}
          className="mt-8"
        />
      </div>
    </PageWrapper>
  );
}
