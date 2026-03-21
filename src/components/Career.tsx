import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Associate Software Engineer</h4>
                <h5>Genzeon Technologies Pvt Ltd.</h5>
              </div>
              <h3>2023 – 2025</h3>
            </div>
            <p>
              Developed and maintained scalable web applications using Ruby on Rails and
              React.js following MVC architecture. Built reusable React.js components to improve frontend maintainability and
              user experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology</h4>
                <h5>Institute of Aeronautical Engineering</h5>
              </div>
              <h3>2018 – 2022</h3>
            </div>
            <p>
              Completed undergraduate studies with a focus on comprehensive software engineering principles and computer science fundamentals.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate Education</h4>
                <h5>Sri Chaitanya Junior College</h5>
              </div>
              <h3>2016 – 2018</h3>
            </div>
            <p>
              Completed higher secondary education, building a strong foundation in mathematics and sciences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
