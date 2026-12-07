export type CurrencyCode =
  | "USD"
  | "EUR"
  | "JPY"
  | "HKD"
  | "GBP"
  | "AUD"
  | "CAD"
  | "CNY";

export interface CurrencyOption {
  value: CurrencyCode;
  label: string;
}

export interface QuickPairItem {
  from: CurrencyCode;
  to: CurrencyCode;
  symbol: string;
  label: string;
  selectLabel: string;
}

export const THEME_STORAGE_KEY = "miouu-theme";

export const THEME_COLORS = {
  light: "#f5f7fb",
  dark: "#0b1120"
} as const;

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  USD: "$",
  EUR: "€",
  JPY: "¥",
  HKD: "HK$",
  GBP: "£",
  AUD: "A$",
  CAD: "C$",
  CNY: "¥"
};

export const FROM_CURRENCIES: readonly CurrencyOption[] = [
  { value: "USD", label: "美元 USD" },
  { value: "EUR", label: "欧元 EUR" },
  { value: "JPY", label: "日元 JPY" },
  { value: "HKD", label: "港币 HKD" },
  { value: "GBP", label: "英镑 GBP" },
  { value: "AUD", label: "澳元 AUD" },
  { value: "CAD", label: "加元 CAD" },
  { value: "CNY", label: "人民币 CNY" }
];

export const TO_CURRENCIES: readonly CurrencyOption[] = [
  { value: "CNY", label: "人民币 CNY" },
  { value: "USD", label: "美元 USD" },
  { value: "EUR", label: "欧元 EUR" },
  { value: "JPY", label: "日元 JPY" },
  { value: "HKD", label: "港币 HKD" },
  { value: "GBP", label: "英镑 GBP" },
  { value: "AUD", label: "澳元 AUD" },
  { value: "CAD", label: "加元 CAD" }
];

export const SUPPORTED_CURRENCIES: ReadonlySet<string> = new Set<CurrencyCode>([
  "USD",
  "EUR",
  "JPY",
  "HKD",
  "GBP",
  "AUD",
  "CAD",
  "CNY"
]);

export const QUICK_PAIRS: readonly QuickPairItem[] = [
  {
    from: "USD",
    to: "CNY",
    symbol: "$",
    label: "美元 · 人民币",
    selectLabel: "美元 USD → 人民币 CNY"
  },
  {
    from: "JPY",
    to: "CNY",
    symbol: "¥",
    label: "日元 · 人民币",
    selectLabel: "日元 JPY → 人民币 CNY"
  },
  {
    from: "EUR",
    to: "CNY",
    symbol: "€",
    label: "欧元 · 人民币",
    selectLabel: "欧元 EUR → 人民币 CNY"
  },
  {
    from: "CAD",
    to: "CNY",
    symbol: "C$",
    label: "加元 · 人民币",
    selectLabel: "加元 CAD → 人民币 CNY"
  },
  {
    from: "HKD",
    to: "CNY",
    symbol: "HK$",
    label: "港币 · 人民币",
    selectLabel: "港币 HKD → 人民币 CNY"
  },
  {
    from: "GBP",
    to: "CNY",
    symbol: "£",
    label: "英镑 · 人民币",
    selectLabel: "英镑 GBP → 人民币 CNY"
  }
];
