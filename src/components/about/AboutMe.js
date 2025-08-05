import React, { useState } from 'react';
import './AboutMe.css';

export default function AboutMe() {
  const [expanded, setExpanded] = useState(false);

  const aboutShort = "I bring over 10 years of experience in the software industry, excelling in the development of high-quality code and innovative web applications tailored to user needs.";
  const aboutFull = `${aboutShort} Proficient in developing front-end systems using modern technologies like HTML, CSS, JavaScript, and React. I'm passionate about creating user-friendly interfaces and delivering optimal performance through clean and maintainable code.`;

  return (
    <div className="mb-4 text-start">
      <h6 className="fw-bold text-primary">About me</h6>
      <p className="small text-muted mb-0">
        {expanded ? aboutFull : aboutShort}
      </p>
      <button
        className="btn btn-link text-decoration-none small p-0"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Read Less' : 'Read More...'}
      </button>
    </div>
  );
}
