import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppointmentProvider } from './context/AppointmentContext';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import WaitingRoomPage from './pages/WaitingRoomPage';
import MeetingPage from './pages/MeetingPage';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppointmentProvider>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/waiting-room/:appointmentId" element={<WaitingRoomPage />} />
            <Route path="/meeting/:appointmentId" element={<MeetingPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppointmentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
