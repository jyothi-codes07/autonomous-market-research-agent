import Navbar from "../components/Navbar";
import ReportCard from "../components/ReportCard";

function Results({ report, onBack }) {

  if (!report) {
    return null;
  }

  return (
    <>
      <Navbar />

      <main className="results">

        <div className="results-header">

          <button
            className="back-button"
            onClick={onBack}
          >
            ← New Research
          </button>

          <h1>Market Research Report</h1>

          <p>
            Startup Idea:
            <strong> {report.startupIdea}</strong>
          </p>

        </div>

        {/* Executive Summary */}
        <ReportCard title="📊 Executive Summary">
          <p>{report.executiveSummary}</p>
        </ReportCard>


        {/* Competitors */}
        <ReportCard title="🏢 Competitor Analysis">

          <div className="competitor-grid">

            {report.competitors.map((competitor) => (

              <div
                className="competitor"
                key={competitor.name}
              >

                <h3>{competitor.name}</h3>

                <p>{competitor.description}</p>

                <strong>
                  {competitor.pricing}
                </strong>

              </div>

            ))}

          </div>

        </ReportCard>


        {/* Reviews */}
        <ReportCard title="⭐ Customer Review Summary">

          <div className="two-column">

            <div>
              <h3>Positive Feedback</h3>

              <ul>
                {report.customerReviews.positive.map(
                  (review, index) => (
                    <li key={index}>{review}</li>
                  )
                )}
              </ul>
            </div>


            <div>
              <h3>Areas to Improve</h3>

              <ul>
                {report.customerReviews.negative.map(
                  (review, index) => (
                    <li key={index}>{review}</li>
                  )
                )}
              </ul>
            </div>

          </div>

        </ReportCard>


        {/* Trends */}
        <ReportCard title="📈 Market Trends">

          <div className="trend-grid">

            {report.marketTrends.map((trend) => (

              <div className="trend" key={trend.name}>

                <div className="trend-header">

                  <span>{trend.name}</span>

                  <strong>{trend.value}%</strong>

                </div>

                <div className="progress-bar">

                  <div
                    className="progress"
                    style={{
                      width: `${trend.value}%`
                    }}
                  ></div>

                </div>

              </div>

            ))}

          </div>

        </ReportCard>


        {/* SWOT */}
        <ReportCard title="🎯 SWOT Analysis">

          <div className="swot-grid">

            <div className="swot strength">
              <h3>Strengths</h3>

              <ul>
                {report.swot.strengths.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>


            <div className="swot weakness">
              <h3>Weaknesses</h3>

              <ul>
                {report.swot.weaknesses.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>


            <div className="swot opportunity">
              <h3>Opportunities</h3>

              <ul>
                {report.swot.opportunities.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>


            <div className="swot threat">
              <h3>Threats</h3>

              <ul>
                {report.swot.threats.map(
                  (item, index) => (
                    <li key={index}>{item}</li>
                  )
                )}
              </ul>
            </div>

          </div>

        </ReportCard>


        {/* Market Gap */}
        <ReportCard title="🔍 Market Gap">

          <p>{report.marketGap}</p>

        </ReportCard>


        {/* TAM SAM SOM */}
        <ReportCard title="💰 TAM / SAM / SOM">

          <div className="market-size">

            <div>
              <span>TAM</span>
              <strong>{report.tamSamSom.tam}</strong>
              <small>Total Addressable Market</small>
            </div>

            <div>
              <span>SAM</span>
              <strong>{report.tamSamSom.sam}</strong>
              <small>Serviceable Available Market</small>
            </div>

            <div>
              <span>SOM</span>
              <strong>{report.tamSamSom.som}</strong>
              <small>Serviceable Obtainable Market</small>
            </div>

          </div>

        </ReportCard>


        {/* Revenue */}
        <ReportCard title="💵 Revenue Opportunities">

          <ul className="large-list">

            {report.revenueOpportunities.map(
              (item, index) => (
                <li key={index}>{item}</li>
              )
            )}

          </ul>

        </ReportCard>


        {/* Recommendations */}
        <ReportCard title="🤖 AI Recommendations">

          <ol className="large-list">

            {report.recommendations.map(
              (item, index) => (
                <li key={index}>{item}</li>
              )
            )}

          </ol>

        </ReportCard>


        {/* PDF button */}
        <div className="download-section">

          <button
            className="download-button"
            onClick={() =>
              alert("PDF download will be connected during integration.")
            }
          >
            📄 Download Professional PDF
          </button>

        </div>

      </main>
    </>
  );
}

export default Results;