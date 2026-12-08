import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import SelectableOption from "../../../components/SelectableOption";
import LinerInformationPopup from "../../../components/LinerInformationPopup";
import LinerImage from "../../../assets/productInfo/Liner.png";
import InfoIcon from "../../../assets/info-icon.svg";
import { getLinerSizeOptions } from "../../../data/linerSizes";

export default function ProductInformationLiner() {
  const { t } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [suspensionType, setSuspensionType] = useState("");
  const [linerMaterial, setLinerMaterial] = useState("");
  const [popupType, setPopupType] = useState(null);
  const [suspensionError, setSuspensionError] = useState(false);
  const [materialError, setMaterialError] = useState(false);
  const [linerSize, setLinerSize] = useState("");
  const [confirmAttempted, setConfirmAttempted] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleConfirm = () => {
    if (isContinuing) return;
    setConfirmAttempted(true);
    setSuspensionError(!suspensionType);
    setMaterialError(!linerMaterial);
    if (!suspensionType || !linerMaterial || !linerSize) return;
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => navigate("/return/customer-information"), 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productInformationsLinerReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("productInformationsLinerReturn.description")}
        </p>
        {/* Product Information Image */}
        <div className="mt-8 flex justify-center">
          <img
            src={LinerImage}
            alt="Liner"
            className="w-70 h-auto object-contain rounded-xl"
          />
        </div>
        <DropdownSection
          id="liner-suspension-type"
          title={t("productInformationsLinerReturn.suspensionTitle")}
          titleAccessory={
            <button
              type="button"
              onClick={() => setPopupType("suspension")}
              aria-label={t("productInformationsLinerReturn.suspensionInfo")}
              aria-haspopup="dialog"
              className="-ml-2 translate-y-px inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#090C41]"
            >
              <img src={InfoIcon} alt="" className="h-7 w-8 pointer-events-none" />
            </button>
          }
          placeholder={t("productInformationsLinerReturn.suspensionPlaceholder")}
          options={[
            { value: "Pin", label: t("productInformationsLinerReturn.pin") },
            { value: "Cushion", label: t("productInformationsLinerReturn.cushion") },
          ]}
          value={suspensionType}
          onChange={(value) => {
            setSuspensionType(value);
            setSuspensionError(false);
            setLinerSize("");
          }}
          error={suspensionError ? t("productInformationsLinerReturn.suspensionRequired") : ""}
          className="mt-8"
        />
        <DropdownSection
          id="liner-material"
          title={t("productInformationsLinerReturn.materialTitle")}
          titleAccessory={
            <button
              type="button"
              onClick={() => setPopupType("material")}
              aria-label={t("productInformationsLinerReturn.materialInfo")}
              aria-haspopup="dialog"
              className="-ml-2 translate-y-px inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-[#090C41]"
            >
              <img src={InfoIcon} alt="" className="h-7 w-8 pointer-events-none" />
            </button>
          }
          placeholder={t("productInformationsLinerReturn.materialPlaceholder")}
          options={[
            { value: "Silicone", label: t("productInformationsLinerReturn.silicone") },
            { value: "Gel", label: t("productInformationsLinerReturn.gel") },
          ]}
          value={linerMaterial}
          onChange={(value) => {
            setLinerMaterial(value);
            setMaterialError(false);
            setLinerSize("");
          }}
          error={materialError ? t("productInformationsLinerReturn.materialRequired") : ""}
          className="mt-6"
        />
        <DropdownSection
          id="liner-size"
          title={t("productInformationsLinerReturn.sizeTitle")}
          placeholder={t("productInformationsLinerReturn.sizePlaceholder")}
          options={suspensionType && linerMaterial ? getLinerSizeOptions(suspensionType, linerMaterial) : []}
          value={linerSize}
          onChange={setLinerSize}
          error={confirmAttempted && !linerSize ? t("productInformationsLinerReturn.sizeRequired") : ""}
          onRequestOpen={() => {
            setSuspensionError(!suspensionType);
            setMaterialError(!linerMaterial);
            return !!suspensionType && !!linerMaterial;
          }}
          className="mt-6"
        />
        <div className="mt-10" />
        <SelectableOption label={t("common:cta.confirm")} selected={isContinuing} onClick={handleConfirm} />
      </div>
      {popupType && (
        <LinerInformationPopup type={popupType} onClose={() => setPopupType(null)} />
      )}
    </PageWrapper>
  );
}
