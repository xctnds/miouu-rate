import { memo } from "react";

export const SiteFooter = memo(function SiteFooter() {
  return (
    <footer className="site-footer">
      <span>
        miouu <b>喵呜</b> · 汇率换算
      </span>
      <span>仅供参考，请以实际汇率为准</span>
    </footer>
  );
});
