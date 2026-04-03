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
                <h4>Committee Head</h4>
                <h5>AARUUSH Tech Fest</h5>
              </div>
              <h3>2022-24</h3>
            </div>
            <p>
              Served as the Committee Head for the annual Technology Fest, leading and supervising a team of 50-100 juniors in managing campus-wide decorations and event execution.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Program Analyst Intern</h4>
                <h5>Cognizant</h5>
              </div>
              <h3>2024-25</h3>
            </div>
            <p>
              Learned data warehousing and built ETL pipelines on Google Cloud Platform using BigQuery and Cloud Storage. Worked with big data technologies like Hadoop and Spark, and implemented real-time data streaming using Apache Kafka.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE-1</h4>
                <h5>Verizon</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributed to Vz-GPT, a production-grade AI agent platform. Designed and implemented AI-driven reporting agents using LangGraph, Python, FastAPI, and Google Vertex AI to automate analytics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
