import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent
} from "react";
import {
  FROM_CURRENCIES,
  QUICK_PAIRS,
  TO_CURRENCIES,
  type CurrencyCode
} from "../constants/currencies";
import type { ActiveRate, RatePhase } from "../hooks/useExchangeRate";
import {
  currencyFormatter,
  parseAmountExpression,
  sanitizeAmountInput
} from "../utils/parseAmount";
import { CustomSelect, type CustomSelectOption } from "./CustomSelect";
import { QuickPicksPanel } from "./QuickPicksPanel";

interface ConverterCardProps {
  from: CurrencyCode;
  to: CurrencyCode;
  activeRate: ActiveRate | null;
  ratePhase: RatePhase;
  onFromChange: (from: CurrencyCode) => void;
  onToChange: (to: CurrencyCode) => void;
  onSelectPair: (from: CurrencyCode, to: CurrencyCode) => void;
  onSwapCurrencies: () => void;
}

type SelectId = "quick" | "from" | "to" | null;

const QUICK_SELECT_OPTIONS: readonly CustomSelectOption[] = QUICK_PAIRS.map(
  (pair) => ({
    value: `${pair.from}/${pair.to}`,
    label: pair.selectLabel
  })
);

export function ConverterCard({
  from,
  to,
  activeRate,
  ratePhase,
  onFromChange,
  onToChange,
  onSelectPair,
  onSwapCurrencies
}: ConverterCardProps) {
  const [amountInput, setAmountInput] = useState("1");
  const [openSelectId, setOpenSelectId] = useState<SelectId>(null);
  const amountRef = useRef<HTMLInputElement>(null);
  const pendingCursorRef = useRef<number | null>(null);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest(".custom-select")) {
        setOpenSelectId(null);
      }
    };
    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  useEffect(() => {
    if (pendingCursorRef.current !== null && amountRef.current) {
      const pos = pendingCursorRef.current;
      pendingCursorRef.current = null;
      amountRef.current.setSelectionRange(pos, pos);
    }
  }, [amountInput]);

  const handleAmountChange = (event: ChangeEvent<HTMLInputElement>) => {
    const rawValue = event.target.value;
    const rawCursor = event.target.selectionStart;
    const { value, cursor } = sanitizeAmountInput(rawValue, rawCursor);
    if (value !== rawValue && cursor !== null) {
      pendingCursorRef.current = cursor;
    }
    setAmountInput(value);
  };

  const quickSelectValue = useMemo(() => {
    const pairKey = `${from}/${to}`;
    return QUICK_SELECT_OPTIONS.some((opt) => opt.value === pairKey)
      ? pairKey
      : "";
  }, [from, to]);

  const handleQuickSelectChange = useCallback(
    (pairKey: string) => {
      const [nextFrom, nextTo] = pairKey.split("/");
      if (nextFrom && nextTo) {
        onSelectPair(nextFrom as CurrencyCode, nextTo as CurrencyCode);
      }
    },
    [onSelectPair]
  );

  const handleFromSelectChange = useCallback(
    (nextFrom: string) => {
      onFromChange(nextFrom as CurrencyCode);
    },
    [onFromChange]
  );

  const handleToSelectChange = useCallback(
    (nextTo: string) => {
      onToChange(nextTo as CurrencyCode);
    },
    [onToChange]
  );

  const { resultValue, resultMessage } = useMemo(() => {
    if (ratePhase === "unsupported") {
      return {
        resultValue: "—",
        resultMessage: "暂不支持该币种。"
      };
    }

    if (ratePhase === "error") {
      return {
        resultValue: "—",
        resultMessage: "暂时无法获取该币种汇率，请稍后重试。"
      };
    }

    const parsedAmount = parseAmountExpression(amountInput);
    if (
      parsedAmount === null ||
      parsedAmount < 0 ||
      parsedAmount > 1000000000
    ) {
      return {
        resultValue: "—",
        resultMessage:
          "请输入有效金额或算式（结果需在 0 到 1,000,000,000 之间）。"
      };
    }

    if (
      ratePhase === "loading" ||
      !activeRate ||
      activeRate.from !== from ||
      activeRate.to !== to
    ) {
      return {
        resultValue: "…",
        resultMessage: "正在查询参考汇率…"
      };
    }

    const converted = currencyFormatter.format(parsedAmount * activeRate.rate);
    const formattedRate = currencyFormatter.format(activeRate.rate);
    const calculation = /[+\-*/]/.test(amountInput)
      ? `计算: ${currencyFormatter.format(parsedAmount)}\u00a0${from} · `
      : "";

    return {
      resultValue: `${converted} ${to}`,
      resultMessage: `${calculation}汇率: 1 ${from} = ${formattedRate} ${to}`
    };
  }, [activeRate, amountInput, from, ratePhase, to]);

  return (
    <div className="converter-section">
      <div className="section-heading">
        <div>
          <h2>汇率换算</h2>
          <p className="section-caption">
            选择币种与金额，查看参考汇率并快速换算。
          </p>
        </div>
        <span className="section-badge">♡ 每日参考汇率</span>
      </div>

      <section className="tools" aria-label="汇率换算工具">
        <article className="tool">
          <div className="converter-panel">
            <div className="tool-header">
              <span className="tool-icon" aria-hidden="true">
                ¥
              </span>
              <div>
                <div className="tool-title">即时换算</div>
                <div className="tool-description">
                  查询参考汇率，支持加减乘除算式
                </div>
              </div>
            </div>

            <div className="converter">
              <div className="mobile-quick-rate">
                <label className="sr-only" htmlFor="quick-rate-select">
                  常用换算
                </label>
                <CustomSelect
                  id="quick-rate-select"
                  label="常用换算"
                  value={quickSelectValue}
                  options={QUICK_SELECT_OPTIONS}
                  placeholder="常用换算 · 选择币种组合"
                  showSymbol
                  isOpen={openSelectId === "quick"}
                  onOpenChange={(open) =>
                    setOpenSelectId(open ? "quick" : null)
                  }
                  onChange={handleQuickSelectChange}
                />
              </div>

              <div className="currency-pair">
                <div className="field-group">
                  <label className="field-label" htmlFor="currency-from">
                    从
                  </label>
                  <CustomSelect
                    id="currency-from"
                    label="从"
                    value={from}
                    options={FROM_CURRENCIES}
                    showSymbol
                    isOpen={openSelectId === "from"}
                    onOpenChange={(open) =>
                      setOpenSelectId(open ? "from" : null)
                    }
                    onChange={handleFromSelectChange}
                  />
                </div>

                <button
                  className="swap-button"
                  id="swap-currencies"
                  type="button"
                  aria-label="交换币种"
                  title="交换币种"
                  onClick={onSwapCurrencies}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 16V4m0 0L3 8m4-4 4 4M17 8v12m0 0 4-4m-4 4-4-4" />
                  </svg>
                </button>

                <div className="field-group">
                  <label className="field-label" htmlFor="currency-to">
                    到
                  </label>
                  <CustomSelect
                    id="currency-to"
                    label="到"
                    value={to}
                    options={TO_CURRENCIES}
                    showSymbol
                    isOpen={openSelectId === "to"}
                    onOpenChange={(open) =>
                      setOpenSelectId(open ? "to" : null)
                    }
                    onChange={handleToSelectChange}
                  />
                </div>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="amount">
                  金额或算式
                </label>
                <input
                  ref={amountRef}
                  className="field-control"
                  id="amount"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  value={amountInput}
                  placeholder="输入金额或算式，如 12.5*2"
                  onChange={handleAmountChange}
                />
                <p className="rate-note">
                  支持 + - * /，如 5*12 算全年费用。汇率每日更新，非实时。
                </p>
              </div>

              <div className="result-card" aria-live="polite">
                <div className="result-top">
                  <span className="result-label" id="result-label">
                    {from} → {to}
                  </span>
                  <output className="result-value" id="result-value">
                    {resultValue}
                  </output>
                </div>
                <div className="result-message" id="result-message">
                  {resultMessage}
                </div>
              </div>
            </div>
          </div>

          <QuickPicksPanel from={from} to={to} onSelectPair={onSelectPair} />
        </article>
      </section>
    </div>
  );
}
