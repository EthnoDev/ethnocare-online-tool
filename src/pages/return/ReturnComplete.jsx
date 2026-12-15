import { useTranslation } from "react-i18next";
import PageWrapper from "../../components/PageWrapper";
import SelectableOption from "../../components/SelectableOption";
import imageLogo from "../../assets/image-logo.svg";

export default function ReturnComplete() {
  const { t } = useTranslation(["pages", "common"]);

  return (
    <PageWrapper showBack={true} backTo="/return/options">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-slate-900 leading-tight">
          <svg aria-hidden="true" viewBox="3 5 18 14" className="mr-2 inline-block h-[23px] w-[30px] align-baseline">
            <path d="M5 12.5l4 4L19 7.5" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t("returnComplete.title")}
        </h1>
        <p className="mt-3 text-center text-lg text-slate-900">
          {t("returnComplete.addressIntroduction")}
          <span className="mt-2 block underline">
            {t("returnComplete.addressLine1")}
            <br />
            {t("returnComplete.addressLine2")}
          </span>
        </p>
        <section className="mt-8" aria-labelledby="return-complete-comments-label">
          <h2 id="return-complete-comments-label" className="text-left text-xl font-semibold">
            {t("returnComplete.commentsTitle")}
          </h2>
          <textarea
            id="return-complete-comments"
            name="comments"
            aria-labelledby="return-complete-comments-label"
            placeholder={t("common:contactForm.placeholderMessage")}
            rows={5}
            className="mt-2 block w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder-gray-400 hover:border-black focus:border-transparent focus:ring-2 focus:ring-[#090C41]"
          />
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              className="group ml-2 inline-flex cursor-pointer items-center gap-2 text-base text-[#9C9C9C] hover:text-black active:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              <span
                aria-hidden="true"
                className="h-[21px] w-[17px] shrink-0 bg-current group-active:drop-shadow-[0_0_1px_currentColor]"
                style={{
                  maskImage: `url("${imageLogo}")`,
                  maskRepeat: "no-repeat",
                  maskSize: "contain",
                  WebkitMaskImage: `url("${imageLogo}")`,
                  WebkitMaskRepeat: "no-repeat",
                  WebkitMaskSize: "contain",
                }}
              />
              {t("returnComplete.uploadPhoto")}
            </button>
            <div>
              <SelectableOption label={t("common:contactForm.buttonSend")} compact disabled />
            </div>
          </div>
        </section>
      </div>
    </PageWrapper>
  );
}