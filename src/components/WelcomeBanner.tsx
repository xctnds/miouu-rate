import { memo } from "react";
import catPng from "../assets/cat.png";
import catWebp from "../assets/cat.webp";
import { ClockBlock } from "./ClockBlock";

export const WelcomeBanner = memo(function WelcomeBanner() {
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="welcome-copy">
        <div className="welcome-label">A LITTLE CURRENCY MAGIC ✦</div>
        <h1 id="welcome-title">
          汇率换算，
          <br className="mobile-break" />
          轻松掌握。
        </h1>
        <p className="welcome-text">常用货币每日参考汇率，支持算式快速换算。</p>
      </div>

      <div className="mascot-wrap" aria-hidden="true">
        <span className="mascot-sparkle sparkle-one">✦</span>
        <span className="mascot-sparkle sparkle-two">✧</span>
        <picture>
          <source srcSet={catWebp} type="image/webp" />
          <img
            className="mascot"
            src={catPng}
            alt=""
            width={156}
            height={156}
            decoding="async"
            fetchPriority="high"
          />
        </picture>
        <span className="mascot-heart">♡</span>
      </div>

      <ClockBlock />
    </section>
  );
});
