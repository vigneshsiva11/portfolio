import { useEffect, useRef, useState } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import RevealHeading from "../RevealHeading";
import projects from "./projects";
import "./works.css";

const ProjectsAccordion = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const hoverTimer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(hoverTimer.current);
    },
    []
  );

  useEffect(() => {
    window.dispatchEvent(new Event("custom-cursor-target-change"));
  }, [activeIndex]);

  const activateOnHover = (index) => {
    if (window.matchMedia("(max-width: 1023px)").matches) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActiveIndex(index), 80);
  };

  const activateOnFocus = (index) => {
    window.clearTimeout(hoverTimer.current);
    setActiveIndex(index);
  };

  const activateOnClick = (index) => {
    window.clearTimeout(hoverTimer.current);
    setActiveIndex((current) =>
      window.matchMedia("(max-width: 1023px)").matches && current === index
        ? null
        : index
    );
  };

  const handlePanelKeyDown = (event, index) => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target === event.currentTarget
    ) {
      event.preventDefault();
      activateOnClick(index);
    }
  };

  return (
    <section id="works" className="worksSection">
      <div className="worksShell">
        <RevealHeading className="worksTitle">
          Selected <span>Work</span>
        </RevealHeading>
        <p className="workDesc">
          A few things I have built, explored, and brought to life.
        </p>

        <div className="workCards" aria-label="Selected projects">
          {projects.map((project, index) => {
            const isActive = activeIndex === index;
            const projectNumber = String(index + 1).padStart(2, "0");

            return (
              <article
                key={project.shortTitle}
                className="workCard"
                data-active={isActive}
                style={{ "--project-accent": project.accent }}
                tabIndex={0}
                role="button"
                aria-expanded={isActive}
                aria-label={`${project.shortTitle}${isActive ? ", expanded" : ", collapsed"}`}
                data-cursor="project"
                data-cursor-active={isActive}
                data-cursor-accent={project.accent}
                data-cursor-label={isActive ? "" : "VIEW"}
                onMouseEnter={() => activateOnHover(index)}
                onMouseLeave={() => window.clearTimeout(hoverTimer.current)}
                onFocus={(event) => {
                  if (event.target === event.currentTarget) {
                    activateOnFocus(index);
                  }
                }}
                onClick={(event) => {
                  if (!event.target.closest("a, button")) {
                    window.clearTimeout(hoverTimer.current);
                    setActiveIndex(index);
                  }
                }}
                onKeyDown={(event) => handlePanelKeyDown(event, index)}
              >
                <span className="workNoise" aria-hidden="true" />
                <span className="workIndex" aria-hidden="true">
                  {projectNumber}
                </span>
                {!isActive && (
                  <button
                    type="button"
                    className="workExpand"
                    aria-label={`Expand ${project.shortTitle}`}
                    aria-expanded={false}
                    data-cursor="project-plus"
                    onClick={() => activateOnClick(index)}
                  >
                    <span aria-hidden="true">+</span>
                  </button>
                )}
                <span className="workCollapsedTitle" aria-hidden="true">
                  {project.shortTitle}
                </span>

                <div
                  className="workExpandedContent"
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <div className="workExpandedInner">
                    <p className="workEyebrow">
                      {projectNumber} <span>·</span> PRJ / 26
                    </p>
                    <h3 className="workProjectTitle">{project.shortTitle}</h3>
                    <p className="workProjectSubtitle">{project.subtitle}</p>
                    <p className="workProjectDescription">
                      {project.description}
                    </p>
                    <ul className="workTechStack" aria-label="Technology stack">
                      {project.tags.slice(0, 5).map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="workActions">
                      <a
                        className="workActionBtn"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.shortTitle} on GitHub`}
                        data-cursor="link"
                        onClick={(event) => event.stopPropagation()}
                      >
                        <FaGithub aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                      {project.live && (
                        <a
                          className="workActionBtn"
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.shortTitle} live demo`}
                          data-cursor="link"
                          onClick={(event) => event.stopPropagation()}
                        >
                          <FaExternalLinkAlt aria-hidden="true" />
                          <span>Live demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsAccordion;
