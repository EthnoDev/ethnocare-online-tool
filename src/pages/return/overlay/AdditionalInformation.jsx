import { useTranslation } from "react-i18next";
import { useLocation } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";

export default function AdditionalInformation() {
  const { t } = useTranslation("pages");
  const { state } = useLocation();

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
      </div>
    </PageWrapper>
  );
}