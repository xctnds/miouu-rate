import { memo } from "react";
import { QUICK_PAIRS, type CurrencyCode } from "../constants/currencies";
import { FlagIcon } from "./FlagIcon";

interface QuickPicksPanelProps {
  from: CurrencyCode;
  to: CurrencyCode;
  onSelectPair: (from: CurrencyCode, to: CurrencyCode) => void;
}

export const QuickPicksPanel = memo(function QuickPicksPanel({
  from,
  to,
  onSelectPair
}: QuickPicksPanelProps) {
  return (
    <aside className="quick-panel" aria-labelledby="quick-title">
      <div className="quick-kicker">QUICK PICKS ✧</div>
      <h3 id="quick-title">常用换算</h3>
      <p className="quick-description">点击常用币种组合，一键切换</p>

      <div className="quick-pairs">
        {QUICK_PAIRS.map((pair) => {
          const isActive = pair.from === from && pair.to === to;
          return (
            <button
              key={`${pair.from}/${pair.to}`}
              className={`quick-pair${isActive ? " is-active" : ""}`}
              type="button"
              data-from={pair.from}
              data-to={pair.to}
              aria-pressed={isActive}
              onClick={() => onSelectPair(pair.from, pair.to)}
            >
              <span className="pair-emoji" aria-hidden="true">
                <FlagIcon currency={pair.from} />
              </span>
              <span className="pair-meta">
                <strong>
                  {pair.from} <i>→</i> {pair.to}
                </strong>
                <small>
                  <em className="pair-sym">{pair.symbol}</em> {pair.label}
                </small>
              </span>
              <span className="pair-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          );
        })}
      </div>

      <div className="quick-footnote">
        <span>✿</span> 6 组常用换算 · 结果保留两位小数
      </div>
    </aside>
  );
});
