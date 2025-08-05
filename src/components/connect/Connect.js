import React from 'react';
import './Connect.css';
import twitterIcon from'../../assets/images/twitter-x.svg';

export default function Connect() {
  const socialLinks=[
    { href: 'https://instagram.com', icon: 'bi bi-instagram' },
    { href: 'https://linkedin.com', icon: 'bi bi-linkedin' },
    { href: 'https://x.com', iconType: 'image', icon: twitterIcon },
    { href: 'https://github.com', icon: 'bi bi-github' },
    { href: 'https://youtube.com', icon: 'bi bi-youtube' },
    { href: 'mailto:someone@example.com', icon: 'bi bi-envelope-fill' }
  ];
  return (
    <div className='border-top pt-4 mt-4'>
      <h5 className='fw-bold text-dark text-center mb-4'>Connect</h5>
      <div className="mt-3 d-flex justify-content-center gap-3">
        {socialLinks.map((link, index) => (
          <a href={link.href} key={index} target="_blank" rel="noopener noreferrer" className="text-dark fs-5">
            {link.iconType === 'image' ? (
              <img src={link.icon} alt="icon" width="18" height="18" />
            ) : (
              <i className={link.icon}></i>
            )}
          </a>
        ))}
      </div>
    </div>
  );
}
