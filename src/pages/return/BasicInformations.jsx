import { useEffect, useId, useRef, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../../components/PageWrapper";
import PageTransitionWrapper from "../../components/PageTransitionWrapper";
import SelectableOption from "../../components/SelectableOption";
import XIcon from "../../assets/x.svg";
import { getWarrantyStatus } from "../../data/warranty";
import { getLinerSizingChartPath } from "../../data/sizingCharts";
const productRoutes = {
  "Overlay TT": "/return/overlay/product-information",
  "Overlay TF": "/return/overlay/product-information",
  "Underlay TT": "/return/underlay/product-information",
  "Liner TT": "/return/liner/product-information",
  "Liner TF": "/return/liner/product-information",
};
const products = Object.keys(productRoutes);
const returnReasons = [
  "airLeak", "badFit", "fabricTear", "tornHandle", "bladderBulge",
  "incorrectProduct", "orderError", "trialReturn", "other",
];
const linerReturnReasons = ["badFit", "incorrectProduct", "orderError", "trialReturn", "other"];
const underlayReturnReasons = ["badFit", "fabricTear", "incorrectProduct", "orderError", "trialReturn", "other"];
const returnReasonsByProduct = {
  "Overlay TT": returnReasons,
  "Overlay TF": returnReasons,
  "Underlay TT": underlayReturnReasons,
  "Liner TT": linerReturnReasons,
  "Liner TF": linerReturnReasons,
};
const reasonsWithAdditionalComments = ["incorrectProduct", "orderError", "trialReturn", "other"];
const fitDatePlaceholder = "MM/DD/YYYY";

const formatFitDate = (digits) =>
  [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4, 8)]
    .filter(Boolean)
    .join("/");

