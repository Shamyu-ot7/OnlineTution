import React from "react";
import { useLiveClass } from "../contexts/LiveClassContext";

const LiveClass = () => {

  const {
    liveClasses,
    currentClass,
    joinClass,
    leaveClass
  } = useLiveClass();

  // ================= ACTIVE CLASS
  if (currentClass) {
    return (
      <div style={{ padding: 20 }}>
        <h2>Live Class Started</h2>

        <h3>{currentClass.subject}</h3>
        <p>Class: {currentClass.class}</p>
        <p>Teacher: {currentClass.teacher}</p>

        <h4>Meeting ID</h4>
        <p>{currentClass.meetingId}</p>

        <button onClick={leaveClass}>
          Leave Class
        </button>
      </div>
    );
  }

  // ================= CLASS LIST
  return (
    <div style={{ padding: 20 }}>
      <h2>Available Live Classes</h2>

      {liveClasses.length === 0 ? (
        <h3>No Live Classes Available</h3>
      ) : (
        liveClasses.map((cls) => (
          <div key={cls.id}
            style={{
              border: "1px solid #ccc",
              padding: 15,
              marginBottom: 15
            }}
          >
            <h3>{cls.subject}</h3>
            <p>Class: {cls.class}</p>
            <p>Teacher: {cls.teacher}</p>

            <button onClick={() => joinClass(cls)}>
              Join Class
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default LiveClass;