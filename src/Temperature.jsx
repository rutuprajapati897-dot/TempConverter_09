import React, { useState } from "react";

function TemperatureConverter() {
  const [temperature, setTemperature] = useState("");
  const [unit, setUnit] = useState("C");
  const [result, setResult] = useState("");

  const convertTemperature = () => {
    if (temperature === "") {
      setResult("Please enter a temperature.");
      return;
    }

    const value = Number(temperature);

    if (unit === "C") {
      const fahrenheit = (value * 9) / 5 + 32;
      setResult(`${value}°C = ${fahrenheit.toFixed(2)}°F`);
    } else {
      const celsius = ((value - 32) * 5) / 9;
      setResult(`${value}°F = ${celsius.toFixed(2)}°C`);
    }
  };

  const clearConverter = () => {
    setTemperature("");
    setUnit("C");
    setResult("");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-100 via-white to-cyan-100 p-6">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-orange-200 to-cyan-200">
            <span className="text-4xl">🌡️</span>
          </div>

          <h1 className="text-3xl font-extrabold text-gray-800">
            Temperature Converter
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Convert Celsius and Fahrenheit easily
          </p>
        </div>

        {/* Temperature Input */}
        <label className="mb-2 block font-semibold text-gray-700">
          Enter Temperature
        </label>

        <input
          type="number"
          value={temperature}
          onChange={(e) => setTemperature(e.target.value)}
          placeholder="Enter temperature"
          className="mb-5 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200"
        />

        {/* Unit Selection */}
        <label className="mb-2 block font-semibold text-gray-700">
          Select Unit
        </label>

        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          className="mb-6 w-full rounded-xl border border-gray-300 bg-gray-50 p-4 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-2 focus:ring-cyan-200"
        >
          <option value="C">Celsius (°C)</option>
          <option value="F">Fahrenheit (°F)</option>
        </select>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={convertTemperature}
            className="flex-1 rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-orange-600 hover:shadow-lg active:scale-95"
          >
            Convert
          </button>

          <button
            onClick={clearConverter}
            className="flex-1 rounded-xl bg-gray-600 px-5 py-3 font-bold text-white shadow-md transition duration-200 hover:bg-gray-700 hover:shadow-lg active:scale-95"
          >
            Clear
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="mt-6 rounded-2xl bg-gradient-to-r from-orange-50 to-cyan-50 p-5 text-center shadow-inner">
            <p className="mb-1 text-sm font-medium text-gray-500">
              Conversion Result
            </p>

            <p className="text-xl font-extrabold text-orange-600">
              {result}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default TemperatureConverter;