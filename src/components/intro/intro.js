import { useEffect, useLayoutEffect, useRef, useState } from "react";
import me1edit from "../../assets/me1edit.jpg";
import hero from "../../data/hero";
import { updateSpotlight } from "../sectionEffects";
import "./intro.css";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const HeroDecorations = () => (
  <div className="heroShapes" aria-hidden="true">
    <div className="heroShape heroShapeLeft">
      <div className="heroShapeFloat">
        <svg viewBox="0 0 240 440" role="presentation">
          <defs>
            <linearGradient id="shapePurple" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#9b83ff" />
              <stop offset="0.5" stopColor="#6546df" />
              <stop offset="1" stopColor="#39259a" />
            </linearGradient>
            <linearGradient id="shapePurpleLight" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ded5ff" stopOpacity=".75" />
              <stop offset="1" stopColor="#ded5ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-65 76C-12 22 67 15 105 53c47 47-3 81-23 117-18 33 11 55 49 66 66 19 65 67 4 100-39 21-70 42-69 72 1 36-49 57-82 29-34-29-3-83 35-107 43-27 56-46 22-68-46-29-89-44-78-93 8-36-38-54-54-93Z"
            fill="url(#shapePurple)"
            filter="drop-shadow(0 26px 28px rgba(62, 42, 168, .35))"
          />
          <path
            d="M-22 75c39-27 77-28 103-13"
            fill="none"
            stroke="url(#shapePurpleLight)"
            strokeLinecap="round"
            strokeWidth="9"
          />
        </svg>
      </div>
    </div>

    <div className="heroShape heroShapeRight">
      <div className="heroShapeFloat">
        <svg viewBox="0 0 290 430" role="presentation">
          <defs>
            <linearGradient id="shapeGreen" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#70ffd1" />
              <stop offset=".48" stopColor="#1ec98e" />
              <stop offset="1" stopColor="#08764e" />
            </linearGradient>
            <linearGradient id="shapeGreenLight" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#d0ffef" stopOpacity=".8" />
              <stop offset="1" stopColor="#d0ffef" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M314 33c-56-34-113-5-130 36-17 42 17 61 47 78 38 22 28 44-14 55-68 17-92 59-42 91 39 25 58 45 45 77-14 34 19 69 60 51 51-22 15-83-19-108-38-29-29-47 20-67 57-23 82-58 43-99-27-28-19-74 19-114-8 1-17 1-29 0Z"
            fill="url(#shapeGreen)"
            filter="drop-shadow(0 26px 28px rgba(13, 135, 95, .3))"
          />
          <path
            d="M251 55c-27-13-56-5-70 14"
            fill="none"
            stroke="url(#shapeGreenLight)"
            strokeLinecap="round"
            strokeWidth="9"
          />
        </svg>
      </div>
    </div>

    <div className="heroShape heroShapeTop">
      <div className="heroShapeFloat">
        <svg viewBox="0 0 430 230" role="presentation">
          <defs>
            <linearGradient id="shapeRose" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#ff93b9" />
              <stop offset=".48" stopColor="#fb4f91" />
              <stop offset="1" stopColor="#a80f56" />
            </linearGradient>
            <linearGradient id="shapeRoseLight" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="#ffe0ec" stopOpacity=".75" />
              <stop offset="1" stopColor="#ffe0ec" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M55-42c53 3 48 69 101 78 45 7 62-45 109-40 45 5 42 65 92 70 35 4 63-17 103-8v81c-49-3-60 39-108 32-52-7-56-55-100-61-49-7-66 44-111 39-52-6-49-66-100-71-21-2-36 6-54 15l-6-107c20-18 43-29 74-28Z"
            fill="url(#shapeRose)"
            filter="drop-shadow(0 22px 24px rgba(180, 34, 96, .3))"
          />
          <path
            d="M67-10c39 10 43 58 87 65"
            fill="none"
            stroke="url(#shapeRoseLight)"
            strokeLinecap="round"
            strokeWidth="9"
          />
        </svg>
      </div>
    </div>
  </div>
);

