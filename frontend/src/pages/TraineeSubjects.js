import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config/api';
import '../styles/subjects.css';
import { useNavigate } from 'react-router-dom';
import { FaBook, FaLaptopCode, FaCalculator, FaCircle, FaUsers, FaClock, FaArrowRight, FaVideo, FaStop } from 'react-icons/fa';
import { useLiveClass } from '../contexts/LiveClassContext';
import { generateRoomName, openJitsiInNewTab } from '../utils/jitsiUtils';

// Image Imports
import PYTHON from '../assets/Python.webp';
import CSS from '../assets/Css.jpg';
import MERNSTACK from '../assets/MERN.webp';
import JAVA from '../assets/Java.jpg';
import SQL from '../assets/SQL.png';
import JAVASCRIPT from '../assets/Javascript.png';
import HTML from '../assets/HTML.png';
import Artificialintelligence from '../assets/AI.jpg';
import Cloudcomputing from '../assets/Cloudcomputing.jpg';
import Automationtesting from '../assets/Automation.jpg';
import DSA from '../assets/DSA.avif';
import Datascience from '../assets/DS.webp';

const subjects = [
  { name: 'PYTHON', image: PYTHON, icon: <FaBook /> },
  { name: 'CSS', image: CSS, icon: <FaBook /> },
  { name: 'MERN STACK', image: MERNSTACK, icon: <FaCalculator /> },
  { name: 'JAVA', image: JAVA, icon: <FaBook /> },
  { name: 'SQL', image: SQL, icon: <FaBook /> },
  { name: 'JAVASCRIPT', image: JAVASCRIPT, icon: <FaBook /> },
  { name: 'HTML', image: HTML, icon: <FaBook /> },
  { name: 'Artificialintelligence', image: Artificialintelligence, icon: <FaBook /> },
  { name: 'Cloudcomputing', image: Cloudcomputing, icon: <FaBook /> },
  { name: 'Automationtesting', image: Automationtesting, icon: <FaBook /> },
  { name: 'DSA', image: DSA, icon: <FaLaptopCode /> },
  { name: 'Datascience', image: Datascience, icon: <FaBook /> },
];

