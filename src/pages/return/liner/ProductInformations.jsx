import { useTranslation } from "react-i18next";
import PageWrapper from "../../../components/PageWrapper";
import LinerImage from "../../../assets/productInfo/Liner.png";

export default function ProductInformationLiner() {
  const { t } = useTranslation("pages");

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
      </div>
    </PageWrapper>
  );
}
