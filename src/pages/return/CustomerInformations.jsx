import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import PageWrapper from "../../components/PageWrapper";
import SelectableOption from "../../components/SelectableOption";

// Letters (any language), spaces and common name punctuation (e.g. "St. John's", "Guinea-Bissau")
const lettersOnly = (value) => value.replace(/[^\p{L}\s'’.-]/gu, "");
const digitsOnly = (value) => value.replace(/\D/g, "");

const addressFields = [
  { key: "addressLine", autoComplete: "address-line1" },
  { key: "city", autoComplete: "address-level2", sanitize: lettersOnly },
  { key: "stateProvinceRegion", autoComplete: "address-level1", sanitize: lettersOnly },
  { key: "zipCode", autoComplete: "postal-code" },
  { key: "country", autoComplete: "country-name", sanitize: lettersOnly },
];

const contactFields = [
  { key: "email", type: "email", autoComplete: "email", placeholderKey: "emailPlaceholder" },
  { key: "phoneNumber", type: "tel", autoComplete: "tel", placeholderKey: "phoneNumber", sanitize: digitsOnly, inputMode: "numeric" },
];

const inputClassName = (hasError) =>
  `block h-10 w-full rounded-md border bg-white px-4 text-base outline-none placeholder-gray-400 focus:border-transparent focus:ring-2 ${
    hasError ? "border-red-400 focus:ring-red-400" : "border-gray-200 hover:border-black focus:ring-[#090C41]"
  }`;

export default function CustomerInformations() {
  const { t } = useTranslation(["pages", "common"]);
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    addressLine: "",
    city: "",
    stateProvinceRegion: "",
    zipCode: "",
    country: "",
  });
  const [contact, setContact] = useState({ email: "", phoneNumber: "" });
  const [confirmAttempted, setConfirmAttempted] = useState(false);
  const [isContinuing, setIsContinuing] = useState(false);
  const navigationTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(navigationTimerRef.current), []);

  const isMissing = (value) => !value.trim();
  const showError = (value) => confirmAttempted && isMissing(value);
  const emailInvalid = !isMissing(contact.email) && !contact.email.includes("@");
  const hasMissingFields = [...Object.values(address), ...Object.values(contact)].some(isMissing);

  const contactErrorMessage = (key) => {
    if (!confirmAttempted) return "";
    if (isMissing(contact[key])) return t(`customerInformationsReturn.${key}Required`);
    if (key === "email" && emailInvalid) return t("common:contactForm.errorEmailInvalid");
    return "";
  };

  const handleConfirm = () => {
    if (isContinuing) return;
    setConfirmAttempted(true);
    if (hasMissingFields || emailInvalid) return;
    setIsContinuing(true);
    navigationTimerRef.current = setTimeout(() => navigate("/return/options"), 200);
  };

  return (
    <PageWrapper showBack={true} backTo={-1} backFallback="/return/basic-information">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          {t("customerInformationsReturn.title")}
        </h1>
        <section className="mt-8" aria-labelledby="customer-address-label">
          <h2 id="customer-address-label" className="text-left text-xl font-semibold">
            {t("customerInformationsReturn.customerAddress")}
          </h2>
          <div className="mt-2 space-y-3">
            {addressFields.map(({ key, autoComplete, sanitize }) => (
              <div key={key}>
                <input
                  id={`customer-address-${key}`}
                  type="text"
                  autoComplete={autoComplete}
                  aria-label={t(`customerInformationsReturn.${key}`)}
                  placeholder={t(`customerInformationsReturn.${key}`)}
                  value={address[key]}
                  onChange={(event) => {
                    const value = sanitize ? sanitize(event.target.value) : event.target.value;
                    setAddress((prev) => ({ ...prev, [key]: value }));
                  }}
                  aria-invalid={showError(address[key])}
                  aria-describedby={showError(address[key]) ? `customer-address-${key}-error` : undefined}
                  className={inputClassName(showError(address[key]))}
                />
                {showError(address[key]) && (
                  <p id={`customer-address-${key}-error`} className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
                    {t(`customerInformationsReturn.${key}Required`)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
        <section className="mt-6" aria-labelledby="customer-contact-label">
          <h2 id="customer-contact-label" className="text-left text-xl font-semibold">
            {t("customerInformationsReturn.contactInformation")}
          </h2>
          <div className="mt-2 space-y-3">
            {contactFields.map(({ key, type, autoComplete, placeholderKey, sanitize, inputMode }) => (
              <div key={key}>
                <input
                  id={`customer-contact-${key}`}
                  type={type}
                  inputMode={inputMode}
                  autoComplete={autoComplete}
                  aria-label={t(`customerInformationsReturn.${key}`)}
                  placeholder={t(`customerInformationsReturn.${placeholderKey}`)}
                  value={contact[key]}
                  onChange={(event) => {
                    const value = sanitize ? sanitize(event.target.value) : event.target.value;
                    setContact((prev) => ({ ...prev, [key]: value }));
                  }}
                  aria-invalid={!!contactErrorMessage(key)}
                  aria-describedby={contactErrorMessage(key) ? `customer-contact-${key}-error` : undefined}
                  className={inputClassName(!!contactErrorMessage(key))}
                />
                {contactErrorMessage(key) && (
                  <p id={`customer-contact-${key}-error`} className="mt-2 text-left text-sm text-red-600 font-sans" role="alert" aria-live="polite">
                    {contactErrorMessage(key)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
        <div className="mt-10" />
        <SelectableOption label={t("common:cta.confirm")} selected={isContinuing} onClick={handleConfirm} />
      </div>
    </PageWrapper>
  );
}