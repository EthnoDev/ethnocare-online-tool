import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import SelectableOption from "../../../components/SelectableOption";
import YouTubeEmbed from "../../../components/YouTubeEmbed";

export default function PumpMaintenance() {
  const { t } = useTranslation("pages");
  const { state } = useLocation();
  const navigate = useNavigate();
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleContinue = () => {
    if (navigationTimerRef.current !== null) return;
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => {
      navigate("/return/overlay/additional-information", {
        state: { ...state, fromPumpMaintenance: true },
      });
    }, 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return/overlay/leak-testing">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayPumpMaintenanceReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("overlayPumpMaintenanceReturn.description")}
        </p>
        <YouTubeEmbed
          videoId="QJkSbQq2Khk"
          title={t("overlayPumpMaintenanceReturn.title")}
          className="mt-8"
        />
        <p className="mt-4 text-center text-base text-slate-900">
          {t("overlayPumpMaintenanceReturn.instructions")}
        </p>
        <div className="mx-auto mt-10 w-full max-w-xs">
          <SelectableOption
            label={t("overlayPumpMaintenanceReturn.continueReturn")}
            fullWidth
            selected={isContinuing}
            onClick={handleContinue}
          />
        </div>
      </div>
    </PageWrapper>
  );
}