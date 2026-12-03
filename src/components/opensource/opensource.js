import { FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import RevealHeading from "../RevealHeading";
import openSource from "../../data/openSource";
import { updateSpotlight } from "../sectionEffects";
import "./opensource.css";

const OpenSource = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="opensource" className="openSourceSection">
      <div className="sectionShell openSourceShell">
        <div className="openSourceHeading">
          <span className="openSourceEyebrow">GIVING BACK</span>
          <RevealHeading className="openSourceTitle" distance={20}>
            Open <span>Source</span>
          </RevealHeading>
        </div>

        <article className="openSourceFeature">
          <div className="openSourceTopBand">
            <div className="openSourceInfo">
              <p className="openSourceLabel">CONTRIBUTING TO</p>
              <h3>{openSource.repo}</h3>
              <span className="openSourceArea">{openSource.area}</span>
              <p className="openSourceBlurb">{openSource.blurb}</p>
            </div>
            <div className="openSourceActions">
              <a
                className="openSourceLink"
                href={openSource.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                aria-label={`View ${openSource.repo} repository`}
              >
                <FaGithub aria-hidden="true" />
                <span>View repository</span>
                <FaExternalLinkAlt className="openSourceExternal" aria-hidden="true" />
              </a>
              <a
                className="openSourceLink openSourceLinkSecondary"
                href={openSource.prsUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                aria-label="View all my Apache Arrow Rust pull requests"
              >
                <span>All my PRs</span>
                <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="openSourceDivider" />

          <div className="openSourcePrs" aria-label="Pull requests">
            {openSource.prs.map((pr, index) => (
              <motion.article
                key={pr.number}
                className="prCard spotlightCard"
                style={{ "--card-accent": "#34D399" }}
                data-cursor="link"
                onMouseMove={updateSpotlight}
                initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="prCardMeta">
                  <span className="prNumber">#{pr.number}</span>
                  {pr.status && (
                    <span className={`prStatus prStatus-${pr.status.toLowerCase()}`}>
                      <span className="prStatusDot" aria-hidden="true" />
                      {pr.status}
                    </span>
                  )}
                </div>
                <h4 className="prTitle">{pr.title}</h4>
                <p className="prSummary">{pr.summary}</p>
                <a
                  className="prViewLink"
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  aria-label={`View pull request #${pr.number}`}
                >
                  View PR <FaExternalLinkAlt aria-hidden="true" />
                </a>
              </motion.article>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
};

export default OpenSource;
