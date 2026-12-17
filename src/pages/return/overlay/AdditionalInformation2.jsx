import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import SelectableOption from "../../../components/SelectableOption";
import valveUntouched from "../../../assets/additionalInfo/valveUntouched.png";
import valveTouched from "../../../assets/additionalInfo/valveTouched.png";

export default function AdditionalInformation2() {
  const { t } = useTranslation("pages");
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleSelect = (answer) => {
    if (navigationTimerRef.current !== null) return;
    setSelected(answer);
    navigationTimerRef.current = setTimeout(() => {
      navigate("/return/customer-information", {
        state: { ...state, componentsOutside: answer },
      });
    }, 200);
  };

  return (
    <PageWrapper showBack={true} backTo={-1} backFallback="/return/overlay/additional-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayAdditionalInformationReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("overlayAdditionalInformationReturn.componentsDescription")}
        </p>
        <div className="mt-8 flex flex-col items-center space-y-6">
          <img
            src={valveUntouched}
            alt={t("overlayAdditionalInformationReturn.valveUntouchedAlt")}
            className="block h-auto w-full max-w-xs rounded-md object-cover"
          />
          <img
            src={valveTouched}
            alt={t("overlayAdditionalInformationReturn.valveTouchedAlt")}
            className="block h-auto w-full max-w-xs rounded-md object-cover"
          />
        </div>
        <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-snug text-slate-500 italic">
          {t("overlayAdditionalInformationReturn.valveTouchedDescription")}
        </p>
        <div className="mt-6 flex items-center justify-center">
          <div className="flex-1 [&_button]:w-28">
            <SelectableOption
              compact
              label={t("overlayAdditionalInformationReturn.yes")}
              selected={selected === "yes"}
              onClick={() => handleSelect("yes")}
            />
          </div>
          <div className="flex-1 [&_button]:w-28">
            <SelectableOption
              compact
              label={t("overlayAdditionalInformationReturn.no")}
              selected={selected === "no"}
              onClick={() => handleSelect("no")}
            />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}