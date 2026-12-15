import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import PageWrapper from "../../../components/PageWrapper";
import DropdownSection from "../../../components/DropdownSection";
import SelectableOption from "../../../components/SelectableOption";
import OverlayImage from "../../../assets/productInfo/Overlay.png";

const overlaySizes = {
  OV: [
    "23-XSH-R", "23-XSH-L", "28-XSH-R", "28-XSH-L", "35-XSH-R", "35-XSH-L",
    "23-SH-R", "23-SH-L", "23-LG-R", "23-LG-L", "28-SH-R", "28-SH-L",
    "28-LG-R", "28-LG-L", "35-SH-R", "35-SH-L", "35-LG-R", "35-LG-L",
  ],
  OVTF: [
    "PIN-SH-32", "PIN-SH-38", "PIN-SH-40", "PIN-SH-44", "PIN-SH-48", "PIN-SH-52",
    "PIN-LG-32", "PIN-LG-38", "PIN-LG-40", "PIN-LG-44", "PIN-LG-48", "PIN-LG-52",
    "PIN-XL-32", "PIN-XL-38", "PIN-XL-40", "PIN-XL-44", "PIN-XL-48", "PIN-XL-52",
    "VAC-SH-32", "VAC-SH-38", "VAC-SH-40", "VAC-SH-44", "VAC-SH-48", "VAC-SH-52",
    "VAC-LG-32", "VAC-LG-38", "VAC-LG-40", "VAC-LG-44", "VAC-LG-48", "VAC-LG-52",
  ],
};

const reasonRoutes = new Map([
  ["badFit", "/return/overlay/identify-problem"],
  ["airLeak", "/return/overlay/leak-testing"],
  ["fabricTear", "/return/overlay/additional-information"],
  ["tornHandle", "/return/overlay/additional-information"],
  ["bladderBulge", "/return/overlay/additional-information"],
  ["trialReturn", "/return/overlay/additional-information"],
  ["other", "/return/overlay/additional-information"],
  ["incorrectProduct", "/return/customer-information"],
  ["orderError", "/return/customer-information"],
]);

export default function ProductInformationOverlay() {
  const { t } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [productVersion, setProductVersion] = useState("");
  const [productVersionError, setProductVersionError] = useState(false);
  const [overlaySize, setOverlaySize] = useState("");
  const [overlayLotNumber, setOverlayLotNumber] = useState({ year: "", month: "", day: "" });
  const [confirmAttempted, setConfirmAttempted] = useState(false);
  const [reasonError, setReasonError] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);
  const lotNumberPrefix = { OV: "OV", OVTF: "OV(TF)" }[productVersion] || "";
  const lotNumberIncomplete = confirmAttempted && Object.values(overlayLotNumber).some((part) => !part);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const handleConfirm = () => {
    if (isContinuing) return;
    setConfirmAttempted(true);
    setProductVersionError(!productVersion);
    setReasonError(false);
    if (!productVersion || !overlaySize || Object.values(overlayLotNumber).some((part) => !part)) return;

    let answers;
    try {
      answers = JSON.parse(localStorage.getItem("return_answers"));
    } catch (error) {
      if (!(error instanceof SyntaxError) && !(error instanceof DOMException && error.name === "SecurityError")) throw error;
      setReasonError(true);
      return;
    }
    const destination = answers?.product === "Overlay" ? reasonRoutes.get(answers.return_reason) : undefined;
    if (!destination) {
      setReasonError(true);
      return;
    }
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => navigate(destination), 200);
  };

  return (
    <PageWrapper showBack={true} backTo="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("productInformationsOverlayReturn.title")}
        </h1>
        <p className="mt-3 text-center text-base text-slate-500">
          {t("productInformationsOverlayReturn.description")}
        </p>
        {/* Product Information Image */}
        <div className="mt-8 flex justify-center">
          <img
            src={OverlayImage}
            alt="Overlay"
            className="w-70 h-auto object-contain rounded-xl"
          />
        </div>
        <DropdownSection
          id="overlay-product-version"
          title={t("productInformationsOverlayReturn.versionTitle")}
          placeholder={t("productInformationsOverlayReturn.versionPlaceholder")}
          options={[
            { value: "OV", label: t("productInformationsOverlayReturn.transtibial") },
            { value: "OVTF", label: t("productInformationsOverlayReturn.transfemoral") },
          ]}
          value={productVersion}
          onChange={(value) => {
            setProductVersion(value);
            setProductVersionError(false);
            setOverlaySize("");
            setOverlayLotNumber({ year: "", month: "", day: "" });
          }}
          error={productVersionError ? t("productInformationsOverlayReturn.versionRequired") : ""}
          className="mt-8"
        />
        <DropdownSection
          id="overlay-size"
          title={t("productInformationsOverlayReturn.sizeTitle")}
          placeholder={t("productInformationsOverlayReturn.sizePlaceholder")}
          options={(overlaySizes[productVersion] || []).map((size) => {
            const prefix = productVersion === "OVTF" ? "OVTF-" : "OV";
            return {
              value: `${prefix}${size}`,
              label: `${prefix}${size}`,
            };
          })}
          value={overlaySize}
          onChange={setOverlaySize}
          error={confirmAttempted && !overlaySize ? t("productInformationsOverlayReturn.sizeRequired") : ""}
          onRequestOpen={() => {
            if (!productVersion) {
              setProductVersionError(true);
              return false;
            }
            return true;
          }}
          className="mt-6"
        />
        <fieldset className="mt-6">
          <legend className="block text-left text-xl font-semibold">
            {t("productInformationsOverlayReturn.lotNumberTitle")}
          </legend>
          <div className="mt-2 flex items-center gap-2 text-base">
            {productVersion && (
              <span className="font-semibold">{lotNumberPrefix}-</span>
            )}
            {["year", "month", "day"].map((part, index) => (
              <div key={part} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">-</span>}
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  aria-label={t(`productInformationsOverlayReturn.lotNumberParts.${part}`)}
                  aria-invalid={confirmAttempted && !overlayLotNumber[part]}
                  aria-describedby={confirmAttempted && !overlayLotNumber[part] ? "overlay-lot-number-error" : undefined}
                  value={overlayLotNumber[part]}
                  readOnly={!productVersion}
                  onFocus={() => {
                    if (!productVersion) setProductVersionError(true);
                  }}
                  onChange={(event) => {
                    const digits = event.target.value.replace(/\D/g, "").slice(0, 2);
                    setOverlayLotNumber((current) => ({ ...current, [part]: digits }));
                  }}
                  className={`h-10 w-14 rounded-md border bg-white px-2 text-center outline-none focus:border-transparent focus:ring-2 ${
                    confirmAttempted && !overlayLotNumber[part]
                      ? "border-red-400 focus:ring-red-400"
                      : "border-gray-200 hover:border-black focus:ring-[#090C41]"
                  }`}
                />
              </div>
            ))}
          </div>
          {lotNumberIncomplete && (
            <p id="overlay-lot-number-error" className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
              {t("productInformationsOverlayReturn.lotNumberRequired")}
            </p>
          )}
        </fieldset>
        <div className="mt-10" />
        <SelectableOption label={t("common:cta.confirm")} selected={isContinuing} onClick={handleConfirm} />
        {reasonError && (
          <p className="mt-2 text-center text-sm text-red-600" role="alert">
            {t("productInformationsOverlayReturn.reasonUnavailable")}{" "}
            <Link to="/return/basic-information" className="underline">
              {t("productInformationsOverlayReturn.returnToBasicInformation")}
            </Link>
          </p>
        )}
      </div>
    </PageWrapper>
  );
}
