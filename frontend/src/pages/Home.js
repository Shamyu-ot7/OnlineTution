import React, { useState, useEffect, useCallback } from "react";
import "../styles/home.css";
import { MdMenuBook, MdVerified } from "react-icons/md";
import { FaChalkboardTeacher, FaVideo, FaGlobe } from "react-icons/fa";
import { AiOutlineUserSwitch } from "react-icons/ai";
import { IoSearchOutline } from "react-icons/io5";
import Footer from "../components/Footer";

import hero1 from "../assets/HeroBanner.jpg";
import hero2 from "../assets/HeroBanner2.jpg";
import hero3 from "../assets/HeroBanner3.jpg";

const heroImages = [
  {
    image: hero1,
    title: (
      <>
        Upgrade Your Career with <span className="highlight">Elite Tech Mentors</span>
      </>
    ),
    description:
      "Master in-demand IT skills with expert-led training. Join thousands of professionals accelerating their tech careers.",
    buttonText: "Start Learning"
  },
  {
    image: hero2,
    title: (
      <>
        Learn <span className="highlight">Tech Skills</span> From Anywhere
      </>
    ),
    description:
      "Upskill on your own schedule with flexible online classes designed for working professionals.",
    buttonText: "Browse Courses"
  },
  {
    image: hero3,
    title: (
      <>
        Work with <span className="highlight">Industry Experts</span>
      </>
    ),
    description:
      "Train with engineers from top tech companies who teach real-world skills that get you hired.",
    buttonText: "Meet Mentors"
  }
];

function Home() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handlePrev = useCallback(function () {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(function (prev) {
      return prev === 0 ? heroImages.length - 1 : prev - 1;
    });
  }, [isTransitioning]);

  const handleNext = useCallback(function () {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(function (prev) {
      return prev === heroImages.length - 1 ? 0 : prev + 1;
    });
  }, [isTransitioning]);

  useEffect(
    function () {
      if (!isSearchFocused) {
        const timer = setInterval(function () {
          handleNext();
        }, 6000);
        return function () {
          clearInterval(timer);
        };
      }
    },
    [handleNext, isSearchFocused]
  );

  useEffect(
    function () {
      const timer = setTimeout(function () {
        setIsTransitioning(false);
      }, 600);
      return function () {
        clearTimeout(timer);
      };
    },
    [currentIndex]
  );

  const techSubjects = [
    "Java",
    "JavaScript",
    "HTML",
    "CSS",
    "Python",
    "MERN Stack",
    "Cloud Computing",
    "Automation Testing",
    "Data Science",
    "DSA",
    "AI"
  ];

  return (
    <div className="home-container">
      {/* Hero Carousel */}
      <section className="hero-carousel">
        <div className="carousel-wrapper">
          {heroImages.map(function (item, index) {
            return (
              <div
                key={index}
                className={
                  "carousel-slide " + (index === currentIndex ? "active" : "")
                }
                style={{ backgroundImage: "url(" + item.image + ")" }}
              >
                <div className="slide-overlay"></div>
                <div className="carousel-content">
                  <h1 className="slide-title">{item.title}</h1>
                  <p className="slide-description">{item.description}</p>
                  <button className="cta-button">{item.buttonText}</button>

                  <div className="search-box">
                    <IoSearchOutline className="search-icon" />
                    <input
                      type="text"
                      placeholder="Search skills, tech stacks, roles..."
                      onFocus={function () {
                        setIsSearchFocused(true);
                      }}
                      onBlur={function () {
                        setIsSearchFocused(false);
                      }}
                    />
                    <button className="search-button">Find Courses</button>
                  </div>

                  <div className="category-tags">
                    {techSubjects.map(function (subject) {
                      return (
                        <span key={subject} className="subject-tag">
                          {subject}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}

          <button className="arrow left" onClick={handlePrev}>
            <span>&#10094;</span>
          </button>
          <button className="arrow right" onClick={handleNext}>
            <span>&#10095;</span>
          </button>

          <div className="carousel-dots">
            {heroImages.map(function (_, index) {
              return (
                <button
                  key={index}
                  className={
                    "dot " + (index === currentIndex ? "active" : "")
                  }
                  onClick={function () {
                    setCurrentIndex(index);
                  }}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="about-section">
        <div className="section-container">
          <h2>Empowering IT Professionals for the Future</h2>
          <p>
            We help software developers, testers, cloud engineers and data
            scientists upskill with job-ready technologies.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-container">
          <div className="card-grid">
            <div className="feature-card">
              <MdMenuBook />
              <h3>Full Stack Curriculum</h3>
              <p>From frontend to backend, cloud to AI — everything in one place.</p>
            </div>
            <div className="feature-card">
              <FaVideo />
              <h3>Live & Recorded Sessions</h3>
              <p>Attend live or watch later anytime.</p>
            </div>
            <div className="feature-card">
              <FaChalkboardTeacher />
              <h3>Industry Mentors</h3>
              <p>Learn from working professionals.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
