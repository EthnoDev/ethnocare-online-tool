import { useState } from "react";
import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/PageWrapper";

function SelectionCircle({ checked, onSelect, label }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      aria-label={label}
      onClick={onSelect}
      className={`grid h-5 w-5 shrink-0 cursor-pointer place-items-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090C41] focus-visible:ring-offset-2 ${
        checked ? "border-[#090C41] bg-[#090C41] text-white" : "border-black bg-white"
      }`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className={`h-3 w-3 ${checked ? "opacity-100" : "opacity-0"}`}>
        <path d="M5 12.5l4 4L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export default function ReturnOptions() {
  const { t } = useTranslation("pages");
  const [selected, setSelected] = useState("replacement");
  const [otherOpen, setOtherOpen] = useState(false);
  const [otherChoice, setOtherChoice] = useState("refund");
  const isOtherSelected = selected === "other";

  const selectOther = (choice) => {
    setOtherChoice(choice);
    setSelected("other");
  };

  return (
    <PageWrapper showBack={true} backTo="/return/customer-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("returnOptions.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("returnOptions.description")}
        </p>
        <div className="mt-8" role="radiogroup" aria-label={t("returnOptions.title")}>
          <section className="text-left">
            <div className="flex items-center gap-2">
              <SelectionCircle
                checked={selected === "replacement"}
                onSelect={() => setSelected("replacement")}
                label={t("returnOptions.productReplacement")}
              />
              <span className="text-xl font-semibold text-slate-900">
                {t("returnOptions.productReplacement")}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {t("returnOptions.productReplacementDescription")}
            </p>
          </section>
          <section className="mt-6 -mx-4 rounded-md border border-gray-200 bg-white px-4 py-3 text-left">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SelectionCircle
                  checked={isOtherSelected}
                  onSelect={() => {
                    setSelected("other");
                    setOtherOpen(true);
                  }}
                  label={t("returnOptions.otherOption")}
                />
                <span className={`text-xl font-semibold ${isOtherSelected ? "text-slate-900" : "text-gray-400"}`}>
                  {t("returnOptions.otherOption")}
                </span>
              </div>
              <button
                type="button"
                aria-expanded={otherOpen}
                aria-controls="return-other-options"
                aria-label={t("returnOptions.otherOptionDescription")}
                onClick={() => setOtherOpen((open) => !open)}
                className="grid h-8 w-8 -mr-2 shrink-0 cursor-pointer place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#090C41]"
              >
                <svg aria-hidden="true" className={`h-3 w-3 text-black transition-transform ${otherOpen ? "rotate-180" : ""}`} viewBox="0 0 12 8" fill="none">
                  <path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </button>
            </div>
            <p className={`mt-1 text-sm ${isOtherSelected ? "text-slate-600" : "text-gray-400"}`}>
              {t("returnOptions.otherOptionDescription")}
            </p>
            {otherOpen && (
              <div id="return-other-options" className="mt-4 space-y-4 pl-8">
                <div>
                  <div className="flex items-center gap-2">
                    <SelectionCircle
                      checked={isOtherSelected && otherChoice === "refund"}
                      onSelect={() => selectOther("refund")}
                      label={t("returnOptions.refund")}
                    />
                    <span className="text-lg font-semibold text-slate-900">
                      {t("returnOptions.refund")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {t("returnOptions.refundNote")}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <SelectionCircle
                      checked={isOtherSelected && otherChoice === "otherRequest"}
                      onSelect={() => selectOther("otherRequest")}
                      label={t("returnOptions.otherRequest")}
                    />
                    <span className="text-lg font-semibold text-slate-900">
                      {t("returnOptions.otherRequest")}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    {t("returnOptions.otherRequestDescription")}
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </PageWrapper>
  );
}
