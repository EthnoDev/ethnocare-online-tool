import { useTranslation } from "react-i18next";
import LeafIcon from "../assets/leaf.svg";

export default function LinerAvailabilityNotice() {
  const { t } = useTranslation("common");

  return (
    <p className="w-full max-w-70 rounded-lg border border-red-200 bg-white px-2 py-2.5 text-center text-sm font-semibold text-red-700">
      <img src={LeafIcon} alt="" aria-hidden="true" className="relative -top-0.5 mr-2 inline-block h-4 w-4 align-middle" />
      {t("products.linerAvailability")}
    </p>
  );
}