const TraineeSubjects = () => {
  const navigate = useNavigate();
  const { liveClasses, startLiveClass, endLiveClass } = useLiveClass();
  const [startingClass, setStartingClass] = useState(null);

  // Get trainee data from localStorage
  const getTraineeData = () => {
    try {
      const teacherData = localStorage.getItem('teacher');
      if (teacherData) return JSON.parse(teacherData);
      const userData = localStorage.getItem('user');
      if (userData) {
        const parsed = JSON.parse(userData);
        return { ...parsed, id: parsed._id || parsed.id };
      }
      return null;
    } catch (e) {
      return null;
    }
  };

  const trainee = getTraineeData();

  const getLiveClassForSubject = (subjectName) => {
    return liveClasses.find(liveClass =>
      liveClass.subject === subjectName &&
      liveClass.teacherId === (trainee?._id || trainee?.id) &&
      liveClass.isLive
    );
  };

  const getTraineeLiveClasses = () => {
    return liveClasses.filter(lc =>
      lc.teacherId === (trainee?._id || trainee?.id) && lc.isLive
    );
  };

  const handleStartLiveClass = async (subject) => {
    if (!trainee) {
      alert('Trainee information not found. Please login again.');
      return;
    }

    const confirmStart = window.confirm(
      `Start live class for ${subject.name}?\nThis will open the meeting in a new window.`
    );
    if (!confirmStart) return;

    setStartingClass(subject.name);

    try {
      const traineeId = trainee._id || trainee.id;
      const roomName = generateRoomName(subject.name, 'general', traineeId);

      const classData = {
        subject: subject.name,
        teacher: `${trainee.firstName || ''} ${trainee.lastName || ''}`.trim(),
        teacherId: traineeId,
        class: 'general',
        roomName,
        jitsiUrl: `https://meet.jit.si/${roomName}`
      };

      await startLiveClass(classData);

      const displayName = `${trainee.firstName || 'Trainee'} (Trainee)`;
      const opened = openJitsiInNewTab(roomName, displayName, subject.name, 'general');

      if (!opened) {
        alert('Failed to open meeting window. Please enable popups.');
      }
    } catch (error) {
      console.error('Error starting class:', error);
      alert('An error occurred while starting the class.');
    } finally {
      setStartingClass(null);
    }
  };

  const handleEndLiveClass = (subject) => {
    const liveClass = getLiveClassForSubject(subject.name);
    if (liveClass) {
      endLiveClass(liveClass.id);
      alert(`Live class ended for ${subject.name}`);
    }
  };

  const getFormattedTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const getDurationSinceStart = (startTime) => {
    const now = new Date();
    const start = new Date(startTime);
    const diffMs = now - start;
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just started';
    if (diffMins < 60) return `${diffMins} mins ago`;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}h ${mins}m ago`;
  };

  const traineeLiveClasses = getTraineeLiveClasses();

  return (
    <div className="student-subjects-wrapper">
      <div className="student-subjects-header">
        <h2 className="student-subjects-title">My Subjects</h2>
        <p className="student-subjects-description">Start live classes or explore subject materials</p>
      </div>

      <div className="student-subjects-info-card">
        <div className="student-subjects-info">
          <p className="student-subjects-count">{subjects.length} Subjects Available</p>
        </div>

        {traineeLiveClasses.length > 0 && (
          <div className="student-subjects-live-banner">
            <h3 className="student-subjects-live-title">🔴 Live Classes Running -
              <span className="student-subjects-live-count">
                {traineeLiveClasses.length} class(es) currently live!
              </span>
            </h3>
          </div>
        )}
      </div>

      <div className="student-subjects-list">
        {subjects.map((subject, idx) => {
          const liveClass = getLiveClassForSubject(subject.name);
          const isLive = !!liveClass;
          const isStarting = startingClass === subject.name;

          return (
            <div
              className={`student-subjects-card-horizontal ${isLive ? 'student-subjects-live-card-horizontal' : ''}`}
              key={idx}
            >
              {/* Left Side - Image */}
              <div className="student-subjects-image-section">
                <div className="student-subjects-image-container-horizontal">
                  <img src={subject.image} alt={subject.name} className="student-subjects-image-horizontal" />

                  {isLive && (
                    <div className="student-subjects-live-indicator-horizontal">
                      <FaCircle className="student-subjects-live-dot" />
                      <span className="student-subjects-live-text">LIVE</span>
                    </div>
                  )}

                  <div className="student-subjects-icon-overlay">
                    <div className="student-subjects-icon-horizontal">{subject.icon}</div>
                  </div>
                </div>
              </div>

              {/* Right Side - Content */}
              <div className="student-subjects-content-section">
                <div className="student-subjects-content-header">
                  <div className="student-subjects-title-section">
                    <h3 className="student-subjects-name-horizontal">{subject.name}</h3>
                    {isLive && (
                      <div className="student-subjects-live-badge">
                        <FaCircle className="live-pulse-dot" />
                        <span>Live Now</span>
                      </div>
                    )}
                  </div>

                  {!isLive && (
                    <div className="student-subjects-status-normal">
                      <span className="status-text">Available for Study</span>
                    </div>
                  )}
                </div>

                {/* Live Class Details */}
                {isLive && liveClass && (
                  <div className="student-subjects-live-info-horizontal">
                    <div className="student-subjects-live-meta">
                      <div className="live-meta-item">
                        <FaUsers className="live-meta-icon" />
                        <span><strong>Participants:</strong> {liveClass.participants?.length || 0}</span>
                      </div>
                      <div className="live-meta-item">
                        <FaClock className="live-meta-icon" />
                        <span><strong>Started:</strong> {getFormattedTime(liveClass.startTime)}</span>
                      </div>
                      <div className="live-meta-item">
                        <FaCircle className="live-meta-icon live-duration" />
                        <span><strong>Duration:</strong> {getDurationSinceStart(liveClass.startTime)}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Normal Subject Info */}
                {!isLive && (
                  <div className="student-subjects-normal-info">
                    <p className="subject-description">
                      Explore comprehensive study materials, practice exercises, and recorded lessons for {subject.name}.
                    </p>
                    <div className="subject-features">
                      <span className="feature-tag">Study Materials</span>
                      <span className="feature-tag">Practice Tests</span>
                      <span className="feature-tag">Video Lessons</span>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="student-subjects-actions-horizontal">
                  {isLive ? (
                    <button
                      className="student-subjects-join-btn-horizontal"
                      onClick={() => handleEndLiveClass(subject)}
                      style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)' }}
                    >
                      <FaStop className="btn-icon" />
                      <span>End Live Class</span>
                      <FaArrowRight className="btn-arrow" />
                    </button>
                  ) : (
                    <button
                      className="student-subjects-join-btn-horizontal"
                      onClick={() => handleStartLiveClass(subject)}
                      disabled={isStarting}
                    >
                      <FaVideo className="btn-icon" />
                      <span>{isStarting ? 'Starting...' : 'Start Live Class'}</span>
                      <FaArrowRight className="btn-arrow" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TraineeSubjects;