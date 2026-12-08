import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/PageWrapper";

export default function CustomerInformations() {
  const { t } = useTranslation("pages");

  return (
    <PageWrapper showBack={true} backTo={-1} backFallback="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("customerInformationsReturn.title")}
        </h1>
      </div>
    </PageWrapper>
  );
}