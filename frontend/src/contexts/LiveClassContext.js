import React,
{
  createContext,
  useContext,
  useState,
  useEffect
} from "react";

import API_BASE_URL from "../config/api";

const LiveClassContext = createContext();

export const useLiveClass = () => {
  return useContext(LiveClassContext);
};

export const LiveClassProvider = ({ children }) => {

  const [liveClasses, setLiveClasses] = useState([]);
  const [currentClass, setCurrentClass] = useState(null);

  // ================= FETCH CLASSES
  const fetchLiveClasses = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/liveclasses`
      );

      const data = await res.json();
      setLiveClasses(data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLiveClasses();
  }, []);

  // ================= START CLASS
  const startLiveClass = async (classData) => {

    const res = await fetch(
      `${API_BASE_URL}/api/liveclasses/start`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(classData)
      }
    );

    const data = await res.json();

    if (data.success) {
      setCurrentClass(data.liveClass);
      fetchLiveClasses();
    }
  };

  // ================= JOIN CLASS
  const joinClass = (liveClass) => {
    setCurrentClass(liveClass);
  };

  // ================= LEAVE
  const leaveClass = () => {
    setCurrentClass(null);
  };

  return (
    <LiveClassContext.Provider
      value={{
        liveClasses,
        currentClass,
        startLiveClass,
        joinClass,
        leaveClass,
        fetchLiveClasses
      }}
    >
      {children}
    </LiveClassContext.Provider>
  );
};
