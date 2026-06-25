import React, { useState } from "react";

function FeedbackCollector() {
  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(0);

  const handleFeedback = (type) => {
    setFeedback(type);
    setCount(count + 1);
  };

  return (
    <div>
      <h2>Feedback Collector</h2>

      <button onClick={() => handleFeedback("Good")}>
        😊 Good
      </button>

      <button onClick={() => handleFeedback("Average")}>
        😐 Average
      </button>

      <button onClick={() => handleFeedback("Poor")}>
        😞 Poor
      </button>

      <h3>Selected Feedback: {feedback}</h3>

      <p>Total Feedback Given: {count}</p>

      {feedback === "Good" && (
        <p>Thank you for your positive feedback!</p>
      )}

      {feedback === "Average" && (
        <p>We'll try to improve.</p>
      )}

      {feedback === "Poor" && (
        <p>Sorry for the inconvenience.</p>
      )}
    </div>
  );
}

export default FeedbackCollector;