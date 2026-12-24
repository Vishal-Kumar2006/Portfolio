import "./About.css";
import Reveal from "../Reveal";
import AutoIconSlider from "./AutoIconSlider.jsx";

import {
  SiC,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiGit,
  SiGithub,
  SiBootstrap,
} from "react-icons/si";
import { FaJava, FaPython } from "react-icons/fa";
import { RiTailwindCssLine } from "react-icons/ri";
import { FaPlug } from "react-icons/fa";
import { TbBrandVscode } from "react-icons/tb";
import { LuKeyRound } from "react-icons/lu";
import { LuDatabase } from "react-icons/lu";
import {
  LuBrainCircuit, // DSA
  LuBoxes, // OOP
  LuMonitor, // Operating Systems
} from "react-icons/lu";
import { BsDatabaseFillGear } from "react-icons/bs";

const About = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "Java", logo: <FaJava /> },
        { name: "C", logo: <SiC /> },
        { name: "C++", logo: <SiCplusplus /> },
        { name: "Python", logo: <FaPython /> },
        { name: "JavaScript", logo: <SiJavascript /> },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "HTML5", logo: <SiHtml5 /> },
        { name: "CSS3", logo: <SiCss3 /> },
        { name: "Bootstrap", logo: <SiBootstrap /> },
        { name: "React.js", logo: <SiReact /> },
        { name: "Tailwind CSS", logo: <RiTailwindCssLine /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", logo: <SiNodedotjs /> },
        { name: "Express.js", logo: <SiExpress /> },
        { name: "REST API's", logo: <FaPlug /> },
        { name: "JWT", logo: <LuKeyRound /> },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", logo: <SiMongodb /> },
        { name: "MySQL", logo: <SiMysql /> },
        { name: "NoSQL", logo: <LuDatabase /> },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", logo: <SiGit /> },
        { name: "GitHub", logo: <SiGithub /> },
        { name: "VS Code", logo: <TbBrandVscode /> },
        ,
      ],
    },
    {
      title: "Core Concepts",
      skills: [
        { name: "DSA", logo: <LuBrainCircuit /> },
        { name: "OOP", logo: <LuBoxes /> },
        { name: "DBMS", logo: <BsDatabaseFillGear /> },
        { name: "Operating Systems", logo: <LuMonitor /> },
      ],
    },
  ];

  return (
    <section className="About" id="about">
      <div className="summary">
        <Reveal>
          <p className="profile-description">
            I'm a passionate developer with a background in BCA. I started
            coding with C & C++, then explored Data Structures, Algorithms, and
            Web Development. Solving complex problems and building interactive
            web applications excites me!
          </p>
        </Reveal>

        <Reveal>
          <p>
            I'm a Backend-focused MERN Stack Developer with strong
            problem-solving skills (1100+ DSA problems solved on LeetCode). I
            specialize in building secure, scalable web applications using
            Node.js, Express, and MongoDB.
          </p>
        </Reveal>

        <Reveal>
          <p>
            I have developed multiple full-stack projects with real-world
            features like authentication, role-based authorization, REST APIs,
            and database design.
          </p>
        </Reveal>

        <Reveal>
          <p>
            My focus is on writing clean backend logic, designing efficient
            APIs, and solving complex problems with optimized solutions.
          </p>
        </Reveal>
      </div>

      <div className="about-sections skills-strength">
        <Reveal>
          <h3>Technical Skills</h3>
          <hr />
        </Reveal>

        <ul className="lists">
          <li>
            🚀 <b>Languages:</b> Java, JavaScript
          </li>
          <li>
            🔥 <b>Frontend:</b> HTML, CSS, Bootstrap, React.js
          </li>
          <li>
            ⚙️ <b>Backend:</b> Node.js, Express.js, REST APIs, JWT
          </li>
          <li>
            🗄️ <b>Databases:</b> MongoDB, MySQL
          </li>
          <li>
            📚 <b>Core:</b> DSA, OOP, DBMS, OS
          </li>
          <li>
            🛠️ <b>Tools:</b> Git, GitHub, Postman, VS Code
          </li>
        </ul>
      </div>

      <div className="about-sections highlights">
        <Reveal>
          <h3>Key Highlights</h3>
          <hr />
        </Reveal>

        <ul className="lists">
          <li>
            💡 <b>Solved 1000+ DSA</b> problems on LeetCode
          </li>
          <li>
            🚀 Built 15+ projects and <b>6+ full-stack MERN applications</b>
          </li>
          <li>
            🔐 Built secure apps using JWT Authentication & Role-Based Access
          </li>
          <li>📦 Developed REST APIs with full CRUD functionality</li>
          <li>⚡ Designed MongoDB schemas for real-world applications</li>
        </ul>
      </div>

      <div className="about-sections extra">
        <h3>Beyond Code</h3>
        <hr />
        <p>
          I enjoy storytelling, filmmaking, and writing. These interests help me
          think creatively and build user-focused applications with better
          design and experience.
        </p>
      </div>

      <section className="skills-showcase">
        <h1 className="skills-showcase-h1">Tech Stack & Skills I Work With</h1>
        <p className="skills-showcase-p">
          From frontend to backend, the technologies that power my development.
        </p>

        <div className="skill-grid">
          {skillCategories.map((category) => (
            <Reveal key={category.title}>
              <div className="skill-category">
                <AutoIconSlider title={category.title} arr={category.skills} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </section>
  );
};

export default About;
