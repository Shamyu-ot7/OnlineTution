import React, { useState } from "react";
import { useLiveClass } from "../contexts/LiveClassContext";
import { FaVideo, FaStop, FaPlay, FaUsers, FaClock, FaCircle, FaChalkboardTeacher, FaExclamationTriangle } from "react-icons/fa";
import { generateRoomName, openJitsiInNewTab } from "../utils/jitsiUtils";

const LiveClass = () => {
  const { liveClasses, currentClass, endedClasses, startLiveClass, endLiveClass, joinClass, leaveClass } = useLiveClass();
  const userRole = localStorage.getItem("userRole");
  const isTrainee = userRole === "trainee";

  const [showStartForm, setShowStartForm] = useState(false);
  const [startingClass, setStartingClass] = useState(false);
  const [form, setForm] = useState({ subject: "", className: "" });

  const getTraineeData = () => {
    try {
      const t = localStorage.getItem("teacher");
      if (t) return JSON.parse(t);
      const u = localStorage.getItem("user");
      if (u) { const p = JSON.parse(u); return { ...p, id: p._id || p.id }; }
      return null;
    } catch { return null; }
  };

  const trainee = getTraineeData();

  const handleStartClass = async (e) => {
    e.preventDefault();
    if (!form.subject || !form.className) { alert("Please fill all fields."); return; }
    if (!trainee) { alert("Trainee data not found. Please login again."); return; }

    setStartingClass(true);
    try {
      const traineeId = trainee._id || trainee.id;
      const roomName = generateRoomName(form.subject, form.className, traineeId);
      const classData = {
        subject: form.subject,
        teacher: `${trainee.firstName || ""} ${trainee.lastName || ""}`.trim(),
        teacherId: traineeId,
        class: form.className,
        roomName,
        jitsiUrl: `https://meet.jit.si/${roomName}`
      };
      await startLiveClass(classData);
      openJitsiInNewTab(roomName, `${trainee.firstName || "Trainee"} (Trainee)`, form.subject, form.className);
      setShowStartForm(false);
      setForm({ subject: "", className: "" });
    } catch (err) {
      alert("Failed to start class. Please try again.");
    } finally {
      setStartingClass(false);
    }
  };

  const traineeLiveClasses = liveClasses.filter(
    lc => lc.teacherId === (trainee?._id || trainee?.id) && lc.isLive
  );

  const getFormattedTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', hour12: true
    });
  };

  const getDurationSinceStart = (startTime) => {
    const diffMins = Math.floor((new Date() - new Date(startTime)) / 60000);
    if (diffMins < 1) return 'Just started';
    if (diffMins < 60) return `${diffMins} mins ago`;
    const hours = Math.floor(diffMins / 60);
    return `${hours}h ${diffMins % 60}m ago`;
  };

  // ================= ACTIVE CLASS (joined)
  if (currentClass) {
    return (
      <div style={styles.wrapper}>
        <div style={styles.activeCard}>
          <div style={styles.liveTag}><FaCircle style={{ color: "#ef4444", fontSize: 10 }} /> LIVE</div>
          <h2 style={styles.activeTitle}>{currentClass.subject}</h2>
          <p style={styles.activeMeta}>Class: <strong>{currentClass.class}</strong></p>
          <p style={styles.activeMeta}>Trainee: <strong>{currentClass.teacher}</strong></p>
          {currentClass.meetingId && (
            <p style={styles.activeMeta}>Meeting ID: <strong>{currentClass.meetingId}</strong></p>
          )}
          <button style={styles.leaveBtn} onClick={leaveClass}>
            <FaStop /> Leave Class
          </button>
        </div>
      </div>
    );
  }

  const activeLiveClasses = liveClasses.filter(lc => lc.isLive);

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.header}>
        <h2 style={styles.title}>
          <FaVideo style={{ marginRight: 10, color: "#f97316" }} />
          {isTrainee ? "Manage Live Classes" : "Available Live Classes"}
        </h2>
        <p style={styles.subtitle}>
          {isTrainee ? "Start and manage your live sessions" : "Join an active live class session"}
        </p>
      </div>

      {/* ====== TRAINEE VIEW ====== */}
      {isTrainee && (
        <>
          <div style={{ marginBottom: 24 }}>
            <button style={styles.startBtn} onClick={() => setShowStartForm(!showStartForm)}>
              <FaPlay style={{ marginRight: 8 }} />
              {showStartForm ? "Cancel" : "Start New Live Class"}
            </button>

            {showStartForm && (
              <div style={styles.formCard}>
                <h3 style={{ marginBottom: 16, color: "#1f2937", fontSize: "1.1rem" }}>
                  <FaChalkboardTeacher style={{ marginRight: 8, color: "#f97316" }} />
                  Start a Live Class
                </h3>
                <form onSubmit={handleStartClass}>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Subject</label>
                    <input
                      style={styles.input}
                      type="text"
                      placeholder="e.g. Python, JAVA, MERN STACK"
                      value={form.subject}
                      onChange={e => setForm({ ...form, subject: e.target.value })}
                      required
                    />
                  </div>
                  <div style={styles.formGroup}>
                    <label style={styles.label}>Class / Batch</label>
                    <input
                      style={styles.input}
                      type="text"
                      placeholder="e.g. Batch A, Group 1"
                      value={form.className}
                      onChange={e => setForm({ ...form, className: e.target.value })}
                      required
                    />
                  </div>
                  <button type="submit" style={styles.submitBtn} disabled={startingClass}>
                    <FaVideo style={{ marginRight: 8 }} />
                    {startingClass ? "Starting..." : "Start Class"}
                  </button>
                </form>
              </div>
            )}
          </div>

          {traineeLiveClasses.length > 0 && (
            <div style={{ marginBottom: 24 }}>
              <h3 style={styles.sectionTitle}>🔴 Your Active Classes</h3>
              {traineeLiveClasses.map(cls => (
                <div key={cls.id} style={styles.liveCard}>
                  <div style={styles.cardLeft}>
                    <div style={styles.liveTag}><FaCircle style={{ color: "#ef4444", fontSize: 10 }} /> LIVE</div>
                    <h3 style={styles.cardSubject}>{cls.subject}</h3>
                    <p style={styles.cardMeta}><FaUsers style={styles.metaIcon} /> {cls.participants?.length || 0} participants</p>
                    <p style={styles.cardMeta}><FaClock style={styles.metaIcon} /> Class: {cls.class}</p>
                  </div>
                  <button style={styles.endBtn} onClick={() => endLiveClass(cls.id)}>
                    <FaStop /> End Class
                  </button>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* ====== EMPLOYEE VIEW ====== */}
      {!isTrainee && (
        <>
          {/* ONGOING CLASSES */}
          <h3 style={styles.sectionTitle}>Live Classes</h3>
          {activeLiveClasses.length === 0 ? (
            <div style={styles.emptyState}>
              <FaVideo style={{ fontSize: 48, color: "#d1d5db", marginBottom: 12 }} />
              <h3 style={{ color: "#6b7280", margin: 0 }}>No Live Classes Available</h3>
              <p style={{ color: "#9ca3af", marginTop: 8 }}>Check back later for live sessions.</p>
            </div>
          ) : (
            activeLiveClasses.map(cls => (
              <div key={cls.id} style={styles.liveCard}>
                <div style={styles.cardLeft}>
                  <div style={styles.liveTag}><FaCircle style={{ color: "#ef4444", fontSize: 10 }} /> LIVE</div>
                  <h3 style={styles.cardSubject}>{cls.subject}</h3>
                  <p style={styles.cardMeta}><FaChalkboardTeacher style={styles.metaIcon} /> Trainee: {cls.teacher}</p>
                  <p style={styles.cardMeta}><FaClock style={styles.metaIcon} /> Started: {getFormattedTime(cls.startTime)} ({getDurationSinceStart(cls.startTime)})</p>
                  <p style={styles.cardMeta}><FaUsers style={styles.metaIcon} /> Class: {cls.class}</p>
                </div>
                <button style={styles.joinBtn} onClick={() => joinClass(cls)}>
                  <FaPlay style={{ marginRight: 6 }} /> Join Class
                </button>
              </div>
            ))
          )}

          {/* MISSED / ENDED CLASSES */}
          {endedClasses.length > 0 && (
            <div style={{ marginTop: 32 }}>
              <h3 style={styles.sectionTitle}>
                <FaExclamationTriangle style={{ color: "#f59e0b", marginRight: 8 }} />
                Missed Classes
              </h3>
              {endedClasses.map((cls, idx) => (
                <div key={idx} style={styles.missedCard}>
                  <div style={styles.cardLeft}>
                    <div style={styles.missedTag}>ENDED</div>
                    <h3 style={{ ...styles.cardSubject, color: "#6b7280" }}>{cls.subject}</h3>
                    <p style={styles.cardMeta}><FaChalkboardTeacher style={styles.metaIcon} /> Trainee: {cls.teacher}</p>
                    <p style={styles.cardMeta}><FaClock style={styles.metaIcon} /> Class: {cls.class}</p>
                    {cls.endedAt && (
                      <p style={styles.cardMeta}>
                        <FaClock style={styles.metaIcon} />
                        Ended at: {getFormattedTime(cls.endedAt)}
                      </p>
                    )}
                  </div>
                  <div style={styles.missedBadge}>
                    <FaExclamationTriangle style={{ color: "#f59e0b", fontSize: 20, marginBottom: 4 }} />
                    <span style={{ fontSize: "0.8rem", color: "#92400e", fontWeight: 600 }}>You missed<br/>this class</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* TRAINEE — all live classes list */}
      {isTrainee && activeLiveClasses.length > 0 && (
        <div>
          <h3 style={styles.sectionTitle}>All Active Classes</h3>
          {activeLiveClasses.map(cls => (
            <div key={cls.id} style={styles.liveCard}>
              <div style={styles.cardLeft}>
                <div style={styles.liveTag}><FaCircle style={{ color: "#ef4444", fontSize: 10 }} /> LIVE</div>
                <h3 style={styles.cardSubject}>{cls.subject}</h3>
                <p style={styles.cardMeta}><FaChalkboardTeacher style={styles.metaIcon} /> {cls.teacher}</p>
                <p style={styles.cardMeta}><FaUsers style={styles.metaIcon} /> Class: {cls.class}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  wrapper: { padding: "24px", maxWidth: "900px" },
  header: { marginBottom: "24px" },
  title: { fontSize: "1.6rem", fontWeight: "700", color: "#1f2937", display: "flex", alignItems: "center", margin: 0 },
  subtitle: { color: "#6b7280", marginTop: "6px", fontSize: "0.95rem" },
  sectionTitle: { fontSize: "1.1rem", fontWeight: "700", color: "#1f2937", marginBottom: "12px", display: "flex", alignItems: "center" },
  startBtn: {
    background: "linear-gradient(135deg, #f97316, #ea580c)",
    color: "white", border: "none", padding: "12px 24px",
    borderRadius: "10px", cursor: "pointer", fontSize: "0.95rem",
    fontWeight: "600", display: "flex", alignItems: "center", gap: "6px"
  },
  formCard: {
    background: "white", borderRadius: "12px", padding: "24px",
    marginTop: "16px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e5e7eb"
  },
  formGroup: { marginBottom: "16px" },
  label: { display: "block", marginBottom: "6px", fontWeight: "600", color: "#374151", fontSize: "0.9rem" },
  input: {
    width: "100%", padding: "10px 14px", borderRadius: "8px",
    border: "1px solid #d1d5db", fontSize: "0.95rem",
    outline: "none", boxSizing: "border-box"
  },
  submitBtn: {
    background: "linear-gradient(135deg, #10b981, #059669)",
    color: "white", border: "none", padding: "12px 24px",
    borderRadius: "8px", cursor: "pointer", fontSize: "0.95rem",
    fontWeight: "600", display: "flex", alignItems: "center"
  },
  liveCard: {
    background: "white", borderRadius: "12px", padding: "20px",
    marginBottom: "16px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    border: "1px solid #e5e7eb", display: "flex",
    justifyContent: "space-between", alignItems: "center"
  },
  missedCard: {
    background: "#fffbeb", borderRadius: "12px", padding: "20px",
    marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    border: "1px solid #fde68a", display: "flex",
    justifyContent: "space-between", alignItems: "center"
  },
  cardLeft: { flex: 1 },
  liveTag: {
    display: "inline-flex", alignItems: "center", gap: "6px",
    background: "#fef2f2", color: "#ef4444", padding: "3px 10px",
    borderRadius: "20px", fontSize: "0.75rem", fontWeight: "700", marginBottom: "8px"
  },
  missedTag: {
    display: "inline-flex", alignItems: "center", gap: "6px",
    background: "#fef3c7", color: "#92400e", padding: "3px 10px",
    borderRadius: "20px", fontSize: "0.75rem", fontWeight: "700", marginBottom: "8px"
  },
  cardSubject: { fontSize: "1.15rem", fontWeight: "700", color: "#1f2937", margin: "0 0 6px 0" },
  cardMeta: { color: "#6b7280", fontSize: "0.88rem", margin: "3px 0", display: "flex", alignItems: "center", gap: "6px" },
  metaIcon: { color: "#9ca3af", fontSize: "0.85rem" },
  joinBtn: {
    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
    color: "white", border: "none", padding: "10px 20px",
    borderRadius: "8px", cursor: "pointer", fontSize: "0.9rem",
    fontWeight: "600", display: "flex", alignItems: "center", whiteSpace: "nowrap"
  },
  endBtn: {
    background: "linear-gradient(135deg, #ef4444, #dc2626)",
    color: "white", border: "none", padding: "10px 20px",
    borderRadius: "8px", cursor: "pointer", fontSize: "0.9rem",
    fontWeight: "600", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap"
  },
  leaveBtn: {
    background: "linear-gradient(135deg, #ef4444, #dc2626)",
    color: "white", border: "none", padding: "12px 24px",
    borderRadius: "8px", cursor: "pointer", fontSize: "0.95rem",
    fontWeight: "600", display: "flex", alignItems: "center", gap: "8px", marginTop: "20px"
  },
  activeCard: {
    background: "white", borderRadius: "16px", padding: "32px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)", maxWidth: "500px"
  },
  activeTitle: { fontSize: "1.5rem", fontWeight: "700", color: "#1f2937", margin: "8px 0 12px" },
  activeMeta: { color: "#6b7280", margin: "6px 0", fontSize: "0.95rem" },
  emptyState: {
    textAlign: "center", padding: "60px 20px",
    background: "white", borderRadius: "12px",
    border: "2px dashed #e5e7eb"
  },
  missedBadge: {
    display: "flex", flexDirection: "column", alignItems: "center",
    padding: "12px 16px", background: "#fef3c7",
    borderRadius: "10px", minWidth: "80px", textAlign: "center"
  }
};

export default LiveClass;