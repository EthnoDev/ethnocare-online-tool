import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import SelectableOption from "../../../components/SelectableOption";
import SelectableOption2 from "../../../components/SelectableOption2";

const problems = ["pressurePoints", "rotates", "slidesUp", "slidesDown", "tooLong", "tooShort"];

export default function IdentifyProblem() {
  const { t } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [selectionError, setSelectionError] = useState(false);
  const [continuingWithSelection, setContinuingWithSelection] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const continueToAdditionalInformation = (skip) => {
    if (navigationTimerRef.current !== null) return;
    if (!skip && selectedProblems.length === 0) {
      setSelectionError(true);
      return;
    }

    setContinuingWithSelection(!skip);
    navigationTimerRef.current = setTimeout(() => {
      navigate("/return/overlay/additional-information", {
        state: { fromIdentifyProblem: true, selectedProblems: skip ? [] : selectedProblems },
      });
    }, 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return/overlay/product-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("overlayIdentifyProblemReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("overlayIdentifyProblemReturn.description")}
          <br />
          {t("overlayIdentifyProblemReturn.multipleOptions")}
        </p>
        <div className="mx-auto mt-8 flex w-full max-w-[240px] flex-col gap-6">
          {problems.map((problem) => (
            <SelectableOption2
              key={problem}
              label={t(`overlayIdentifyProblemReturn.options.${problem}`)}
              selected={selectedProblems.includes(problem)}
              onClick={() => {
                setSelectedProblems((current) =>
                  current.includes(problem)
                    ? current.filter((value) => value !== problem)
                    : [...current, problem]
                );
                setSelectionError(false);
              }}
              widthClass="w-full"
              heightClass="min-h-10"
              className="py-2 text-center [&>span:first-child]:shrink-0 [&>span:last-child]:whitespace-normal [&>span:last-child]:text-base"
            />
          ))}
        </div>
        {selectionError && (
          <p className="mt-2 text-center text-sm text-red-600" role="alert">
            {t("overlayIdentifyProblemReturn.selectionRequired")}
          </p>
        )}
        <div className="mt-10" />
        <SelectableOption
          label={t("common:cta.confirm")}
          selected={continuingWithSelection}
          onClick={() => continueToAdditionalInformation(false)}
        />
        <button
          type="button"
          onClick={() => continueToAdditionalInformation(true)}
          className="w-full py-3 rounded-md text-gray-400 hover:text-gray-600 transition cursor-pointer"
        >
          {t("overlayIdentifyProblemReturn.unknownSkip")}
        </button>
      </div>
    </PageWrapper>
  );
}