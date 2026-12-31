import React, { createContext, useContext, useState } from 'react';
import { ADAVUS, COURSES, SONGS } from '../data/natyamData';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [student, setStudent] = useState({
    fullName: 'Ananya Krishnan',
    email: 'ananya.krishnan@natyam.art',
    studentId: 'NTY-2022-048',
    phone: '+91 98401 23456',
    batch: 'Evening Kalakshetra Batch',
    level: 'Intermediate',
    sinceYear: '2022',
    streakDays: 4,
    weeklyDots: [true, true, true, true, false, false, false, false],
    pledgeAccepted: true,
  });

  const [songs, setSongs] = useState(SONGS);
  const [courses, setCourses] = useState(COURSES);

  const [selectedPracticeAdavu, setSelectedPracticeAdavu] = useState(ADAVUS[2] || ADAVUS[0]);

  const [settings, setSettings] = useState({
    metronomeSound: true,
    dailyReminder: true,
    autoAdvance: true,
    practiceGoalMinutes: '30',
    preferredTala: 'Adi Tala',
  });

  const toggleSongFavorite = (songId) => {
    setSongs((prev) =>
      prev.map((song) => (song.id === songId ? { ...song, favorite: !song.favorite } : song))
    );
  };

  const toggleCourseEnrollment = (courseId) => {
    setCourses((prev) =>
      prev.map((course) =>
        course.id === courseId ? { ...course, enrolled: !course.enrolled } : course
      )
    );
  };

  const recordCompletedPractice = () => {
    setStudent((prev) => {
      const nextStreak = prev.streakDays + 1;
      const updatedDots = prev.weeklyDots.map((dot, idx) =>
        idx < Math.min(nextStreak, 8) ? true : dot
      );
      return {
        ...prev,
        streakDays: nextStreak,
        weeklyDots: updatedDots,
      };
    });
  };

  const updateStudentProfile = (updates) => {
    setStudent((prev) => ({ ...prev, ...updates }));
  };

  const updateSettings = (updates) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  return (
    <AppContext.Provider
      value={{
        student,
        updateStudentProfile,
        songs,
        toggleSongFavorite,
        courses,
        toggleCourseEnrollment,
        selectedPracticeAdavu,
        setSelectedPracticeAdavu,
        recordCompletedPractice,
        settings,
        updateSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return ctx;
}
