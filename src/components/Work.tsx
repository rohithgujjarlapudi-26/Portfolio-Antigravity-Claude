import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const Work = () => {
  useGSAP(() => {
    const boxes = document.querySelectorAll<HTMLElement>(".work-box");
    if (!boxes.length) return;

    const cardWidth = boxes[0].getBoundingClientRect().width;
    const numCards = boxes.length;
    const translateX = Math.max(0, cardWidth * (numCards - 1));
    const pinDistance = translateX + 1000;

    // Ensure TechStack is hidden before Work pin starts
    const techstack = document.querySelector<HTMLElement>(".techstack");
    if (techstack) {
      techstack.style.visibility = "hidden";
      techstack.style.opacity = "0";
      techstack.style.transition = "opacity 0.6s ease";
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${pinDistance}`,
        scrub: true,
        pin: true,
        id: "work",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // Only reveal TechStack AFTER Work pin fully completes
        onLeave: () => {
          const ts = document.querySelector<HTMLElement>(".techstack");
          if (ts) {
            ts.style.visibility = "visible";
            ts.style.opacity = "1";
          }
        },
        // Hide TechStack again if user scrolls back up into Work
        onLeaveBack: () => {
          const ts = document.querySelector<HTMLElement>(".techstack");
          if (ts) {
            ts.style.visibility = "hidden";
            ts.style.opacity = "0";
          }
        },
        onEnterBack: () => {
          const ts = document.querySelector<HTMLElement>(".techstack");
          if (ts) {
            ts.style.visibility = "hidden";
            ts.style.opacity = "0";
          }
        },
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              name: "Vz-GPT Platform",
              category: "AI Platform",
              tools: "LangGraph, FastAPI, Vertex AI",
              image: "/images/verizon.png",
            },
            {
              name: "GPT Next-Word Prediction",
              category: "Deep Learning",
              tools: "PyTorch, Transformers, LLMs",
              image: "/images/Gpt.png",
            },
            {
              name: "ETL Pipeline",
              category: "Data Engineering",
              tools: "Python, GCP, BigQuery, Dataflow",
              image: "/images/Cloud.png",
            },
            {
              name: "Gesture Recognition",
              category: "Computer Vision",
              tools: "MediaPipe, LightGBM, Python",
              image: "/images/Gesture.png",
            }
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
