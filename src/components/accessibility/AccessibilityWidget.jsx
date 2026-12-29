"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowCounterClockwise,
  Cursor,
  Drop,
  DropHalf,
  EyeSlash,
  Info,
  Lightning,
  LinkSimple,
  Minus,
  Moon,
  Play,
  Plus,
  SpeakerHigh,
  Stop,
  TextAa,
  TextAlignCenter,
  TextAlignLeft,
  TextT,
  X,
} from "phosphor-react";
import "./accessibility.css";

const STORAGE_KEY = "valuewise-accessibility";

const DEFAULTS = {
  textSize: 100,
  lineHeight: 1.5,
  textSpacing: 0,
  saturation: 100,
  dyslexic: false,
  focus: false,
  dark: false,
  invert: false,
  links: false,
  cursor: false,
  still: false,
  noImages: false,
  reader: false,
};

const TOOLS = [
  { key: "textSize", label: "Text Size", icon: TextT, min: 80, max: 200, step: 10, unit: "%", info: "Makes the text smaller or larger, up to 200%." },
  { key: "lineHeight", label: "Line Height", icon: TextAlignLeft, min: 1.25, max: 2.5, step: 0.25, unit: "", info: "Adds space between lines of text." },
  { key: "textSpacing", label: "Text Spacing", icon: TextAlignCenter, min: 0, max: 5, step: 1, unit: "px", info: "Adds space between letters." },
  { key: "dyslexic", label: "Dyslexic Font", icon: TextAa, info: "Uses OpenDyslexic, a font designed for readers with dyslexia." },
  { key: "focus", label: "ADHD Focus", icon: Lightning, info: "Dims the page except for a band that follows your pointer or keyboard focus." },
  { key: "saturation", label: "Saturation", icon: Drop, min: 0, max: 200, step: 20, unit: "%", info: "Makes colours softer or stronger. 0% is black and white." },
  { key: "dark", label: "Dark Mode", icon: Moon, info: "Shows light text on a dark background." },
  { key: "invert", label: "Invert Colors", icon: DropHalf, info: "Reverses all colours on the page." },
  { key: "links", label: "Highlight Links", icon: LinkSimple, info: "Underlines and highlights every link." },
  { key: "cursor", label: "Bigger Cursor", icon: Cursor, info: "Makes the mouse pointer larger." },
  { key: "still", label: "Stop Animations", icon: Play, info: "Stops all movement on the page." },
  { key: "noImages", label: "Hide Images", icon: EyeSlash, info: "Hides the images in the page content." },
  { key: "reader", label: "Screen Reader", icon: SpeakerHigh, info: "Reads text aloud when you click it or move to it with the Tab key." },
];

const CONTENT = "header, main, footer";
const READABLE =
  "h1,h2,h3,h4,p,li,a,button,label,input,select,textarea,dt,dd,address,img";

// Only accept saved values that are still valid for the current tools.
function readSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
    const next = { ...DEFAULTS };
    for (const { key, min, max } of TOOLS) {
      const value = saved[key];
      if (typeof value !== typeof DEFAULTS[key]) continue;
      if (min !== undefined && !(value >= min && value <= max)) continue;
      next[key] = value;
    }
    return next;
  } catch {
    return DEFAULTS;
  }
}

// The design sets font sizes in px, so scaling the root size has no effect.
// Record each element's natural size; the stylesheet multiplies it.
function measureText() {
  const root = document.documentElement;
  const wasOn = root.hasAttribute("data-a11y-text");
  root.removeAttribute("data-a11y-text");

  const sizes = [];
  document.querySelectorAll(CONTENT).forEach((region) => {
    region.querySelectorAll("*").forEach((el) => {
      if (!(el instanceof HTMLElement)) return;
      const hasText = Array.from(el.childNodes).some(
        (node) => node.nodeType === Node.TEXT_NODE && node.data.trim(),
      );
      if (hasText || el.matches("input, textarea, select")) {
        sizes.push([el, getComputedStyle(el).fontSize]);
      }
    });
  });
  sizes.forEach(([el, size]) => {
    el.style.setProperty("--a11y-base", size);
    el.setAttribute("data-a11y-sized", "");
  });

  if (wasOn) root.setAttribute("data-a11y-text", "");
}

function textOf(el) {
  if (el.matches("input, select, textarea")) {
    const label = el.labels?.[0]?.innerText ?? el.getAttribute("aria-label") ?? "";
    const value = el.matches("select") ? el.selectedOptions[0]?.text : el.value;
    return [label, value].filter(Boolean).join(", ");
  }
  return (el.getAttribute("aria-label") || el.alt || el.innerText || "").trim();
}

