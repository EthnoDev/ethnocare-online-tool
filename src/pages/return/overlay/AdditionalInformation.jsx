import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";

export default function AdditionalInformation() {
  const { t } = useTranslation("pages");

  return (
    <PageWrapper showBack={true} backTo="/return/overlay/product-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayAdditionalInformationReturn.title")}
        </h1>
      </div>
    </PageWrapper>
  );
}