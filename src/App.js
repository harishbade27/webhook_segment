import React, { useState } from "react";
import SegmentModal from "./components/SegmentModal";
import "./App.css";

function App() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="app-container">
      <button className="open-modal-btn" onClick={() => setShowModal(true)}>
        Save Segment
      </button>

      {showModal && <SegmentModal onClose={() => setShowModal(false)} />}
    </div>
  );
}

export default App;
