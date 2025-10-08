import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Video } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useAppointments } from '../context/AppointmentContext';
import { PatientDashboard } from '../components/dashboard/PatientDashboard';
import { DoctorDashboard } from '../components/dashboard/DoctorDashboard';
import { AppointmentBooking } from '../components/appointment/AppointmentBooking';
import { UserRole } from '../types/user.types';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();
  const { appointments, addAppointment } = useAppointments();
  const [showBooking, setShowBooking] = useState(false);

  if (!currentUser) {
    navigate('/login');
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary-600 p-2 rounded-xl">
                <Video className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-neutral-900">TeleHealth Connect</h1>
                <p className="text-xs text-neutral-600">Secure Video Consultations</p>
              </div>
            </div>
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-3 flex-1 sm:flex-initial">
                <Avatar
                  name={currentUser.name}
                  size="md"
                  variant={currentUser.role === UserRole.DOCTOR ? 'medical' : 'primary'}
                />
                <div className="text-right flex-1 sm:flex-initial">
                  <p className="font-semibold text-neutral-900">{currentUser.name}</p>
                  <Badge
                    variant={currentUser.role === UserRole.DOCTOR ? 'medical' : 'primary'}
                    size="sm"
                  >
                    {currentUser.role === UserRole.DOCTOR ? currentUser.specialty : 'Patient'}
                  </Badge>
                </div>
              </div>
              <Button
                variant="ghost"
                size="md"
                icon={LogOut}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8">
        {currentUser.role === UserRole.PATIENT ? (
          <PatientDashboard
            appointments={appointments.filter(apt => apt.patientId === currentUser.id)}
            onBookAppointment={() => setShowBooking(true)}
          />
        ) : (
          <DoctorDashboard
            appointments={appointments}
            doctorId={currentUser.id}
          />
        )}
      </main>

      {/* Appointment Booking Modal */}
      {showBooking && currentUser.role === UserRole.PATIENT && (
        <AppointmentBooking
          patient={currentUser}
          onClose={() => setShowBooking(false)}
          onBooking={(appointment) => {
            addAppointment(appointment);
            alert('Appointment booked successfully!');
          }}
        />
      )}
    </div>
  );
};

export default DashboardPage;
