import React from "react";
import logoUrl from "./assets/image/logo.svg";

export default function Header() {
  return (
    <div className="header">
      <img src={logoUrl} alt="Logo" />
    </div>
  );
}
