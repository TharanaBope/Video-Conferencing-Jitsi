import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useAppointments } from '../context/AppointmentContext';
import { WaitingRoom } from '../components/video/WaitingRoom';

const WaitingRoomPage: React.FC = () => {
  const { appointmentId } = useParams<{ appointmentId: string }>();
  const { currentUser } = useAuth();
  const { getAppointmentById } = useAppointments();
  const navigate = useNavigate();

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  if (!appointmentId) {
    navigate('/dashboard');
    return null;
  }

  const appointment = getAppointmentById(appointmentId);

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Appointment Not Found</h2>
          <p className="text-gray-600 mb-6">The appointment you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return <WaitingRoom appointment={appointment} currentUser={currentUser} />;
};

export default WaitingRoomPage;
