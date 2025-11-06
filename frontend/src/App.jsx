import { useState } from "react";
import WeatherModule from "./components/Weather";
import CurrencyConverter from "./components/Converter";
import QuoteGenerator from "./components/Quotes";
import "./components/style.css";

function App() {
  const [activeTab, setActiveTab] = useState("Weather");

  return (
    <div className="app-container">
      <h1 className="app-title">🌐 InfoHub</h1>

      <div className="tabs">
        {["Weather", "Converter", "Quotes"].map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="content-area">
        {activeTab === "Weather" && <WeatherModule />}
        {activeTab === "Converter" && <CurrencyConverter />}
        {activeTab === "Quotes" && <QuoteGenerator />}
      </div>
    </div>
  );
}

export default App;
