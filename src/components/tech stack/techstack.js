import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion, useReducedMotion } from "framer-motion";
import RevealHeading from "../RevealHeading";
import projects from "../works/projects";
import techStack from "../../data/techStack";
import { updateSpotlight } from "../sectionEffects";
import "./techstack.css";

const techAliases = {
  "Google Gemini": ["gemini"],
  HTML5: ["html"],
  CSS3: ["css"],
};

const projectNames = {
  VASOOLI: "Vasooli",
  QUICKCHAT: "QuickChat",
  CLASSLESS: "Classless",
  "CRISISMESH AI": "CrisisMesh AI",
  "AI REPLY": "AI Reply",
  PATHFINDER: "Pathfinder",
};

const findProjectUsage = (techName) => {
  const searchNames = [
    techName.toLocaleLowerCase(),
    ...(techAliases[techName] || []).map((alias) => alias.toLocaleLowerCase()),
  ];

  return projects
    .filter((project) =>
      project.tags.some((tag) => searchNames.includes(tag.toLocaleLowerCase()))
    )
    .map((project) => projectNames[project.shortTitle] || project.shortTitle);
};

const TechIcon = ({ item }) => {
  if (item.iconSrc) {
    return <img src={item.iconSrc} alt={item.name} />;
  }
  if (item.iconSet === "fontawesome") {
    return <FontAwesomeIcon icon={item.icon} aria-hidden="true" />;
  }
  const Icon = item.icon;
  return <Icon aria-hidden="true" />;
};

const TechStack = () => {
  const reducedMotion = useReducedMotion();

  return (
    <section id="tech" className="techSection">
      <div className="sectionShell techShell">
        <div className="techHeading">
          <span className="techEyebrow">TOOLS OF THE TRADE</span>
          <RevealHeading className="techTitle" distance={20}>
            Tech <span>Stack</span>
          </RevealHeading>
          <p className="techDesc">
            A focused set of technologies I use to build and ship products.
          </p>
        </div>

        <div className="techRows">
          {techStack.map((category, categoryIndex) => (
            <motion.article
              key={category.name}
              className="techRow"
              style={{ "--category-accent": category.accent }}
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : categoryIndex * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="techCategory">
                <span className="techCategoryIndex">
                  {String(categoryIndex + 1).padStart(2, "0")}
                </span>
                <h3>{category.name}</h3>
                <span className="techCategoryCount">
                  {String(category.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="techTiles">
                {category.items.map((item) => {
                  const usage = findProjectUsage(item.name);
                  return (
                    <div
                      key={item.name}
                      className="techTile spotlightCard"
                      data-cursor="link"
                      style={{
                        "--card-accent": category.accent,
                        "--tech-logo": item.color,
                      }}
                      onMouseMove={updateSpotlight}
                    >
                      <span className="techTileIcon">
                        <TechIcon item={item} />
                      </span>
                      <span className="techTileCopy">
                        <span className="techTileName">{item.name}</span>
                        {usage.length > 0 && (
                          <span className="techTileUsage" title={usage.join(" · ")}>
                            {usage.join(" · ")}
                          </span>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
