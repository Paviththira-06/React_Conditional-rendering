import { useState } from "react";

const App = () => {
  // State for conditional rendering
  const [conditionalRendering, setConditionalRendering] = useState(false);

  // Toggle function
  const toggleContent = () => {
    setConditionalRendering(!conditionalRendering);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Conditional Rendering Example</h1>

      <button
        onClick={toggleContent}
        className="bg-white text-blue-900 font-semibold px-6 py-2 rounded shadow hover:bg-gray-200 transition"
      >
        {conditionalRendering ? "Hide Content" : "Show Content"}
      </button>

      {/* Conditional content */}
      {conditionalRendering && (
        <div className="mt-6 p-4 bg-blue-800 rounded shadow text-center">
          <p>This content is displayed conditionally</p>
        </div>
      )}
    </div>
  );
};

export default App;
