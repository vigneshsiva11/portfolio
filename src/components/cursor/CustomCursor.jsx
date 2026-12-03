import { useEffect, useRef, useState } from "react";
import "./CustomCursor.css";

const LERP = 0.15;

const supportsCustomCursor = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches &&
  window.matchMedia("(hover: hover)").matches;

const CustomCursor = () => {
  const [enabled] = useState(supportsCustomCursor);
  const rootRef = useRef(null);
  const ringPositionRef = useRef(null);
  const dotPositionRef = useRef(null);
  const labelRef = useRef(null);
  const targetRef = useRef(null);
  const pointer = useRef({ x: -100, y: -100, ringX: -100, ringY: -100 });
  const state = useRef({
    visible: false,
    down: false,
    cursorState: "default",
    label: "",
    accent: "",
    reducedMotion: false,
  });

  useEffect(() => {
    if (!enabled) return undefined;

    const root = rootRef.current;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    state.current.reducedMotion = motionPreference.matches;
    document.documentElement.classList.add("custom-cursor-active");

    const applyState = () => {
      if (!root) return;
      root.dataset.state = state.current.cursorState;
      root.dataset.down = String(state.current.down);
      root.classList.toggle("is-hidden", !state.current.visible);
      root.style.setProperty("--cursor-accent", state.current.accent || "#ffffff");
      root.dataset.label = state.current.label;
      if (labelRef.current) {
        labelRef.current.dataset.label = state.current.label;
      }
    };

    const getCursorTarget = (target) => {
      if (!(target instanceof Element)) return null;
      return {
        plus: target.closest('[data-cursor="project-plus"]'),
        project: target.closest('[data-cursor="project"]'),
        link: target.closest('[data-cursor="link"], a, button'),
        input: target.closest("input, textarea, select, [contenteditable='true']"),
      };
    };

    const updateTargetState = (target) => {
      targetRef.current = target;
      const targets = getCursorTarget(target);
      let cursorState = "default";
      let label = "";
      let accent = "";

      if (targets?.input) {
        cursorState = "input";
      } else if (targets?.plus) {
        cursorState = "plus";
      } else if (targets?.link) {
        cursorState = "link";
      } else if (targets?.project) {
        cursorState = "project";
        accent = targets.project.getAttribute("data-cursor-accent") || "";
        if (targets.project.getAttribute("data-cursor-active") === "true") {
          cursorState = "active-project";
        } else {
          label = targets.project.getAttribute("data-cursor-label") || "VIEW";
        }
      }

      if (
        cursorState !== state.current.cursorState ||
        label !== state.current.label ||
        accent !== state.current.accent
      ) {
        state.current.cursorState = cursorState;
        state.current.label = label;
        state.current.accent = accent;
        applyState();
      }
    };

    const onPointerMove = (event) => {
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
      if (!state.current.visible) {
        pointer.current.ringX = event.clientX;
        pointer.current.ringY = event.clientY;
        state.current.visible = true;
        applyState();
      }
      updateTargetState(event.target);
    };

    const onPointerOver = (event) => updateTargetState(event.target);
    const onPointerOut = (event) => updateTargetState(event.relatedTarget);
    const onTargetChange = () => updateTargetState(targetRef.current);
    const onPointerDown = () => {
      state.current.down = true;
      applyState();
    };
    const onPointerUp = () => {
      state.current.down = false;
      applyState();
    };
    const onWindowLeave = () => {
      state.current.visible = false;
      applyState();
    };
    const onWindowEnter = () => {
      state.current.visible = true;
      applyState();
    };
    const onMotionPreferenceChange = (event) => {
      state.current.reducedMotion = event.matches;
    };

    let frameId = 0;
    const animate = () => {
      const { x, y } = pointer.current;
      if (state.current.reducedMotion) {
        pointer.current.ringX = x;
        pointer.current.ringY = y;
      } else {
        pointer.current.ringX += (x - pointer.current.ringX) * LERP;
        pointer.current.ringY += (y - pointer.current.ringY) * LERP;
      }

      if (ringPositionRef.current) {
        ringPositionRef.current.style.transform =
          `translate3d(${pointer.current.ringX}px, ${pointer.current.ringY}px, 0)`;
      }
      if (dotPositionRef.current) {
        dotPositionRef.current.style.transform =
          `translate3d(${x}px, ${y}px, 0)`;
      }
      frameId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("custom-cursor-target-change", onTargetChange);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("mouseleave", onWindowLeave);
    window.addEventListener("mouseenter", onWindowEnter);
    motionPreference.addEventListener("change", onMotionPreferenceChange);

    applyState();
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("custom-cursor-target-change", onTargetChange);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("mouseleave", onWindowLeave);
      window.removeEventListener("mouseenter", onWindowEnter);
      motionPreference.removeEventListener("change", onMotionPreferenceChange);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={rootRef} className="custom-cursor-root is-hidden" aria-hidden="true">
      <span ref={dotPositionRef} className="custom-cursor-position">
        <span className="custom-cursor-dot" />
      </span>
      <span
        ref={ringPositionRef}
        className="custom-cursor-position custom-cursor-ring-position"
      >
        <span className="custom-cursor-ring">
          <span ref={labelRef} className="custom-cursor-label" />
          <span className="custom-cursor-plus">+</span>
        </span>
      </span>
    </div>
  );
};

export default CustomCursor;
