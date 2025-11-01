"use client"

import React, { useEffect, useState } from "react"

export default function AddToHome() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [visible, setVisible] = useState(false)
  const [showIOS, setShowIOS] = useState(false)

  useEffect(() => {
    // Android/Chrome: beforeinstallprompt
    const onBefore = (e: Event) => {
      // `e` is a BeforeInstallPromptEvent
      // @ts-ignore
      e.preventDefault()
      setDeferredPrompt(e)
      setVisible(true)
    }

    // iOS detection: show instructive prompt when not installed
    const isiOS = () => {
      if (typeof navigator === "undefined") return false
      return /iphone|ipad|ipod/i.test(navigator.userAgent)
    }
    const inStandalone = () => {
      // @ts-ignore
      return (window.navigator && (window.navigator as any).standalone) || false
    }

    if (isiOS() && !inStandalone()) {
      setShowIOS(true)
    }

    window.addEventListener("beforeinstallprompt", onBefore as EventListener)
    return () => {
      window.removeEventListener("beforeinstallprompt", onBefore as EventListener)
    }
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return
    try {
      // @ts-ignore
      deferredPrompt.prompt()
      // @ts-ignore
      const choice = await deferredPrompt.userChoice
      // hide banner regardless of choice
      setVisible(false)
      setDeferredPrompt(null)
    } catch (err) {
      setVisible(false)
      setDeferredPrompt(null)
    }
  }

  const handleClose = () => {
    setVisible(false)
    setShowIOS(false)
  }

  if (!visible && !showIOS) return null

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 pointer-events-auto md:left-auto md:right-6 md:bottom-6">
      <div className="mx-auto max-w-lg bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg p-3 flex items-center gap-3">
        <div className="flex-1">
          {showIOS && (
            <div className="text-sm text-slate-900 dark:text-slate-100">
              Install this app on your device: tap the Share button in Safari and choose "Add to Home Screen".
            </div>
          )}
          {visible && !showIOS && (
            <div className="text-sm text-slate-900 dark:text-slate-100">Install MLM Network — fast access from your home screen.</div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {visible && (
            <button
              className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700"
              onClick={handleInstallClick}
            >
              Install
            </button>
          )}

          {showIOS && (
            <button className="bg-blue-600 text-white px-3 py-1 rounded-md text-sm hover:bg-blue-700" onClick={handleClose}>
              Got it
            </button>
          )}

          <button
            aria-label="Close"
            className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 p-1"
            onClick={handleClose}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  )
}
