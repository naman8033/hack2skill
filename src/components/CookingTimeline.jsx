import React, { useState } from "react";
import { Check } from "lucide-react";

export default function CookingTimeline({ todoList }) {
  const [completedTasks, setCompletedTasks] = useState({});

  if (!todoList || todoList.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "2rem", color: "var(--text-secondary)" }}>
        No tasks generated. Create a plan to see your daily schedule!
      </div>
    );
  }

  const handleToggleTask = (index) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div>
      <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: "1rem" }}>
        Follow this scheduled timeline to prepare, cook, and serve your meals efficiently.
      </p>

      <div className="timeline">
        {todoList.map((item, idx) => {
          const isDone = !!completedTasks[idx];

          return (
            <div className="timeline-item" key={idx}>
              <div 
                className={`timeline-marker ${isDone ? "checked" : "active"}`}
                onClick={() => handleToggleTask(idx)}
                style={{ cursor: "pointer" }}
              >
                {isDone && <Check size={14} />}
              </div>

              <div 
                className={`timeline-content ${isDone ? "checked" : ""}`}
                onClick={() => handleToggleTask(idx)}
                style={{ cursor: "pointer" }}
              >
                <span className="timeline-time">{item.time}</span>
                <span className={`timeline-text ${isDone ? "checked" : ""}`}>
                  {item.task}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
