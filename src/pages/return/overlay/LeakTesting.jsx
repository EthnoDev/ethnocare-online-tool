import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import SelectableOption from "../../../components/SelectableOption";
import SelectableOption2 from "../../../components/SelectableOption2";
import YouTubeEmbed from "../../../components/YouTubeEmbed";
import ExclamationIcon from "../../../assets/exclamation.svg";

const defectiveAreas = ["pump", "valve", "bladder", "unknown"];

export default function LeakTesting() {
  const { t } = useTranslation(["pages", "common"]);
  const { state } = useLocation();
  const navigate = useNavigate();
  const [selectedAreas, setSelectedAreas] = useState([]);
  const [selectionError, setSelectionError] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleConfirm = () => {
    if (navigationTimerRef.current !== null) return;
    if (selectedAreas.length === 0) {
      setSelectionError(true);
      return;
    }

    setIsContinuing(true);
    const destination = selectedAreas.includes("pump")
      ? "/return/overlay/pump-maintenance"
      : "/return/overlay/additional-information";
    navigationTimerRef.current = setTimeout(() => {
      navigate(destination, {
        state: { ...state, fromLeakTesting: true, selectedAreas },
      });
    }, 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return/overlay/product-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayLeakTestingReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("overlayLeakTestingReturn.description")}
        </p>
        <YouTubeEmbed
          videoId="5hTt8cSpexo"
          title={t("overlayLeakTestingReturn.title")}
          className="mt-8"
        />
        <div className="w-full max-w-sm mx-auto mt-6">
          <div className="border border-gray-200 rounded-xl p-4 bg-gray-200/80">
            <div className="flex items-start gap-3 text-left">
              <img src={ExclamationIcon} alt="" className="shrink-0 w-5 h-5" />
              <div className="flex-1">
                <p className="text-base font-bold text-slate-900 leading-tight">
                  {t("overlayLeakTestingReturn.noticeTitle")}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-snug">
                  {t("overlayLeakTestingReturn.noticeDescription")}
                </p>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-base text-slate-500">
          {t("overlayLeakTestingReturn.selectDefectiveArea")}
        </p>
        <div className="mx-auto mt-8 grid w-full max-w-[288px] grid-cols-2 gap-4">
          {defectiveAreas.map((area) => (
            <SelectableOption2
              key={area}
              label={t(`overlayLeakTestingReturn.areas.${area}`)}
              selected={selectedAreas.includes(area)}
              onClick={() => {
                if (navigationTimerRef.current !== null) return;
                setSelectedAreas((current) =>
                  current.includes(area)
                    ? current.filter((selectedArea) => selectedArea !== area)
                    : [...current, area]
                );
                setSelectionError(false);
              }}
              widthClass="w-full"
              heightClass="min-h-10"
              className="py-2 [&>span:first-child]:shrink-0 [&>span:last-child]:whitespace-normal"
            />
          ))}
        </div>
        {selectionError && (
          <p className="mt-2 text-center text-sm text-red-600" role="alert">
            {t("overlayLeakTestingReturn.selectionRequired")}
          </p>
        )}
        <div className="mt-10" />
        <SelectableOption
          label={t("common:cta.confirm")}
          selected={isContinuing}
          onClick={handleConfirm}
        />
        <button
          type="button"
          disabled
          className="w-full py-3 rounded-md text-gray-400"
        >
          {t("common:cta.skip")}
        </button>
      </div>
    </PageWrapper>
  );
}