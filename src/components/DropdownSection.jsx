import { useEffect, useRef, useState } from "react";

export default function DropdownSection({
  id,
  title,
  titleAccessory,
  placeholder,
  options,
  value,
  onChange,
  className,
  error,
  onRequestOpen,
}) {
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
      <div className="flex items-center gap-2">
        <label id={`${id}-label`} htmlFor={id} className="block text-left text-xl font-semibold">
          {title}
        </label>
        {titleAccessory}
      </div>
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
          } ${value ? "text-black" : "text-gray-400"}`}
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
