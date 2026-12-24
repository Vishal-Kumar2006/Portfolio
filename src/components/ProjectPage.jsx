import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";

import Reveal from "../Reveal.jsx";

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
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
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
            <div className="Project">
              <div className="detail">
                <div className="left-Part">
                  <div className="video">
                    <img
                      src={project.image}
                      className="project-video"
                      alt={`${project.name} preview`}
                    />
                  </div>
                </div>

                <div className="right-Part">
                  <Reveal>
                    <div className="right-Part-content">
                      <h2>{project.name.trim()}</h2>

                      <p className="description">{project.description}</p>

                      <div className="tech-stacks">
                        <b>Tech Stacks:</b> {project.techStack}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>

              <Reveal>
                <div className="project-links">
                  <div className="demo-link">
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
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