const Intro = ({ onNavbarReveal, onIntroFinish }) => {
  const [finished, setFinished] = useState(prefersReducedMotion);
  const [hoveredLetter, setHoveredLetter] = useState(null);
  const [tappedLetter, setTappedLetter] = useState(null);
  const [hintHidden, setHintHidden] = useState(() => window.scrollY > 80);
  const sectionRef = useRef(null);
  const heroMainRef = useRef(null);
  const portraitRef = useRef(null);
  const finishedRef = useRef(finished);
  const finishRef = useRef(null);
  const onNavbarRevealRef = useRef(onNavbarReveal);
  const onIntroFinishRef = useRef(onIntroFinish);
  const tapEchoTimerRef = useRef(null);

  useEffect(() => {
    onNavbarRevealRef.current = onNavbarReveal;
    onIntroFinishRef.current = onIntroFinish;
  }, [onNavbarReveal, onIntroFinish]);

  useEffect(() => {
    const updateScrollHint = () => setHintHidden(window.scrollY > 80);
    window.addEventListener("scroll", updateScrollHint, { passive: true });
    updateScrollHint();
    return () => {
      window.removeEventListener("scroll", updateScrollHint);
      window.clearTimeout(tapEchoTimerRef.current);
    };
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heroMain = heroMainRef.current;
    const portrait = portraitRef.current;
    if (!section || !heroMain || !portrait) return undefined;

    const root = document.documentElement;
    const body = document.body;
    const timers = [];
    let resizeObserver;

    const releaseScroll = () => {
      root.classList.remove("intro-scroll-lock");
      body.classList.remove("intro-scroll-lock");
    };

    const measureFinalLayout = () => {
      const viewportHeight = section.clientHeight || window.innerHeight;
      const finalTop = Math.max(50, Math.min(104, viewportHeight * 0.1));
      const mainHeight = heroMain.offsetHeight;
      const portraitGap = Math.max(12, Math.min(20, viewportHeight * 0.02));
      const imageTop = finalTop + mainHeight + portraitGap;
      section.style.setProperty(
        "--hero-final-y",
        `${finalTop + mainHeight / 2 - section.clientHeight / 2}px`
      );
      section.style.setProperty("--hero-final-top", `${finalTop}px`);
      section.style.setProperty("--hero-image-top", `${imageTop}px`);
      section.style.setProperty("--hero-image-height", `${portrait.offsetHeight}px`);
    };

    measureFinalLayout();
    window.addEventListener("resize", measureFinalLayout, { passive: true });

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(measureFinalLayout);
      resizeObserver.observe(heroMain);
      resizeObserver.observe(portrait);
    }
    if (document.fonts?.ready) {
      document.fonts.ready.then(measureFinalLayout);
    }

    if (finishedRef.current) {
      onNavbarRevealRef.current?.();
      onIntroFinishRef.current?.();
      return () => {
        window.removeEventListener("resize", measureFinalLayout);
        resizeObserver?.disconnect();
      };
    }

    root.classList.add("intro-scroll-lock");
    body.classList.add("intro-scroll-lock");

    const finishIntro = () => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      timers.forEach(window.clearTimeout);
      setFinished(true);
      releaseScroll();
      onNavbarRevealRef.current?.();
      onIntroFinishRef.current?.();
      window.removeEventListener("click", skipOnClick, true);
      window.removeEventListener("keydown", skipOnKeyDown, true);
    };
    const skipOnClick = (event) => {
      if (finishedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      finishIntro();
    };
    const skipOnKeyDown = (event) => {
      if (finishedRef.current) return;
      event.preventDefault();
      event.stopPropagation();
      finishIntro();
    };

    finishRef.current = finishIntro;
    window.addEventListener("click", skipOnClick, true);
    window.addEventListener("keydown", skipOnKeyDown, true);
    timers.push(window.setTimeout(() => onNavbarRevealRef.current?.(), 3650));
    timers.push(window.setTimeout(finishIntro, 4000));

    return () => {
      timers.forEach(window.clearTimeout);
      window.removeEventListener("resize", measureFinalLayout);
      resizeObserver?.disconnect();
      window.removeEventListener("click", skipOnClick, true);
      window.removeEventListener("keydown", skipOnKeyDown, true);
      releaseScroll();
    };
  }, []);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    if (!section) return;
    const bounds = section.getBoundingClientRect();
    const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
    section.style.setProperty("--parallax-x", `${normalizedX * 28}px`);
    section.style.setProperty("--parallax-y", `${normalizedY * 28}px`);

    if (portrait) {
      const portraitBounds = portrait.getBoundingClientRect();
      const portraitX =
        (event.clientX - (portraitBounds.left + portraitBounds.width / 2)) /
        Math.max(portraitBounds.width / 2, 1);
      const portraitY =
        (event.clientY - (portraitBounds.top + portraitBounds.height / 2)) /
        Math.max(portraitBounds.height / 2, 1);
      const clamp = (value, limit) => Math.min(limit, Math.max(-limit, value));
      portrait.style.setProperty("--portrait-x", `${clamp(normalizedX * 12, 6)}px`);
      portrait.style.setProperty("--portrait-y", `${clamp(normalizedY * 12, 6)}px`);
      portrait.style.setProperty("--portrait-tilt-x", `${clamp(-portraitY * 3, 3)}deg`);
      portrait.style.setProperty("--portrait-tilt-y", `${clamp(portraitX * 3, 3)}deg`);
    }
  };

  const resetPointer = () => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    section?.style.setProperty("--parallax-x", "0px");
    section?.style.setProperty("--parallax-y", "0px");
    portrait?.style.setProperty("--portrait-x", "0px");
    portrait?.style.setProperty("--portrait-y", "0px");
    portrait?.style.setProperty("--portrait-tilt-x", "0deg");
    portrait?.style.setProperty("--portrait-tilt-y", "0deg");
  };

  const handleNamePointerMove = (event) => {
    if (event.pointerType === "touch" || !finishedRef.current) return;
    const name = event.currentTarget;
    const bounds = name.getBoundingClientRect();
    name.classList.add("is-lit");
    name.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    name.style.setProperty("--my", `${event.clientY - bounds.top}px`);

    name.querySelectorAll(".heroLetter").forEach((letter) => {
      const letterBounds = letter.getBoundingClientRect();
      letter.style.setProperty("--mx", `${event.clientX - letterBounds.left}px`);
      letter.style.setProperty("--my", `${event.clientY - letterBounds.top}px`);
    });
  };

  const clearNameHighlight = (event) => {
    event.currentTarget.classList.remove("is-lit");
  };

  const handleLetterPointerDown = (event, index) => {
    if (event.pointerType !== "touch" || !finishedRef.current) return;
    window.clearTimeout(tapEchoTimerRef.current);
    setTappedLetter(index);
    tapEchoTimerRef.current = window.setTimeout(() => setTappedLetter(null), 500);
  };

  const scrollTo = (id) => {
    if (!finishedRef.current) {
      finishRef.current?.();
      return;
    }
    document.getElementById(id)?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="intro"
      className={`introSection ${finished ? "is-finished intro-done" : "is-playing"}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="introBackdrop" aria-hidden="true" />
      <HeroDecorations />

      <div className="heroMain" ref={heroMainRef}>
        <div className="heroNameFrame">
          <h1
            className="introName"
            aria-label={hero.name}
            onPointerMove={handleNamePointerMove}
            onPointerLeave={clearNameHighlight}
          >
            {hero.name.toUpperCase().split("").map((letter, index) => (
              <span
                className={`heroLetter${hoveredLetter === index ? " is-hovered" : ""}${
                  Math.abs((hoveredLetter ?? -10) - index) === 1 ? " is-neighbor" : ""
                }${tappedLetter === index ? " is-tap-echo" : ""}`}
                key={`${letter}-${index}`}
                style={{
                  "--letter-index": index,
                  "--letter-offset": `${index * 110}ms`,
                }}
                onPointerEnter={() => setHoveredLetter(index)}
                onPointerLeave={() => setHoveredLetter(null)}
                onPointerDown={(event) => handleLetterPointerDown(event, index)}
              >
                <span className="heroEcho heroEchoRose" aria-hidden="true">
                  {letter}
                </span>
                <span className="heroEcho heroEchoPurple" aria-hidden="true">
                  {letter}
                </span>
                <span className="heroEcho heroEchoGreen" aria-hidden="true">
                  {letter}
                </span>
                <span className="heroLetterFill" aria-hidden="true">
                  {letter}
                </span>
                <span className="heroLetterLight" aria-hidden="true" data-letter={letter} />
              </span>
            ))}
          </h1>
          <svg
            className="heroSpark heroSparkBolt"
            viewBox="0 0 36 42"
            aria-hidden="true"
          >
            <path d="M3 2 17 17H9l15 23-3-17h11L3 2Z" fill="#FB7185" />
          </svg>
          <svg
            className="heroSpark heroSparkArrow"
            viewBox="0 0 42 32"
            aria-hidden="true"
          >
            <path d="m2 17 34-13-11 12 13 4-36-3Zm16 11 8-9 4 10-12-1Z" fill="#34D399" />
          </svg>
        </div>

        <div className="heroRoleTag">
          <span className="heroRoleText">{hero.role}</span>
        </div>
      </div>

      <div className="heroPortrait" ref={portraitRef}>
        <div className="heroPortraitFrame">
          <img src={me1edit} alt="Vignesh" className="profileImage" />
        </div>
      </div>

      <div className="heroFooter">
        <p className="introPitch">{hero.intro}</p>
        <div className="introButtons">
          <button
            type="button"
            className="heroButton"
            data-cursor="link"
            onMouseMove={updateSpotlight}
            onClick={() => scrollTo("works")}
          >
            View work
          </button>
          <button
            type="button"
            className="heroButton heroButtonSecondary"
            data-cursor="link"
            onMouseMove={updateSpotlight}
            onClick={() => scrollTo("contact")}
          >
            Contact
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`scrollHint${hintHidden ? " is-hidden" : ""}`}
        aria-label="Scroll to About"
        disabled={!finished}
        data-cursor="link"
        onClick={() => scrollTo("about")}
      >
        <svg className="scrollMouse" viewBox="0 0 22 36" aria-hidden="true">
          <rect x="1" y="1" width="20" height="34" rx="10" />
          <circle className="scrollMouseDot" cx="11" cy="9" r="2" />
        </svg>
        <span>SCROLL</span>
      </button>
    </section>
  );
};

export default Intro;
