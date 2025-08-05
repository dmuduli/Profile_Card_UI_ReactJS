import React, { useState } from 'react';
import './TechStack.css';

import bootstrapIcon from '../../assets/images/bootstrap_icon.svg';
import css3Icon from '../../assets/images/css3_icon.svg';
import figmaIcon from '../../assets/images/figma_icon.svg';
import githubIcon from '../../assets/images/github_icon.svg';
import html5Icon from '../../assets/images/html5_icon.svg';
import jsIcon from '../../assets/images/js_icon.svg';
import materialuiIcon from '../../assets/images/material_ui_icon.svg';
import reactjsIcon from '../../assets/images/react_js_icon.svg';
import tailwindcssIcon from '../../assets/images/tailwind_css_icon.svg';

export default function TechStack() {
  const [view, setView] = useState('grid');

  const techStackIcon = [
    { name: "HTML5", icon: html5Icon },
    { name: "CSS3", icon: css3Icon },
    { name: "Bootstrap", icon: bootstrapIcon },
    { name: "Material UI", icon: materialuiIcon },
    { name: "Tailwind", icon: tailwindcssIcon },
    { name: "JavaScript", icon: jsIcon },
    { name: "React JS", icon: reactjsIcon },
    { name: "Github", icon: githubIcon },
    { name: "Figma", icon: figmaIcon }
  ];

  return (
    <div className="tech-stack-section">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="fw-bold text-white mb-0">Tech Stack</h4>
        <select
          className="form-select form-select-sm w-auto"
          value={view}
          onChange={(e) => setView(e.target.value)}
        >
          <option value="grid">Grid View</option>
          <option value="list">List View</option>
        </select>
      </div>

      <div className={`tech-stack-items-${view} gap-2`}>
        {techStackIcon.map((tech, index) => (
          <div
            key={index}
            className="tech-item py-1 px-2 d-flex align-items-center gap-2 text-white"
          >
            <img src={tech.icon} alt={tech.name} width="20" height="20" />
            <span>{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
