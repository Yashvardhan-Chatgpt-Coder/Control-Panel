import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WebsiteControlPanel from "./components/WebsiteControlPanel";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<WebsiteControlPanel />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;