export default function AccessibilityWidget() {
  const pathname = usePathname();
  const [settings, setSettings] = useState(DEFAULTS);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);
  const [openInfo, setOpenInfo] = useState(null);
  const [reading, setReading] = useState(false);
  const [canSpeak, setCanSpeak] = useState(true);

  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const bandRef = useRef(null);
  const spokenRef = useRef(null);

  const { textSize, reader, focus } = settings;
  const scaled = textSize !== 100;

  /* ---------- load and save ---------- */
  useEffect(() => {
    setSettings(readSaved());
    setCanSpeak("speechSynthesis" in window);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Storage can be blocked; the tools still work for this visit.
    }
  }, [settings, loaded]);

  /* ---------- apply to the page ---------- */
  useEffect(() => {
    const root = document.documentElement;
    const s = settings;
    const flags = {
      line: s.lineHeight !== DEFAULTS.lineHeight,
      spacing: s.textSpacing !== 0,
      dyslexic: s.dyslexic,
      dark: s.dark,
      invert: s.invert,
      links: s.links,
      cursor: s.cursor,
      still: s.still,
      "no-images": s.noImages,
      reader: s.reader,
      // Lets text that is normally kept on one line wrap when it gets wider.
      reflow: s.textSize > 100 || s.textSpacing !== 0 || s.dyslexic,
    };
    Object.entries(flags).forEach(([name, on]) =>
      root.toggleAttribute(`data-a11y-${name}`, on),
    );
    root.style.setProperty("--a11y-scale", s.textSize / 100);
    root.style.setProperty("--a11y-line", s.lineHeight);
    root.style.setProperty("--a11y-spacing", `${s.textSpacing}px`);

    // A filter on <html> (unlike any other element) keeps fixed elements fixed.
    const filters = [];
    if (s.saturation !== 100) filters.push(`saturate(${s.saturation}%)`);
    if (s.invert) filters.push("invert(1)");
    root.style.filter = filters.join(" ");
  }, [settings]);

  // Re-measure on resize (sizes are responsive) and when content is added.
  useEffect(() => {
    const root = document.documentElement;
    if (!scaled) {
      root.removeAttribute("data-a11y-text");
      return;
    }

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measureText);
    };
    measureText();
    root.setAttribute("data-a11y-text", "");

    const observer = new MutationObserver((changes) => {
      if (changes.some((c) => !c.target.closest?.(".a11y-root"))) schedule();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [scaled]);

  /* ---------- ADHD focus band ---------- */
  useEffect(() => {
    if (!focus) return;
    const moveTo = (y) => {
      bandRef.current?.style.setProperty("--a11y-y", `${y}px`);
    };
    const onPointer = (e) => moveTo(e.clientY);
    const onFocus = (e) => {
      if (!e.target.matches(":focus-visible")) return;
      const box = e.target.getBoundingClientRect();
      moveTo(box.top + box.height / 2);
    };
    moveTo(window.innerHeight / 2);
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("pointerdown", onPointer);
    document.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("focusin", onFocus);
    };
  }, [focus]);

  /* ---------- read aloud ---------- */
  const stopReading = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document
      .querySelectorAll("[data-a11y-speaking]")
      .forEach((el) => el.removeAttribute("data-a11y-speaking"));
    setReading(false);
  }, []);

  const speak = useCallback(
    (elements) => {
      stopReading();
      const queue = elements.filter((el) => textOf(el));
      queue.forEach((el, index) => {
        const line = new SpeechSynthesisUtterance(textOf(el));
        line.lang = "en-IN";
        const last = index === queue.length - 1;
        line.onstart = () => {
          el.setAttribute("data-a11y-speaking", "");
          if (queue.length > 1) {
            el.scrollIntoView({ block: "center", behavior: "auto" });
          }
        };
        line.onend = () => {
          el.removeAttribute("data-a11y-speaking");
          if (last) setReading(false);
        };
        window.speechSynthesis.speak(line);
      });
    },
    [stopReading],
  );

  const readPage = () => {
    const blocks = Array.from(
      document.querySelectorAll(
        "main :is(h1, h2, h3, h4, p, li, dt, dd, address)",
      ),
    ).filter(
      (el) =>
        el.getClientRects().length > 0 &&
        !el.closest("[aria-hidden='true']") &&
        !el.parentElement.closest("p, li, dt, dd, address"),
    );
    speak(blocks);
    setReading(blocks.length > 0);
  };

  useEffect(() => {
    if (!reader || !("speechSynthesis" in window)) return;
    const onEvent = (e) => {
      const el = e.target.closest?.(READABLE);
      if (!el || el.closest("[data-a11y-silent]")) return;
      if (e.type === "focusin" && !el.matches(":focus-visible")) return;
      // A click also moves focus: do not read the same thing twice.
      const last = spokenRef.current;
      if (last && last.el === el && e.timeStamp - last.at < 600) return;
      spokenRef.current = { el, at: e.timeStamp };
      speak([el]);
    };
    document.addEventListener("click", onEvent, true);
    document.addEventListener("focusin", onEvent);
    return () => {
      document.removeEventListener("click", onEvent, true);
      document.removeEventListener("focusin", onEvent);
      stopReading();
    };
  }, [reader, speak, stopReading]);

  useEffect(() => stopReading, [pathname, stopReading]);

  /* ---------- panel ---------- */
  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  const set = (key, value) =>
    setSettings((current) => ({ ...current, [key]: value }));

  const stepBy = ({ key, min, max, step }, direction) =>
    setSettings((current) => ({
      ...current,
      [key]: Math.min(max, Math.max(min, current[key] + direction * step)),
    }));

  const changed = TOOLS.some(({ key }) => settings[key] !== DEFAULTS[key]);

  return (
    <div className="a11y-root">
      {focus && <div ref={bandRef} className="a11y-band" aria-hidden="true" />}

      <button
        ref={triggerRef}
        type="button"
        className="a11y-trigger"
        aria-label="Accessibility options"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => (open ? close() : setOpen(true))}
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="4" r="2.2" />
          <path d="M20.2 7.3a1 1 0 0 0-1.2-.75C16.700 7.100 14.400 7.400 12 7.400s-4.700-.3-7-.85a1 1 0 1 0-.45 1.950c1.500.35 3 .6 4.450.75v4l-1.550 6.500a1.050 1.050 0 0 0 2.050.5L11.300 15h1.400l1.800 5.250a1.050 1.050 0 0 0 2.050-.5L15 13.250v-4c1.450-.15 2.950-.4 4.450-.75a1 1 0 0 0 .75-1.200Z" />
        </svg>
      </button>

      {open && (
        <div
          id="a11y-panel"
          className="a11y-panel"
          role="dialog"
          aria-labelledby="a11y-title"
        >
          <div className="a11y-head">
            <h2 id="a11y-title">Accessibility</h2>
            <button
              type="button"
              className="a11y-reset"
              disabled={!changed}
              onClick={() => setSettings(DEFAULTS)}
            >
              <ArrowCounterClockwise size={16} aria-hidden="true" /> Reset all
            </button>
            <button
              ref={closeRef}
              type="button"
              className="a11y-round"
              aria-label="Close accessibility options"
              onClick={close}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="a11y-grid">
            {TOOLS.map((tool) => {
              const { key, label, icon: Icon, info, unit, min, max } = tool;
              const value = settings[key];
              const isStepper = min !== undefined;
              const unavailable = key === "reader" && !canSpeak;
              const infoId = `a11y-info-${key}`;
              const face = (
                <>
                  <span className="a11y-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="a11y-label">{label}</span>
                </>
              );

              return (
                <div
                  key={key}
                  className="a11y-card"
                  data-on={value !== DEFAULTS[key] || undefined}
                >
                  <button
                    type="button"
                    className="a11y-info"
                    aria-label={`About ${label}`}
                    aria-expanded={openInfo === key}
                    aria-controls={infoId}
                    onClick={() => setOpenInfo(openInfo === key ? null : key)}
                  >
                    <Info size={16} aria-hidden="true" />
                  </button>

                  {isStepper ? (
                    <div className="a11y-face" role="group" aria-label={label}>
                      {face}
                      <div className="a11y-stepper">
                        <button
                          type="button"
                          className="a11y-round"
                          aria-label={`Decrease ${label}`}
                          disabled={value <= min}
                          onClick={() => stepBy(tool, -1)}
                        >
                          <Minus size={14} weight="bold" aria-hidden="true" />
                        </button>
                        <output aria-live="polite">
                          {value}
                          {unit}
                        </output>
                        <button
                          type="button"
                          className="a11y-round"
                          aria-label={`Increase ${label}`}
                          disabled={value >= max}
                          onClick={() => stepBy(tool, 1)}
                        >
                          <Plus size={14} weight="bold" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      className="a11y-face"
                      aria-pressed={value}
                      disabled={unavailable}
                      onClick={() => set(key, !value)}
                    >
                      {face}
                    </button>
                  )}

                  {key === "reader" && value && canSpeak && (
                    <button
                      type="button"
                      className="a11y-read"
                      data-a11y-silent=""
                      onClick={reading ? stopReading : readPage}
                    >
                      {reading ? (
                        <Stop size={14} weight="fill" aria-hidden="true" />
                      ) : (
                        <Play size={14} weight="fill" aria-hidden="true" />
                      )}
                      {reading ? "Stop reading" : "Read this page"}
                    </button>
                  )}

                  <p id={infoId} className="a11y-note" hidden={openInfo !== key && !unavailable}>
                    {unavailable ? "Not supported by this browser." : info}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
