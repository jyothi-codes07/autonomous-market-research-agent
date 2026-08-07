const agents = [
  "Research Agent",
  "Competitor Agent",
  "Pricing Agent",
  "Review Agent",
  "Trend Agent",
  "SWOT Agent",
  "Recommendation Agent"
];

function AgentProgress({ currentAgent }) {
  return (
    <div className="agent-container">

      <h2>AI Research Team</h2>

      <p className="agent-subtitle">
        Multiple AI agents are analyzing your startup idea
      </p>

      <div className="agents">
        {agents.map((agent, index) => {
          let status = "waiting";

          if (index < currentAgent) {
            status = "completed";
          } else if (index === currentAgent) {
            status = "working";
          }

          return (
            <div className={`agent ${status}`} key={agent}>

              <div className="agent-icon">
                {status === "completed"
                  ? "✓"
                  : status === "working"
                  ? "⚡"
                  : "○"}
              </div>

              <div>
                <strong>{agent}</strong>

                <p>
                  {status === "completed"
                    ? "Completed"
                    : status === "working"
                    ? "Analyzing..."
                    : "Waiting"}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

export default AgentProgress;