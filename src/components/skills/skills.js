import { useEffect, useRef, useState } from "react";
import { FaAward, FaCodeBranch, FaFolderOpen, FaLayerGroup } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import RevealHeading from "../RevealHeading";
import projects from "../works/projects";
import openSource from "../../data/openSource";
import { updateSpotlight } from "../sectionEffects";
import "./skills.css";

const statItems = [
  { label: "Projects", value: projects.length, icon: FaFolderOpen },
  { label: "Technologies", value: 14, icon: FaLayerGroup },
  { label: "Open-source PRs", value: openSource.prs.length, icon: FaCodeBranch },
  { label: "Certifications", value: 3, icon: FaAward },
];

const CountUp = ({ value, started, reducedMotion }) => {
  const [count, setCount] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (!started) return undefined;
    if (reducedMotion) {
      setCount(value);
      return undefined;
    }

    let frameId;
    const startTime = performance.now();
    const duration = 1200;

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.round(value * (1 - (1 - progress) ** 3)));
      if (progress < 1) frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [reducedMotion, started, value]);

  return <>{count}+</>;
};

const Skills = () => {
  const [countStarted, setCountStarted] = useState(false);
  const statsRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const statsGrid = statsRef.current;
    if (!statsGrid || countStarted) return undefined;
    if (typeof IntersectionObserver === "undefined") {
      setCountStarted(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCountStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(statsGrid);
    return () => observer.disconnect();
  }, [countStarted]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="about" className="skillsSection">
      <div className="sectionShell skillsShell">
        <div className="skillsSplit">
          <div className="skillsLeft">
            <motion.div
              className="skillsCopy"
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="skillsEyebrow">WHO I AM</span>
              <RevealHeading className="skillsTitle" distance={20}>
                About <span>Me</span>
              </RevealHeading>
              <p className="skillsDesc">
                I&apos;m Vignesh, a final-year Information Science student at Bannari Amman Institute of Technology. I build{" "}
                <strong>full-stack web apps</strong> with{" "}
                <strong>React, TypeScript, Node.js and MongoDB</strong>, and I enjoy adding{" "}
                <strong>AI and machine learning</strong> (Gemini, Hugging Face, ML algorithms) to products that solve real problems. I build projects for hackathons, and I contribute to{" "}
                <strong>open source</strong> through{" "}
                <strong>Apache Arrow-rs</strong>.
              </p>
              <div className="skillsActions">
                <button type="button" className="aboutAction" data-cursor="link" onClick={() => scrollTo("works")}>
                  View my work
                </button>
                <button type="button" className="aboutAction aboutActionSecondary" data-cursor="link" onClick={() => scrollTo("opensource")}>
                  Open source
                </button>
              </div>
            </motion.div>
          </div>

          <div className="skillsRight">
            <div className="skillsStatsGrid" ref={statsRef}>
              {statItems.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.article
                    key={stat.label}
                    className="statCard spotlightCard"
                    style={{ "--card-accent": ["#38BDF8", "#F59E0B", "#34D399", "#A78BFA"][index] }}
                    data-cursor="link"
                    onMouseMove={updateSpotlight}
                    initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.55,
                      delay: reducedMotion ? 0 : index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Icon className="statIcon" aria-hidden="true" />
                    <h3>
                      <CountUp value={stat.value} started={countStarted} reducedMotion={reducedMotion} />
                    </h3>
                    <p>{stat.label}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
