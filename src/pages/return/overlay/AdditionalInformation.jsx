import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import SelectableOption from "../../../components/SelectableOption";
import noCells from "../../../assets/additionalInfo/noCells.png";
import cellsOutside from "../../../assets/additionalInfo/cellsOutside.png";

export default function AdditionalInformation() {
  const { t } = useTranslation("pages");
  const { state } = useLocation();
  const [selected, setSelected] = useState(null);

  return (
    <PageWrapper
      showBack={true}
      backTo={state?.fromIdentifyProblem ? -1 : "/return/overlay/product-information"}
      backFallback="/return/overlay/product-information"
    >
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayAdditionalInformationReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("overlayAdditionalInformationReturn.description")}
        </p>
        <div className="mt-8 flex flex-col items-center space-y-6">
          <img
            src={noCells}
            alt={t("overlayAdditionalInformationReturn.noCellsAlt")}
            className="block h-auto w-full max-w-xs rounded-md object-cover"
          />
          <img
            src={cellsOutside}
            alt={t("overlayAdditionalInformationReturn.cellsOutsideAlt")}
            className="block h-auto w-full max-w-xs rounded-md object-cover"
          />
        </div>
        <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-snug text-slate-500 italic">
          {t("overlayAdditionalInformationReturn.cellsOutsideDescription")}
        </p>
        <div className="mt-6 flex items-center justify-center">
          <div className="flex-1 [&_button]:w-28">
            <SelectableOption
              compact
              label={t("overlayAdditionalInformationReturn.yes")}
              selected={selected === "yes"}
              onClick={() => setSelected("yes")}
            />
          </div>
          <div className="flex-1 [&_button]:w-28">
            <SelectableOption
              compact
              label={t("overlayAdditionalInformationReturn.no")}
              selected={selected === "no"}
              onClick={() => setSelected("no")}
            />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}