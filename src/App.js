import React, { useState } from "react";
import "./App.css";

function App() {
  const course = {
    title: "Learn MERN Stack",
    description:
      " This course helps learners build web applications using MongoDB, Express, React, and Node.js.",
    duration: "4 Hours",
    lessons: [
      {
        name: "Introduction",
        description: "Overview of MERN stack and course structure",
        duration: "20 mins",
      },
      {
        name: "Basics",
        description: "Fundamental concepts of React and backend basics",
        duration: "1 hour",
      },
      {
        name: "Advanced",
        description: "Advanced React patterns and backend integration",
        duration: "2 hours",
      },
      {
        name: "Summary",
        description: "Final project and recap",
        duration: "40 mins",
      },
    ],
  };

  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);

  const markCompleted = () => {
    if (
      selectedLesson &&
      !completedLessons.includes(selectedLesson.name)
    ) {
      setCompletedLessons([...completedLessons, selectedLesson.name]);
    }
  };

  return (
    <div className="lms-container">
      <h1 className="title">{course.title}</h1>
      <p className="description">{course.description}</p>

      <div className="course-info">
        <span><b>Duration:</b> {course.duration}</span>
        <span><b>Total Lessons:</b> {course.lessons.length}</span>
        <span>
          <b>Completed:</b> {completedLessons.length}
        </span>
      </div>

      <div className="content">
        <div className="lesson-list">
          <h2>Lessons</h2>
          {course.lessons.map((lesson, index) => (
            <div
              key={index}
              className={`lesson-item ${
                selectedLesson?.name === lesson.name ? "active" : ""
              }`}
              onClick={() => setSelectedLesson(lesson)}
            >
              {lesson.name}
            </div>
          ))}
        </div>

        <div className="lesson-details">
          {selectedLesson ? (
            <>
              <h2>{selectedLesson.name}</h2>
              <p>{selectedLesson.description}</p>
              <p>
                <b>Duration:</b> {selectedLesson.duration}
              </p>

              <button onClick={markCompleted}>
                {completedLessons.includes(selectedLesson.name)
                  ? "Completed ✔"
                  : "Mark as Completed"}
              </button>
            </>
          ) : (
            <p className="select-text">
              Select a lesson to view details
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
