import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import LinerSuspensionPopup from "../../../components/LinerSuspensionPopup";
import LinerImage from "../../../assets/productInfo/Liner.png";
import InfoIcon from "../../../assets/info-icon.svg";

export default function ProductInformationLiner() {
  const { t } = useTranslation("pages");
  const [suspensionType, setSuspensionType] = useState("");
  const [suspensionPopupOpen, setSuspensionPopupOpen] = useState(false);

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
              onClick={() => setSuspensionPopupOpen(true)}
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
          onChange={setSuspensionType}
          className="mt-8"
        />
      </div>
      {suspensionPopupOpen && (
        <LinerSuspensionPopup onClose={() => setSuspensionPopupOpen(false)} />
      )}
    </PageWrapper>
  );
}
