import { memo } from "react";
import type { RateStatus } from "../hooks/useExchangeRate";
import type { ThemeMode } from "../hooks/useTheme";

interface SiteHeaderProps {
  rateStatus: RateStatus;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const SiteHeader = memo(function SiteHeader({
  rateStatus,
  theme,
  onToggleTheme
}: SiteHeaderProps) {
  const isDark = theme === "dark";
  const toggleLabel = isDark ? "切换到浅色背景" : "切换到深色背景";

  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-icon" aria-hidden="true">
          <img src="./favorite.svg" alt="" />
        </span>
        <div>
          <div className="brand-name">miouu</div>
          <div className="brand-caption">喵呜 · 汇率小助手</div>
        </div>
      </div>

      <div className="header-actions">
        <div className="rate-status" role="status" aria-live="polite">
          <span
            className="live-dot"
            id="rate-status-dot"
            data-state={rateStatus.state}
            aria-hidden="true"
          />
          <span id="rate-status-text">{rateStatus.text}</span>
        </div>

        <button
          className="theme-toggle"
          id="theme-toggle"
          type="button"
          aria-label={toggleLabel}
          title={toggleLabel}
          aria-pressed={isDark}
          onClick={onToggleTheme}
        >
          <svg
            className="theme-icon theme-icon-sun"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg
            className="theme-icon theme-icon-moon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
          <span className="theme-toggle-text" id="theme-toggle-text">
            {isDark ? "浅色" : "深色"}
          </span>
        </button>
      </div>
    </header>
  );
});
