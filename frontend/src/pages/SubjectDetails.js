import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FaBook,
  FaArrowLeft,
  FaPlayCircle,
  FaFileAlt,
  FaClipboardList,
  FaChalkboardTeacher,
  FaDownload,
  FaClock,
  FaStar
} from 'react-icons/fa';
import '../styles/subjects.css';

const SubjectDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { subjectName } = location.state || {};

  if (!subjectName) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Subject not found</h2>
        <button
          onClick={() => navigate('/subjects')}
          style={{
            marginTop: '16px',
            padding: '10px 24px',
            background: '#0d9488',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '1rem'
          }}
        >
          Back to Subjects
        </button>
      </div>
    );
  }

  const materials = [
    { title: `${subjectName} - Introduction`, type: 'PDF', duration: '15 pages', icon: <FaFileAlt /> },
    { title: `${subjectName} - Core Concepts`, type: 'PDF', duration: '32 pages', icon: <FaFileAlt /> },
    { title: `${subjectName} - Advanced Topics`, type: 'PDF', duration: '28 pages', icon: <FaFileAlt /> },
  ];

  const videos = [
    { title: `${subjectName} - Beginner Tutorial`, duration: '45 mins', icon: <FaPlayCircle /> },
    { title: `${subjectName} - Intermediate Guide`, duration: '1h 10 mins', icon: <FaPlayCircle /> },
    { title: `${subjectName} - Project Walkthrough`, duration: '55 mins', icon: <FaPlayCircle /> },
  ];

  const tests = [
    { title: `${subjectName} - Quiz 1`, questions: '10 Questions', icon: <FaClipboardList /> },
    { title: `${subjectName} - Practice Test`, questions: '25 Questions', icon: <FaClipboardList /> },
    { title: `${subjectName} - Final Assessment`, questions: '50 Questions', icon: <FaClipboardList /> },
  ];

  return (
    <div className="student-subjects-wrapper">
      {/* Header */}
      <div className="student-subjects-header" style={{ position: 'relative' }}>
        <button
          onClick={() => navigate('/subjects')}
          style={{
            position: 'absolute',
            left: '24px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.4)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.9rem',
            fontWeight: '600'
          }}
        >
          <FaArrowLeft /> Back
        </button>
        <h2 className="student-subjects-title">{subjectName}</h2>
        <p className="student-subjects-description">Study materials, practice tests and video lessons</p>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

        {/* Stats Row */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {[
            { icon: <FaFileAlt />, label: 'Study Materials', value: materials.length, color: '#0d9488' },
            { icon: <FaPlayCircle />, label: 'Video Lessons', value: videos.length, color: '#7c3aed' },
            { icon: <FaClipboardList />, label: 'Practice Tests', value: tests.length, color: '#2563eb' },
            { icon: <FaStar />, label: 'Rating', value: '4.8 / 5', color: '#f59e0b' }
          ].map((stat, i) => (
            <div key={i} style={{
              flex: '1 1 150px',
              background: 'white',
              borderRadius: '12px',
              padding: '20px',
              boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              border: `2px solid ${stat.color}22`
            }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '50%',
                background: `${stat.color}18`, display: 'flex',
                alignItems: 'center', justifyContent: 'center',
                color: stat.color, fontSize: '1.2rem'
              }}>
                {stat.icon}
              </div>
              <div>
                <div style={{ fontSize: '1.4rem', fontWeight: '700', color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280', fontWeight: '500' }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Study Materials */}
        <Section title="Study Materials" icon={<FaBook />} color="#0d9488">
          {materials.map((item, i) => (
            <ResourceCard key={i} item={item} actionLabel="Download" actionIcon={<FaDownload />} color="#0d9488" />
          ))}
        </Section>

        {/* Video Lessons */}
        <Section title="Video Lessons" icon={<FaPlayCircle />} color="#7c3aed">
          {videos.map((item, i) => (
            <ResourceCard key={i} item={item} actionLabel="Watch" actionIcon={<FaPlayCircle />} color="#7c3aed" />
          ))}
        </Section>

        {/* Practice Tests */}
        <Section title="Practice Tests" icon={<FaClipboardList />} color="#2563eb">
          {tests.map((item, i) => (
            <ResourceCard key={i} item={item} actionLabel="Start Test" actionIcon={<FaClipboardList />} color="#2563eb" />
          ))}
        </Section>

      </div>
    </div>
  );
};

// Section wrapper
const Section = ({ title, icon, color, children }) => (
  <div style={{
    background: 'white',
    borderRadius: '16px',
    padding: '24px',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    border: `1px solid ${color}22`
  }}>
    <h3 style={{
      fontSize: '1.2rem', fontWeight: '700', color: '#1f2937',
      marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px',
      borderBottom: `2px solid ${color}33`, paddingBottom: '12px'
    }}>
      <span style={{ color }}>{icon}</span>
      {title}
    </h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {children}
    </div>
  </div>
);

// Individual resource card
const ResourceCard = ({ item, actionLabel, actionIcon, color }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '14px 16px', background: '#f9fafb', borderRadius: '10px',
    border: '1px solid #e5e7eb', transition: 'all 0.2s ease'
  }}
    onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'}
    onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{
        width: '36px', height: '36px', borderRadius: '8px',
        background: `${color}18`, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        color, fontSize: '1rem'
      }}>
        {item.icon}
      </div>
      <div>
        <div style={{ fontWeight: '600', color: '#1f2937', fontSize: '0.95rem' }}>{item.title}</div>
        <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '2px' }}>
          <FaClock style={{ marginRight: '4px', fontSize: '0.7rem' }} />
          {item.duration || item.questions}
        </div>
      </div>
    </div>
    <button
      onClick={() => alert(`${actionLabel}: ${item.title}`)}
      style={{
        background: `linear-gradient(135deg, ${color}, ${color}cc)`,
        color: 'white', border: 'none', padding: '8px 16px',
        borderRadius: '8px', cursor: 'pointer', display: 'flex',
        alignItems: 'center', gap: '6px', fontSize: '0.85rem',
        fontWeight: '600', whiteSpace: 'nowrap'
      }}
    >
      {actionIcon} {actionLabel}
    </button>
  </div>
);

export default SubjectDetails;