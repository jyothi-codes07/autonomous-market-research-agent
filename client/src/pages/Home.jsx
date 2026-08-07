import { useState } from "react";
import Navbar from "../components/Navbar";
import AgentProgress from "../components/AgentProgress";
import LoadingScreen from "../components/LoadingScreen";
import { generateReport } from "../services/api";

function Home({ onReportGenerated }) {

  const [startupIdea, setStartupIdea] = useState("");

  const [loading, setLoading] = useState(false);

  const [currentAgent, setCurrentAgent] = useState(0);

  const handleGenerate = async () => {

    if (!startupIdea.trim()) {
      alert("Please enter your startup idea.");
      return;
    }

    setLoading(true);
    setCurrentAgent(0);

    // Simulate agents working one after another
    for (let i = 0; i < 7; i++) {

      setCurrentAgent(i);

      await new Promise((resolve) =>
        setTimeout(resolve, 700)
      );
    }

    try {

      const report = await generateReport(startupIdea);

      onReportGenerated(report);

    } catch (error) {

      console.error("Report generation failed:", error);

      alert("Unable to generate report.");

    } finally {

      setLoading(false);

    }
  };

  return (
    <>
      <Navbar />

      <main className="home">

        {!loading ? (

          <div className="hero">

            <div className="hero-badge">
              🚀 AI-Powered Market Research
            </div>

            <h1>
              Turn Your Startup Idea
              <span> Into Market Intelligence</span>
            </h1>

            <p>
              Enter your startup idea and let autonomous AI agents
              analyze competitors, pricing, trends, customers and
              market opportunities.
            </p>

            <div className="input-container">

              <textarea
                value={startupIdea}
                onChange={(e) =>
                  setStartupIdea(e.target.value)
                }
                placeholder="Example: I want to build an AI fitness app..."
              />

              <button onClick={handleGenerate}>
                Generate Market Research →
              </button>

            </div>

          </div>

        ) : (

          <div className="research-area">

            <LoadingScreen />

            <AgentProgress
              currentAgent={currentAgent}
            />

          </div>

        )}

      </main>
    </>
  );
}

export default Home;