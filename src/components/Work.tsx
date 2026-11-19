import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowOutward } from "react-icons/md";

interface Project {
  title: string;
  category: string;
  tools: string;
  image: string;
  link?: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Web Application",
    category: "Full Stack Application",
    tools: "Ruby on Rails, PostgreSQL, Devise",
    image: "/images/radix.png",
  },
  {
    title: "ProtFolio - ATS Resume Builder",
    category: "Web Application",
    tools: "React, TypeScript, Dexie.js, PDF.js, Tailwind CSS",
    image: "/images/resume-builder.png",
    link: "https://resume-builder-36zd.vercel.app/",
  },
];

const Work = () => {
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="work-list">
          {projects.map((project, index) => (
            <div className="work-item" key={index}>
              <div className="work-content">
                <div className="work-info">
                  <div className="work-number">
                    <h3>0{index + 1}</h3>
                  </div>
                  <div className="work-details">
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-title-link"
                        data-cursor="disable"
                      >
                        <h4>
                          {project.title}{" "}
                          <MdArrowOutward className="work-title-icon" />
                        </h4>
                      </a>
                    ) : (
                      <h4>{project.title}</h4>
                    )}
                    <p className="work-category">{project.category}</p>
                    <div className="work-tools">
                      <span className="tools-label">Tools & Features</span>
                      <p>{project.tools}</p>
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-live-link"
                        data-cursor="disable"
                      >
                        <span>Live Demo</span>
                        <MdArrowOutward />
                      </a>
                    )}
                  </div>
                </div>
                <div className="work-image-wrapper">
                  <WorkImage
                    image={project.image}
                    alt={project.title}
                    link={project.link}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
