"use client";

import { useEffect, useState } from "react";
import logo from "@/image/logo.png";

export function CrmHomeClient() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    import("./crm-home-elements").then(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  return ready ? <crm-home-page data-testid="crm-home-page" data-logo-src={logo.src} /> : <main data-testid="crm-home-page" />;
}
