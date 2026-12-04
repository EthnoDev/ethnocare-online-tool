import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import OverlayImage from "../../../assets/productInfo/Overlay.png";

const overlaySizes = {
  OV: [
    "23-XSH-R", "23-XSH-L", "28-XSH-R", "28-XSH-L", "35-XSH-R", "35-XSH-L",
    "23-SH-R", "23-SH-L", "23-LG-R", "23-LG-L", "28-SH-R", "28-SH-L",
    "28-LG-R", "28-LG-L", "35-SH-R", "35-SH-L", "35-LG-R", "35-LG-L",
  ],
  OVTF: [
    "PIN-SH-32", "PIN-SH-38", "PIN-SH-40", "PIN-SH-44", "PIN-SH-48", "PIN-SH-52",
    "PIN-LG-32", "PIN-LG-38", "PIN-LG-40", "PIN-LG-44", "PIN-LG-48", "PIN-LG-52",
    "PIN-XL-32", "PIN-XL-38", "PIN-XL-40", "PIN-XL-44", "PIN-XL-48", "PIN-XL-52",
    "VAC-SH-32", "VAC-SH-38", "VAC-SH-40", "VAC-SH-44", "VAC-SH-48", "VAC-SH-52",
    "VAC-LG-32", "VAC-LG-38", "VAC-LG-40", "VAC-LG-44", "VAC-LG-48", "VAC-LG-52",
  ],
};

export default function ProductInformationOverlay() {
  const { t } = useTranslation("pages");
  const [productVersion, setProductVersion] = useState("");
  const [productVersionError, setProductVersionError] = useState(false);
  const [overlaySize, setOverlaySize] = useState("");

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
          onChange={(value) => {
            setProductVersion(value);
            setProductVersionError(false);
            setOverlaySize("");
          }}
          error={productVersionError ? t("productInformationsOverlayReturn.versionRequired") : ""}
          className="mt-8"
        />
        <DropdownSection
          id="overlay-size"
          title={t("productInformationsOverlayReturn.sizeTitle")}
          placeholder={t("productInformationsOverlayReturn.sizePlaceholder")}
          options={(overlaySizes[productVersion] || []).map((size) => {
            const prefix = productVersion === "OVTF" ? "OVTF-" : "OV";
            return {
              value: `${prefix}${size}`,
              label: `${prefix}${size}`,
            };
          })}
          value={overlaySize}
          onChange={setOverlaySize}
          onRequestOpen={() => {
            if (!productVersion) {
              setProductVersionError(true);
              return false;
            }
            return true;
          }}
          className="mt-6"
        />
      </div>
    </PageWrapper>
  );
}
