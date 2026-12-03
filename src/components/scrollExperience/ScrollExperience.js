import { useEffect, useRef, useState } from "react";
import "./ScrollExperience.css";

const sectionLabels = {
  intro: "HOME",
  about: "ABOUT",
  tech: "TECH STACK",
  opensource: "OPEN SOURCE",
  works: "WORK",
  contact: "CONTACT",
};

const sectionSelector = Object.keys(sectionLabels)
  .map((id) => `#${id}`)
  .join(",");

const ScrollExperience = ({ visible }) => {
  const progressRef = useRef(null);
  const [sections, setSections] = useState([]);
  const [activeId, setActiveId] = useState("intro");

  useEffect(() => {
    const observedSections = Array.from(document.querySelectorAll(sectionSelector))
      .filter((element) => sectionLabels[element.id])
      .map((element) => ({
        id: element.id,
        label: sectionLabels[element.id],
        element,
      }));

    setSections(observedSections);
    if (observedSections.length) setActiveId(observedSections[0].id);
    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => {
            const leftCenter =
              left.boundingClientRect.top + left.boundingClientRect.height / 2;
            const rightCenter =
              right.boundingClientRect.top + right.boundingClientRect.height / 2;
            return (
              Math.abs(leftCenter - window.innerHeight / 2) -
              Math.abs(rightCenter - window.innerHeight / 2)
            );
          });

        if (intersecting[0]) setActiveId(intersecting[0].target.id);
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    observedSections.forEach(({ element }) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const progressBar = progressRef.current;
    if (!progressBar) return undefined;

    let frameId = 0;
    const updateProgress = () => {
      frameId = 0;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
          : 0;
      progressBar.style.transform = `scaleX(${progress})`;
      progressBar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    };
    const scheduleUpdate = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(frameId);
    };
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "start",
    });
    setActiveId(id);
  };

  return (
    <>
      <div
        ref={progressRef}
        className={`scrollProgress${visible ? " is-visible" : ""}`}
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        aria-hidden={!visible}
      />
      <nav
        className={`sectionDots${visible ? " is-visible" : ""}`}
        aria-label="Page sections"
        aria-hidden={!visible}
        inert={!visible}
      >
        {sections.map((section, index) => (
          <button
            key={section.id}
            className={`sectionDot${activeId === section.id ? " is-active" : ""}`}
            type="button"
            aria-label={`Go to ${section.label.toLowerCase()} section`}
            aria-current={activeId === section.id ? "location" : undefined}
            data-cursor="link"
            disabled={!visible}
            tabIndex={visible ? 0 : -1}
            onClick={() => scrollToSection(section.id)}
          >
            <span className="sectionDotLabel" aria-hidden="true">
              {String(index + 1).padStart(2, "0")} · {section.label}
            </span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default ScrollExperience;
