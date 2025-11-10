// app/page.tsx
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Effect to lock body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    };
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isMenuOpen]);

  const navLinks = (
    <>
      <Link href="#">Design</Link>
      <Link href="#">Product</Link>
      <Link href="#">Plans</Link>
      <Link href="#">Business</Link>
      <Link href="#">Education</Link>
      <Link href="#">Help</Link>
    </>
  );

  const authButtons = (
    <div className="authButtons">
      <button className="headerBtn signUpBtn">Sign up</button>
      <button className="headerBtn logInBtn">Log in</button>
    </div>
  );

  return (
    <main className="main">
      <div className="background"></div>

      <header className="header">
        <div className="logo">Canva</div>

        {/* Desktop Navigation */}
        <nav className="navDesktop">
          {navLinks}
        </nav>
        <div className="authDesktop">
          {authButtons}
        </div>

        {/* Hamburger and Mobile Navigation */}
        <button className="hamburger" onClick={toggleMenu}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6H20M4 12H20M4 18H20" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        
        <div className={`navMobile ${isMenuOpen ? 'navMobileOpen' : ''}`}>
          {navLinks}
          {authButtons}
        </div>
      </header>

      <section className="hero">
        {/* Hero content */}
        <h1 className="title">
          A new era <br /> of imagination
        </h1>
        <p className="subtitle">
          Discover a whole new world of skills and tools designed to put your
          imagination to work.
        </p>
        <div className="actionButtons">
          <button className="heroBtn startBtn">
            Start designing for free
          </button>
          <button className="heroBtn exploreBtn">
            Explore our launches
          </button>
        </div>
      </section>

      {/* Footer content - now directly in main for individual positioning */}
      <svg
        className="tButton tButtonPosition"
        width="60"
        height="50"
        viewBox="0 0 60 50"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect className="tButtonRect" width="60" height="50" rx="10" />
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="tButtonText"
        >
          T
        </text>
      </svg>
      <svg
        className="gradCap gradCapPosition"
        width="80"
        height="70"
        viewBox="0 0 90 70"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(-15 45 35)">
          <path className="gradCapPath" d="M0 25 L45 0 L90 25 L45 50 Z" />
          <rect x="5" y="25" width="80" height="30" rx="5" className="gradCapRectBody" />
          <rect x="42" y="48" width="6" height="15" className="gradCapRectTassel" />
        </g>
      </svg>
    </main>
  );
}