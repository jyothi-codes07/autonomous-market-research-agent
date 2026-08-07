import { useState } from "react";

import Home from "./pages/Home";
import Results from "./pages/Results";

function App() {

  const [report, setReport] = useState(null);

  const handleReportGenerated = (newReport) => {
    setReport(newReport);
  };

  const handleBack = () => {
    setReport(null);
  };

  return (
    <>

      {report ? (

        <Results
          report={report}
          onBack={handleBack}
        />

      ) : (

        <Home
          onReportGenerated={handleReportGenerated}
        />

      )}

    </>
  );
}

export default App;