import "./navbar.css";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { id: "intro", label: "Home" },
  { id: "about", label: "About" },
  { id: "works", label: "Work" },
  { id: "contact", label: "Contact" },
];

const sectionGroups = {
  intro: ["intro"],
  about: ["about", "tech", "opensource"],
  works: ["works"],
  contact: ["contact"],
};

const Navbar = ({ introReady = true }) => {
  const [activeId, setActiveId] = useState("intro");

  useEffect(() => {
    const observed = new Map();
    const sectionIds = Object.values(sectionGroups).flat();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => observed.set(entry.target.id, entry.isIntersecting));
        const viewportCenter = window.innerHeight / 2;
        const visibleSections = sectionIds
          .map((id) => document.getElementById(id))
          .filter((section) => section && observed.get(section.id))
          .map((section) => ({
            section,
            navId: Object.entries(sectionGroups).find(([, ids]) => ids.includes(section.id))?.[0],
            distance: Math.abs(
              section.getBoundingClientRect().top +
                section.getBoundingClientRect().height / 2 -
                viewportCenter
            ),
          }))
          .filter((entry) => entry.navId)
          .sort((left, right) => left.distance - right.distance);

        if (visibleSections[0]) setActiveId(visibleSections[0].navId);
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(id);
  };

  return (
    <motion.nav
      className="navbar"
      initial={introReady ? false : { opacity: 0, y: 40 }}
      animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={introReady ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
      aria-hidden={!introReady}
      inert={!introReady}
      style={{ pointerEvents: introReady ? "auto" : "none" }}
    >
      {navItems.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`navItem${activeId === item.id ? " active" : ""}`}
          aria-current={activeId === item.id ? "page" : undefined}
          data-cursor="link"
          onClick={() => handleNavClick(item.id)}
        >
          {item.label}
        </button>
      ))}
    </motion.nav>
  );
};

export default Navbar;
