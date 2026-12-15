import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/PageWrapper";

export default function ReturnComplete() {
  const { t } = useTranslation("pages");

  return (
    <PageWrapper showBack={true} backTo="/return/options">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          <svg aria-hidden="true" viewBox="3 5 18 14" className="mr-2 inline-block h-[23px] w-[30px] align-baseline">
            <path d="M5 12.5l4 4L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t("returnComplete.title")}
        </h1>
      </div>
    </PageWrapper>
  );
}