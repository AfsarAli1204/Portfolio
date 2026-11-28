import "./Education.css";

function Education() {
  return (
    <section className="education-section" id="education">

      <div className="section-title">
        <p>My Academic Background</p>
        <h2>Education</h2>
        <span></span>
      </div>

      <div className="education-container">

        {/* MCA */}
        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div className="education-content">
            <h3>Master of Computer Applications (MCA) | 2024 - 2026</h3>

            <h4>Software Development</h4>

            <p className="education-university">
              Sri Balaji University, Pune
              <br /><br />
              <b>CGPA: 8.13</b>
            </p>

            <p className="education-status">
              Completed
            </p>
          </div>

        </div>


        {/* BSc */}
        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div className="education-content">
            <h3>BSc Computer Science | 2021 - 2024</h3>

            <p className="education-university">
              Hemchand Yadav University, Durg, Chhattisgarh.
              <br /><br />
              <b>Percentage: 70.28%</b>
            </p>

            <p className="education-status">
              Completed
            </p>
          </div>

        </div>

        {/* 12ht */}
        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div className="education-content">
            <h3>12th science | 2020 - 2021</h3>

            <p className="education-university">
              Govt. High Secondary School Ahiwara Durg CG
              <br /><br />
              <b>Percentage: 94.2%</b>
            </p>

            <p className="education-status">
              Completed
            </p>
          </div>

        </div>

        {/* 10th */}
        <div className="education-card">

          <div className="education-icon">
            🎓
          </div>

          <div className="education-content">
            <h3>10th General | 2020 - 2020</h3>

            <p className="education-university">
              Hemchand Yadav University, Durg, Chhattisgarh.
              <br /><br />
              <b>Percentage: 68.83%</b>
            </p>

            <p className="education-status">
              Completed
            </p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Education;