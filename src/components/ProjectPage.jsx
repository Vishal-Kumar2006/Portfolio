<<<<<<< HEAD
import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
=======
import { Swiper, SwiperSlide } from "swiper/react";

>>>>>>> f69ee1e (Updating Styling)
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

<<<<<<< HEAD
import "./ProjectPage.css";
import "./Project.css";

// import required modules
=======
>>>>>>> f69ee1e (Updating Styling)
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

import Reveal from "../Reveal.jsx";

<<<<<<< HEAD
export default function ProjectPage({ projects }) {
  return (
    <>
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        coverflowEffect={{
          rotate: 50,
=======
import "./ProjectPage.css";

export default function ProjectPage({ projects }) {
  return (
    <div className="ProjectPage">
      <Swiper
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        slidesPerView="auto"
        spaceBetween={30}
        coverflowEffect={{
          rotate: 35,
>>>>>>> f69ee1e (Updating Styling)
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
<<<<<<< HEAD
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        loop={true}
        className="mySwiper">
        {projects.map((project) => (
          <SwiperSlide key={project.id}>
=======
        pagination={{ clickable: true }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={projects.length > 2}
        className="project-swiper">
        {projects.map((project) => (
          <SwiperSlide key={project.github}>
>>>>>>> f69ee1e (Updating Styling)
            <div className="Project">
              <div className="detail">
                <div className="left-Part">
                  <div className="video">
                    <img
                      src={project.image}
                      className="project-video"
<<<<<<< HEAD
                      alt={`${project.name} Image`}
=======
                      alt={`${project.name} preview`}
>>>>>>> f69ee1e (Updating Styling)
                    />
                  </div>
                </div>

                <div className="right-Part">
<<<<<<< HEAD
                  <div>
                    <h2>{project.name}</h2>
                    <Reveal>
                      <p className="description">{project.description}</p>
                    </Reveal>
                  </div>

                  <div className="tech-stacks">
                    <Reveal>
                      <b>Tech Stacks: </b> {project.techStack}
                    </Reveal>
                  </div>
=======
                  <Reveal>
                    <div className="right-Part-content">
                      <h2>{project.name.trim()}</h2>

                      <p className="description">{project.description}</p>

                      <div className="tech-stacks">
                        <b>Tech Stacks:</b> {project.techStack}
                      </div>
                    </div>
                  </Reveal>
>>>>>>> f69ee1e (Updating Styling)
                </div>
              </div>

              <Reveal>
                <div className="project-links">
                  <div className="demo-link">
<<<<<<< HEAD
                    <a className="project-link-anchor-tag" href={project.demo}>
                      Demo
                    </a>
                  </div>
                  <div className="github-link">
                    <a
                      className="project-link-anchor-tag"
                      href={project.github}>
                      Github Link
=======
                    <a
                      className="project-link-anchor-tag"
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer">
                      Live Demo
                    </a>
                  </div>

                  <div className="github-link">
                    <a
                      className="project-link-anchor-tag"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer">
                      GitHub Link
>>>>>>> f69ee1e (Updating Styling)
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
<<<<<<< HEAD
    </>
=======
    </div>
>>>>>>> f69ee1e (Updating Styling)
  );
}
