import { useCallback, useState } from "react";
import { ConverterCard } from "./components/ConverterCard";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { WelcomeBanner } from "./components/WelcomeBanner";
import type { CurrencyCode } from "./constants/currencies";
import { useExchangeRate } from "./hooks/useExchangeRate";
import { useTheme } from "./hooks/useTheme";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [from, setFrom] = useState<CurrencyCode>("USD");
  const [to, setTo] = useState<CurrencyCode>("CNY");

  const { activeRate, status, phase } = useExchangeRate(from, to);

  const handleSelectPair = useCallback(
    (nextFrom: CurrencyCode, nextTo: CurrencyCode) => {
      setFrom(nextFrom);
      setTo(nextTo);
    },
    []
  );

  const handleSwapCurrencies = useCallback(() => {
    setFrom(to);
    setTo(from);
  }, [from, to]);

  return (
    <div className="page">
      <SiteHeader
        rateStatus={status}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main>
        <WelcomeBanner />
        <ConverterCard
          from={from}
          to={to}
          activeRate={activeRate}
          ratePhase={phase}
          onFromChange={setFrom}
          onToChange={setTo}
          onSelectPair={handleSelectPair}
          onSwapCurrencies={handleSwapCurrencies}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