function CheckboxLine({ label, checked, onChange, className }) {
  const labelId = useId();

  return (
    <div className={`${className} inline-flex items-center gap-2 text-sm`}>
      <label className="inline-flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          aria-labelledby={labelId}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#090C41] peer-focus-visible:ring-offset-2 ${
            checked ? "border-[#090C41] bg-[#090C41] text-white" : "border-black bg-white"
          }`}
        >
          <svg viewBox="0 0 24 24" className={`h-3 w-3 ${checked ? "opacity-100" : "opacity-0"}`}>
            <path d="M5 12.5l4 4L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </label>
      <span id={labelId}>{label}</span>
    </div>
  );
}

function DateSection({ id, title, note, checkboxLabel, neverFitted, onNeverFittedChange, date, onDateChange, error }) {
  const dateInputRef = useRef(null);
  const displayedDate = neverFitted ? "" : date;
  const placeholder = neverFitted ? "--/--/----" : fitDatePlaceholder;

  const handleDateChange = (event) => {
    const input = event.target;
    const position = input.selectionStart;
    let digits = input.value.replace(/\D/g, "").slice(0, 8);
    let cursorDigits = Math.min(input.value.slice(0, position).replace(/\D/g, "").length, 8);
    const previousDigits = date.replace(/\D/g, "");

    if (digits === previousDigits) {
      if (event.nativeEvent.inputType === "deleteContentBackward" && cursorDigits > 0) {
        digits = digits.slice(0, cursorDigits - 1) + digits.slice(cursorDigits);
        cursorDigits -= 1;
      } else if (event.nativeEvent.inputType === "deleteContentForward" && cursorDigits < digits.length) {
        digits = digits.slice(0, cursorDigits) + digits.slice(cursorDigits + 1);
      }
    }

    onDateChange(formatFitDate(digits));
    const cursorPosition = formatFitDate(digits.slice(0, cursorDigits)).length;
    requestAnimationFrame(() => {
      if (document.activeElement === input) input.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  return (
    <section aria-labelledby={`${id}-label`}>
      <label id={`${id}-label`} htmlFor={id} className="mt-6 block text-left text-xl font-semibold">
        {title}
      </label>
      <p id={`${id}-note`} className="text-left text-sm text-slate-600">
        {note}
      </p>
      <div
        className={`mt-2 flex h-10 w-full items-center justify-center rounded-md border bg-white px-4 text-base focus-within:border-transparent focus-within:hover:border-transparent focus-within:ring-2 ${error ? "border-red-400 focus-within:ring-red-400" : "border-gray-200 hover:border-black focus-within:ring-[#090C41]"} ${neverFitted ? "cursor-not-allowed" : "cursor-text"}`}
        onClick={() => dateInputRef.current?.focus()}
      >
        <div className="relative">
          <span aria-hidden="true" className="pointer-events-none block whitespace-nowrap">
            <span className="invisible">{displayedDate}</span>
            <span className="text-gray-400">{placeholder.slice(displayedDate.length)}</span>
          </span>
          <input
            ref={dateInputRef}
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-describedby={`${id}-note${error ? ` ${id}-error` : ""}`}
            aria-invalid={!!error}
            placeholder={placeholder}
            value={displayedDate}
            disabled={neverFitted}
            onChange={handleDateChange}
            className="absolute inset-0 w-full bg-transparent text-left outline-none placeholder-transparent"
          />
        </div>
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
          {error}
        </p>
      )}
      <CheckboxLine
        className="mt-1"
        label={checkboxLabel}
        checked={neverFitted}
        onChange={onNeverFittedChange}
      />
    </section>
  );
}

function WarrantyPopup({ onClose }) {
  const { t } = useTranslation("pages");
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [onClose]);

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-10" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center z-20 pointer-events-none px-4" role="dialog" aria-modal="true" aria-labelledby="warranty-title" aria-describedby="warranty-description">
        <PageTransitionWrapper>
          <div className="bg-white p-6 rounded-xl shadow-xl relative w-full max-w-xs text-center font-sans pointer-events-auto">
            <button ref={closeRef} type="button" onClick={onClose} className="absolute top-4 right-4 w-5 h-5 cursor-pointer flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors" aria-label={t("basicInformationsReturn.warrantyClose")}>
              <img src={XIcon} alt="" className="w-5 h-5" />
            </button>
            <h2 id="warranty-title" className="text-2xl font-bold mt-3 text-slate-900">
              {t("basicInformationsReturn.warrantyTitle")}
            </h2>
            <p id="warranty-description" className="text-slate-600 text-sm leading-snug mt-3">
              <Trans
                ns="pages"
                i18nKey="basicInformationsReturn.warrantyDescription"
                components={{ bold: <strong className="font-bold" /> }}
              />
            </p>
          </div>
        </PageTransitionWrapper>
      </div>
    </>
  );
}

function DropdownSection({ id, title, placeholder, options, value, onChange, className, error, onRequestOpen }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const buttonRef = useRef(null);
  const selectedIndex = options.findIndex((option) => option.value === value);

  useEffect(() => {
    if (!isOpen) return undefined;

    const optionElements = menuRef.current.querySelectorAll('[role="option"]');
    optionElements[selectedIndex < 0 ? 0 : selectedIndex]?.focus();

    const handleOutsidePointerDown = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    const handleOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        event.preventDefault();
        event.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointerDown, true);
    document.addEventListener("click", handleOutsideClick, true);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown, true);
      document.removeEventListener("click", handleOutsideClick, true);
    };
  }, [isOpen, selectedIndex]);

  const openMenu = () => {
    if (onRequestOpen && !onRequestOpen()) return;
    setIsOpen(true);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && isOpen) {
      event.preventDefault();
      setIsOpen(false);
      buttonRef.current?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        openMenu();
        return;
      }
      const optionElements = Array.from(menuRef.current.querySelectorAll('[role="option"]'));
      const currentIndex = optionElements.indexOf(document.activeElement);
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextIndex = (currentIndex + direction + optionElements.length) % optionElements.length;
      optionElements[nextIndex]?.focus();
    } else if (isOpen && (event.key === "Home" || event.key === "End")) {
      event.preventDefault();
      const optionElements = menuRef.current.querySelectorAll('[role="option"]');
      optionElements[event.key === "Home" ? 0 : optionElements.length - 1]?.focus();
    }
  };

  return (
    <section className={className}>
      <label id={`${id}-label`} htmlFor={id} className="block text-left text-xl font-semibold">
        {title}
      </label>
      <div
        ref={menuRef}
        className="relative mt-2"
        onKeyDown={handleKeyDown}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
        }}
      >
        <button
          ref={buttonRef}
          id={id}
          type="button"
          aria-labelledby={`${id}-label ${id}-value`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? `${id}-options` : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          aria-invalid={!!error}
          onClick={() => isOpen ? setIsOpen(false) : openMenu()}
          className={`flex h-10 w-full cursor-pointer items-center justify-between rounded-md border bg-white px-4 text-left text-base outline-none focus:border-transparent focus:ring-2 ${
            error ? "border-red-400 focus:ring-red-400" : "border-gray-200 hover:border-black focus:ring-[#090C41]"
          } ${
            value ? "text-black" : "text-gray-400"
          }`}
        >
          <span id={`${id}-value`}>{selectedIndex < 0 ? placeholder : options[selectedIndex].label}</span>
          <svg
            aria-hidden="true"
            className={`h-3 w-3 text-black transition-transform ${isOpen ? "rotate-180" : ""}`}
            viewBox="0 0 12 8"
            fill="none"
          >
            <path d="m1 1 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
        {isOpen && (
          <div
            id={`${id}-options`}
            role="listbox"
            aria-labelledby={`${id}-label`}
            className="w-full rounded-b-md border-x border-b border-t-0 border-gray-300 bg-white shadow-sm"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={value === option.value}
                tabIndex={-1}
                className="block w-full cursor-pointer px-3 py-3 text-center font-sans text-black hover:font-bold focus-visible:font-bold focus-visible:outline-none"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                  buttonRef.current?.focus();
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
          {error}
        </p>
      )}
    </section>
  );
}

export default function BasicInformations() {
  const { t, i18n } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [product, setProduct] = useState("");
  const [productError, setProductError] = useState(false);
  const [reason, setReason] = useState("");
  const [reasonError, setReasonError] = useState(false);
  const [neverFitted, setNeverFitted] = useState(false);
  const [linerSizingChartUsed, setLinerSizingChartUsed] = useState(false);
  const [initialFitDate, setInitialFitDate] = useState("");
  const [failureDate, setFailureDate] = useState("");
  const [initialFitDateError, setInitialFitDateError] = useState(false);
  const [additionalComments, setAdditionalComments] = useState("");
  const [additionalCommentsError, setAdditionalCommentsError] = useState(false);
  const [warrantyPopupOpen, setWarrantyPopupOpen] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);
  const isLiner = product === "Liner TT" || product === "Liner TF";

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleConfirm = () => {
    if (isContinuing) return;
    setSaveError(false);
    const productMissing = !product;
    setProductError(productMissing);
    if (productMissing) return;

    const status = getWarrantyStatus({ product, neverFitted, fitDate: initialFitDate });
    setInitialFitDateError(status === "invalid-date");
    if (status === "invalid-date") return;

    const reasonMissing = !reason;
    setReasonError(reasonMissing);
    if (reasonMissing) return;

    const commentsMissing = reasonsWithAdditionalComments.includes(reason) && !additionalComments.trim();
    setAdditionalCommentsError(commentsMissing);
    if (commentsMissing) return;

    if (status === "out-of-warranty") {
      setWarrantyPopupOpen(true);
      return;
    }

    try {
      localStorage.setItem("return_answers", JSON.stringify({
        product,
        fit_date: neverFitted ? "N/A" : initialFitDate,
        failure_date: neverFitted ? "N/A" : failureDate,
        return_reason: reason,
        comments: reasonsWithAdditionalComments.includes(reason) ? additionalComments : "",
        ...(isLiner && { liner_sizing_used: linerSizingChartUsed ? "yes" : "no" }),
      }));
    } catch (error) {
      if (!(error instanceof DOMException) || !["SecurityError", "QuotaExceededError"].includes(error.name)) {
        throw error;
      }
      setSaveError(true);
      return;
    }
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => navigate(productRoutes[product]), 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("basicInformationsReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("basicInformationsReturn.description")}
        </p>
        <DropdownSection
          id="return-product"
          title={t("basicInformationsReturn.product")}
          placeholder={t("basicInformationsReturn.productPlaceholder")}
          options={products.map((option) => ({ value: option, label: option }))}
          value={product}
          onChange={(value) => {
            setProduct(value);
            setProductError(false);
            setInitialFitDateError(false);
            if (!returnReasonsByProduct[value].includes(reason)) {
              setReason("");
              setAdditionalCommentsError(false);
            }
          }}
          error={productError ? t("basicInformationsReturn.productRequired") : ""}
          className="mt-8"
        />
        {isLiner && (
          <CheckboxLine
            className="mt-2"
            label={
              <Trans
                ns="pages"
                i18nKey="basicInformationsReturn.linerSizingChartUsed"
                components={{
                  underline: (
                    <a
                      href={getLinerSizingChartPath(i18n.language)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer underline hover:font-bold focus-visible:font-bold"
                    />
                  ),
                }}
              />
            }
            checked={linerSizingChartUsed}
            onChange={setLinerSizingChartUsed}
          />
        )}
        <DateSection
          id="return-initial-fit-date"
          title={t("basicInformationsReturn.initialFitDate")}
          note={t("basicInformationsReturn.initialFitDateNote")}
          checkboxLabel={t("basicInformationsReturn.neverFitted")}
          neverFitted={neverFitted}
          onNeverFittedChange={(value) => {
            setNeverFitted(value);
            if (value) setInitialFitDateError(false);
          }}
          date={initialFitDate}
          onDateChange={(value) => {
            setInitialFitDate(value);
            setInitialFitDateError(false);
          }}
          error={initialFitDateError ? t("basicInformationsReturn.initialFitDateInvalid") : ""}
        />
        <DateSection
          id="return-product-failure-date"
          title={t("basicInformationsReturn.productFailureDate")}
          note={t("basicInformationsReturn.initialFitDateNote")}
          checkboxLabel={t("basicInformationsReturn.neverFitted")}
          neverFitted={neverFitted}
          onNeverFittedChange={(value) => {
            setNeverFitted(value);
            if (value) setInitialFitDateError(false);
          }}
          date={failureDate}
          onDateChange={setFailureDate}
        />
        <DropdownSection
          id="return-reason"
          title={t("basicInformationsReturn.reason")}
          placeholder={t("basicInformationsReturn.reasonPlaceholder")}
          options={(returnReasonsByProduct[product] || []).map((option) => ({
            value: option,
            label: t(`basicInformationsReturn.returnReasons.${option}`),
          }))}
          value={reason}
          onChange={(value) => {
            setReason(value);
            setReasonError(false);
            setAdditionalCommentsError(false);
          }}
          error={reasonError ? t("basicInformationsReturn.reasonRequired") : ""}
          onRequestOpen={() => {
            if (!product) {
              setProductError(true);
              return false;
            }
            return true;
          }}
          className="mt-6"
        />
        {reasonsWithAdditionalComments.includes(reason) && (
          <section className="mt-4">
            <h2 id="return-additional-comments-label" className="text-left text-xl font-semibold">
              {t("basicInformationsReturn.additionalComments")}
            </h2>
            <p id="return-additional-comments-description" className="text-left text-sm text-slate-600">
              {t("basicInformationsReturn.additionalCommentsDescription")}
            </p>
            <textarea
              id="return-additional-comments"
              name="additionalComments"
              rows={5}
              aria-labelledby="return-additional-comments-label"
              aria-describedby={`return-additional-comments-description${additionalCommentsError ? " return-additional-comments-error" : ""}`}
              aria-required="true"
              aria-invalid={additionalCommentsError}
              placeholder={t("basicInformationsReturn.additionalCommentsPlaceholder")}
              value={additionalComments}
              onChange={(event) => {
                setAdditionalComments(event.target.value);
                if (event.target.value.trim()) setAdditionalCommentsError(false);
              }}
              className={`mt-2 block w-full rounded-md border bg-white px-4 py-3 text-base outline-none placeholder-gray-400 focus:border-transparent focus:ring-2 ${
                additionalCommentsError ? "border-red-400 focus:ring-red-400" : "border-gray-200 hover:border-black focus:ring-[#090C41]"
              }`}
            />
            {additionalCommentsError && (
              <p id="return-additional-comments-error" className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
                {t("basicInformationsReturn.additionalCommentsRequired")}
              </p>
            )}
          </section>
        )}
        <div className="mt-10" />
        <SelectableOption label={t("common:cta.confirm")} selected={isContinuing} onClick={handleConfirm} />
        {saveError && (
          <p className="mt-2 text-center text-sm text-red-600 font-sans" role="alert">
            {t("basicInformationsReturn.saveError")}
          </p>
        )}
      </div>
      {warrantyPopupOpen && <WarrantyPopup onClose={() => setWarrantyPopupOpen(false)} />}
    </PageWrapper>
  );
}
