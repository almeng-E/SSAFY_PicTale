import React from "react";
import { createPortal } from "react-dom";

type HeaderPortalProps = {
  children: React.ReactNode;
};

export default function HeaderPortal({ children }: HeaderPortalProps) {
  const headerEl =
    typeof document !== "undefined"
      ? document.getElementById("base-header-root")
      : null;
  return headerEl ? createPortal(children, headerEl) : null;
}
