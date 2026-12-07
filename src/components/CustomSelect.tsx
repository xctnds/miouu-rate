import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent
} from "react";
import { CURRENCY_SYMBOLS, type CurrencyCode } from "../constants/currencies";

export interface CustomSelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id: string;
  label: string;
  value: string;
  options: readonly CustomSelectOption[];
  placeholder?: string;
  showSymbol?: boolean;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (value: string) => void;
}

export const CustomSelect = memo(function CustomSelect({
  id,
  label,
  value,
  options,
  placeholder,
  showSymbol = true,
  isOpen,
  onOpenChange,
  onChange
}: CustomSelectProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const optionRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [menuPlacement, setMenuPlacement] = useState<{
    isUp: boolean;
    isRight: boolean;
  }>({ isUp: false, isRight: false });

  const selectedOption = options.find((opt) => opt.value === value);
  const displayLabel = selectedOption ? selectedOption.label : placeholder ?? "";
  const isPlaceholder = !value;
  const listboxId = `${id}-listbox`;

  useLayoutEffect(() => {
    if (!isOpen || !triggerRef.current || !menuRef.current) {
      setMenuPlacement({ isUp: false, isRight: false });
      return;
    }

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - triggerRect.bottom;
    const spaceAbove = triggerRect.top;

    const isUp = spaceBelow < menuRect.height + 12 && spaceAbove > spaceBelow;
    const isRight = menuRect.right > window.innerWidth - 12;
    setMenuPlacement({ isUp, isRight });
  }, [isOpen]);

  useEffect(() => {
    const labelEl = document.querySelector<HTMLLabelElement>(`label[for="${id}"]`);
    if (!labelEl) {
      return;
    }
    const handleLabelClick = (event: MouseEvent) => {
      event.preventDefault();
      triggerRef.current?.focus();
      onOpenChange(true);
    };
    labelEl.addEventListener("click", handleLabelClick);
    return () => labelEl.removeEventListener("click", handleLabelClick);
  }, [id, onOpenChange]);

  const handleSelectValue = useCallback(
    (nextValue: string) => {
      if (nextValue !== value) {
        onChange(nextValue);
      }
      onOpenChange(false);
      triggerRef.current?.focus();
    },
    [onChange, onOpenChange, value]
  );

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        onOpenChange(true);
      }
      window.requestAnimationFrame(() => {
        const selectedIndex = options.findIndex((opt) => opt.value === value);
        const targetIndex = selectedIndex >= 0 ? selectedIndex : 0;
        optionRefs.current[targetIndex]?.focus();
      });
    } else if (event.key === "Escape") {
      onOpenChange(false);
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const currentIndex = optionRefs.current.indexOf(
      document.activeElement as HTMLLIElement
    );

    if (event.key === "ArrowDown") {
      event.preventDefault();
      const nextIndex = (currentIndex + 1) % options.length;
      optionRefs.current[nextIndex]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prevIndex = (currentIndex - 1 + options.length) % options.length;
      optionRefs.current[prevIndex]?.focus();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (currentIndex >= 0 && options[currentIndex]) {
        handleSelectValue(options[currentIndex].value);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      onOpenChange(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div className={`custom-select${isOpen ? " is-open" : ""}`}>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        className={`custom-select-trigger field-control${
          isPlaceholder ? " is-placeholder" : ""
        }`}
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={(event) => {
          event.stopPropagation();
          onOpenChange(!isOpen);
        }}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className="custom-select-value">{displayLabel}</span>
        <svg
          className="custom-select-chevron"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 7.5 10 12.5 15 7.5" />
        </svg>
      </button>

      <ul
        ref={menuRef}
        id={listboxId}
        className={`custom-select-menu${menuPlacement.isUp ? " is-up" : ""}${
          menuPlacement.isRight ? " is-right" : ""
        }`}
        role="listbox"
        hidden={!isOpen}
        onKeyDown={handleMenuKeyDown}
      >
        {options.map((option, index) => {
          const isSelected = option.value === value;
          const symbolKey = (
            option.value.includes("/")
              ? option.value.split("/")[0]
              : option.value
          ) as CurrencyCode;
          const symbol = showSymbol ? CURRENCY_SYMBOLS[symbolKey] : undefined;

          return (
            <li
              key={option.value}
              ref={(el) => {
                optionRefs.current[index] = el;
              }}
              className={`custom-select-option${
                isSelected ? " is-selected" : ""
              }`}
              role="option"
              data-value={option.value}
              aria-selected={isSelected}
              tabIndex={-1}
              onClick={(event) => {
                event.stopPropagation();
                handleSelectValue(option.value);
              }}
            >
              {symbol ? (
                <span className="custom-select-option-main">
                  <span className="currency-symbol-badge" aria-hidden="true">
                    {symbol}
                  </span>
                  <span className="custom-select-option-text">
                    {option.label}
                  </span>
                </span>
              ) : (
                <span className="custom-select-option-text">
                  {option.label}
                </span>
              )}
              <svg
                className="custom-select-check"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.5 10.5 8 14 15.5 6.5" />
              </svg>
            </li>
          );
        })}
      </ul>
    </div>
  );
});
