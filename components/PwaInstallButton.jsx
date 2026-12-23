"use client";

import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FaDownload } from "react-icons/fa6";

export default function PwaInstallButton() {
  const { t } = useTranslation();
  const [promptEvent, setPromptEvent] = useState(null);
  const [isIos, setIsIos] = useState(false);
  const [hint, setHint] = useState("");

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (standalone) return undefined;
    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent) && !window.MSStream;
    setIsIos(ios);
    const onBeforeInstallPrompt = (event) => {
      event.preventDefault();
      setPromptEvent(event);
    };
    const onInstalled = () => {
      setPromptEvent(null);
      setHint("");
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!promptEvent) {
      setHint(t("pwa.iosHint", { defaultValue: "In Safari, tap Share, then Add to Home Screen." }));
      return;
    }
    await promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    if (choice.outcome === "accepted") setPromptEvent(null);
  }

  if (!promptEvent && !isIos) return null;
  return <div className="pwa-install-wrap">
    <button className="pwa-install-button" type="button" onClick={install} aria-label={t("pwa.install", { defaultValue: "Install app" })}>
      <FaDownload aria-hidden="true" /> <span>{t("pwa.install", { defaultValue: "Install app" })}</span>
    </button>
    {hint && <span className="pwa-install-hint" role="status">{hint}</span>}
  </div>;
}
