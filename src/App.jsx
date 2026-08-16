import React from "react";
import TemperatureConverter from "./Temperature";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-white to-blue-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <h1 className="mb-8 text-center text-4xl font-extrabold text-gray-800">
          🌡️ Temperature Converter
        </h1>

        <div className="rounded-3xl bg-white p-8 shadow-2xl transition duration-300 hover:shadow-blue-200">
          <TemperatureConverter />
        </div>

      </div>
    </div>
  );
}

export default App;