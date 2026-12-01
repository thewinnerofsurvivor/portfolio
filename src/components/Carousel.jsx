import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../hooks/useReducedMotion.js";
import { ChevronLeftIcon, ChevronRightIcon, PauseIcon, PlayIcon } from "./Icons.jsx";

const INTERVAL = 5000;

/**
 * Screenshot carousel. The track is a native scroll-snap container, so swiping
 * works on its own; this adds dots, arrows and autoplay. Autoplay pauses on
 * hover/focus, when off-screen, when the tab is hidden, and by default for
 * reduced-motion users.
 */
export default function Carousel({ slides, label, className = "" }) {
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(prefersReducedMotion);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [eager, setEager] = useState(false);
  const [pageHidden, setPageHidden] = useState(() => document.hidden);
  const [restartKey, setRestartKey] = useState(0); // bumped to reset the autoplay countdown
  const target = useRef(null); // slide a scripted scroll is heading to

  const goTo = useCallback(
    (i) => {
      const next = (i + slides.length) % slides.length;
      const track = trackRef.current;
      target.current = next;
      setIndex(next);
      setRestartKey((k) => k + 1);
      track.scrollTo({
        left: next * track.clientWidth,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
    },
    [slides.length]
  );

  // Autoplay.
  const canPlay = !userPaused && !hovering && !focused && visible && !pageHidden;
  useEffect(() => {
    if (!canPlay) return;
    const timer = setInterval(() => goTo(index + 1), INTERVAL);
    return () => clearInterval(timer);
  }, [canPlay, index, goTo, restartKey]);

  // Pause while the tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Only rotate while on screen. Load every slide once the carousel is near,
  // so off-screen slides don't flash in blank when they first slide into view.
  const rootRef = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEager(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  // Keep the dots in sync when the user swipes or scrolls the track directly.
  // While a scripted scroll is travelling, wait until it arrives so the active
  // index isn't dragged back mid-animation.
  const ticking = useRef(false);
  const onScroll = () => {
    if (ticking.current) return;
    ticking.current = true;
    requestAnimationFrame(() => {
      ticking.current = false;
      const track = trackRef.current;
      if (!track) return;
      const w = track.clientWidth;
      const i = Math.round(track.scrollLeft / w);
      const settled = Math.abs(track.scrollLeft - i * w) < 2;
      if (target.current !== null) {
        if (settled && i === target.current) target.current = null;
        return;
      }
      if (settled && slides[i]) setIndex(i);
    });
  };

  return (
    <div
      ref={rootRef}
      className={`carousel ${className}`.trim()}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="carousel__track"
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={() => {
          // A swipe takes over and resets the countdown.
          target.current = null;
          setRestartKey((k) => k + 1);
        }}
        onWheel={() => (target.current = null)} // trackpad swipe
      >
        {slides.map((slide, i) => (
          <div
            className="carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            key={slide.src}
          >
            <div className="carousel__frame">
              <img
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
              />
            </div>
            <p className="carousel__caption">{slide.caption}</p>
          </div>
        ))}
      </div>

      <div className="carousel__controls">
        <div className="carousel__dots" role="group" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              type="button"
              className="carousel__dot"
              key={slide.src}
              aria-label={`Show slide ${i + 1} of ${slides.length}`}
              aria-current={i === index}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
        <div className="carousel__buttons">
          <button
            type="button"
            className={`icon-btn carousel__btn${userPaused ? " is-paused" : ""}`}
            aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
            onClick={() => setUserPaused((p) => !p)}
          >
            <PauseIcon />
            <PlayIcon />
          </button>
          <button type="button" className="icon-btn carousel__btn" aria-label="Previous slide" onClick={() => goTo(index - 1)}>
            <ChevronLeftIcon />
          </button>
          <button type="button" className="icon-btn carousel__btn" aria-label="Next slide" onClick={() => goTo(index + 1)}>
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
