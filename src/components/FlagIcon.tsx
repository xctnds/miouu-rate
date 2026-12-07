import { memo } from "react";
import type { CurrencyCode } from "../constants/currencies";

interface FlagIconProps {
  currency: CurrencyCode;
}

export const FlagIcon = memo(function FlagIcon({ currency }: FlagIconProps) {
  switch (currency) {
    case "USD":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#b22234" />
          <path
            stroke="#fff"
            strokeWidth="2.15"
            d="M0 3.1h40M0 7.4h40M0 11.7h40M0 16h40M0 20.3h40M0 24.6h40"
          />
          <path fill="#3c3b6e" d="M0 0h18v15H0z" />
          <g fill="#fff">
            <circle cx="3" cy="3" r=".7" />
            <circle cx="7" cy="3" r=".7" />
            <circle cx="11" cy="3" r=".7" />
            <circle cx="15" cy="3" r=".7" />
            <circle cx="5" cy="7" r=".7" />
            <circle cx="9" cy="7" r=".7" />
            <circle cx="13" cy="7" r=".7" />
            <circle cx="3" cy="11" r=".7" />
            <circle cx="7" cy="11" r=".7" />
            <circle cx="11" cy="11" r=".7" />
            <circle cx="15" cy="11" r=".7" />
          </g>
        </svg>
      );
    case "JPY":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#fff" />
          <circle cx="20" cy="14" r="7" fill="#bc002d" />
        </svg>
      );
    case "EUR":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#003399" />
          <g fill="#ffcc00">
            <circle cx="20" cy="7" r="1.2" />
            <circle cx="25.2" cy="9.1" r="1.2" />
            <circle cx="27.3" cy="14" r="1.2" />
            <circle cx="25.2" cy="19" r="1.2" />
            <circle cx="20" cy="21" r="1.2" />
            <circle cx="14.8" cy="19" r="1.2" />
            <circle cx="12.7" cy="14" r="1.2" />
            <circle cx="14.8" cy="9.1" r="1.2" />
          </g>
        </svg>
      );
    case "CAD":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#fff" />
          <path fill="#d80621" d="M0 0h10v28H0zM30 0h10v28H30z" />
          <path
            fill="#d80621"
            d="m20 5 2 4 3-2-1 5 3 2-4 1-1 7-2-2-2 2-1-7-4-1 3-2-1-5 3 2z"
          />
        </svg>
      );
    case "HKD":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#de2910" />
          <g fill="#fff">
            <ellipse cx="20" cy="7.5" rx="2.2" ry="5" transform="rotate(0 20 14)" />
            <ellipse cx="20" cy="7.5" rx="2.2" ry="5" transform="rotate(72 20 14)" />
            <ellipse cx="20" cy="7.5" rx="2.2" ry="5" transform="rotate(144 20 14)" />
            <ellipse cx="20" cy="7.5" rx="2.2" ry="5" transform="rotate(216 20 14)" />
            <ellipse cx="20" cy="7.5" rx="2.2" ry="5" transform="rotate(288 20 14)" />
            <circle cx="20" cy="14" r="1.7" fill="#de2910" />
          </g>
        </svg>
      );
    case "GBP":
      return (
        <svg className="pair-flag" viewBox="0 0 40 28">
          <rect width="40" height="28" fill="#012169" />
          <path stroke="#fff" strokeWidth="7" d="m0 0 40 28M40 0 0 28" />
          <path stroke="#c8102e" strokeWidth="3" d="m0 0 40 28M40 0 0 28" />
          <path stroke="#fff" strokeWidth="10" d="M20 0v28M0 14h40" />
          <path stroke="#c8102e" strokeWidth="5" d="M20 0v28M0 14h40" />
        </svg>
      );
    default:
      return null;
  }
});
