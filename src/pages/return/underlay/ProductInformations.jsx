import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import SelectableOption from "../../../components/SelectableOption";
import UnderlayDesignPopup from "../../../components/UnderlayDesignPopup";
import UnderlayImage from "../../../assets/productInfo/Underlay.png";
import InfoIcon from "../../../assets/info-icon.svg";

const underlaySizes = {
  Open: [
    "23-SH", "23-MD", "23-LG", "23-XL",
    "28-SH", "28-MD", "28-LG", "28-XL",
    "35-SH", "35-MD", "35-LG", "35-XL",
  ],
  Closed: ["23-SH", "23-LG", "28-SH", "28-LG", "35-SH", "35-LG"],
};

export default function ProductInformationUnderlay() {
  const { t } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [productDesign, setProductDesign] = useState("");
  const [designPopupOpen, setDesignPopupOpen] = useState(false);
  const [productDesignError, setProductDesignError] = useState(false);
  const [underlaySize, setUnderlaySize] = useState("");
  const [confirmAttempted, setConfirmAttempted] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleConfirm = () => {
    if (isContinuing) return;
    setConfirmAttempted(true);
    setProductDesignError(!productDesign);
    if (!productDesign || !underlaySize) return;
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => navigate("/return/customer-information"), 200);
  };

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
          onChange={(value) => {
            setProductDesign(value);
            setProductDesignError(false);
            setUnderlaySize("");
          }}
          error={productDesignError ? t("productInformationsUnderlayReturn.designRequired") : ""}
          className="mt-8"
        />
        <DropdownSection
          id="underlay-size"
          title={t("productInformationsUnderlayReturn.sizeTitle")}
          placeholder={t("productInformationsUnderlayReturn.sizePlaceholder")}
          options={(underlaySizes[productDesign] || []).map((size) => {
            const code = `UDTT-${size}${productDesign === "Closed" ? "-C" : ""}`;
            return { value: code, label: code };
          })}
          value={underlaySize}
          onChange={setUnderlaySize}
          error={confirmAttempted && !underlaySize ? t("productInformationsUnderlayReturn.sizeRequired") : ""}
          onRequestOpen={() => {
            if (!productDesign) {
              setProductDesignError(true);
              return false;
            }
            return true;
          }}
          className="mt-6"
        />
        <div className="mt-10" />
        <SelectableOption label={t("common:cta.confirm")} selected={isContinuing} onClick={handleConfirm} />
      </div>
      {designPopupOpen && (
        <UnderlayDesignPopup onClose={() => setDesignPopupOpen(false)} />
      )}
    </PageWrapper>
  );
}
