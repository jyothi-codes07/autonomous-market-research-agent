import axios from "axios";

// Backend URL
const API_URL = "http://localhost:5000/api";

// Temporary mock mode.
// Keep this true until backend is ready.
const USE_MOCK_DATA = true;

// Generate market research report
export const generateReport = async (startupIdea) => {
  // Mock mode
  if (USE_MOCK_DATA) {
    // Small delay to simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const { default: mockReport } = await import("../data/mockReport");

    return {
      ...mockReport,
      startupIdea
    };
  }

  // Real backend request
  const response = await axios.post(`${API_URL}/research`, {
    startupIdea
  });

  return response.data;
};