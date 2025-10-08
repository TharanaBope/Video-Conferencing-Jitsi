import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Video, User } from 'lucide-react';
import { Appointment, AppointmentStatus } from '../../types/appointment.types';
import { format, isToday, isFuture } from 'date-fns';

interface DoctorDashboardProps {
  appointments: Appointment[];
  doctorId: string;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  appointments,
  doctorId
}) => {
  const navigate = useNavigate();

  const myAppointments = appointments.filter(
    apt => apt.doctorId === doctorId &&
    apt.status === AppointmentStatus.SCHEDULED &&
    isFuture(apt.scheduledTime)
  );

  const todayAppointments = myAppointments.filter(apt => isToday(apt.scheduledTime));
  const upcomingAppointments = myAppointments.filter(apt => !isToday(apt.scheduledTime));

  const joinAppointment = (appointment: Appointment) => {
    navigate(`/waiting-room/${appointment.id}`);
  };

  const renderAppointmentCard = (appointment: Appointment) => (
    <div key={appointment.id} className="bg-white rounded-lg shadow hover:shadow-md transition p-6">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
              <User className="text-green-600" size={24} />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-800">{appointment.patientName}</h3>
              <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {format(appointment.scheduledTime, 'MMM dd, yyyy')}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {format(appointment.scheduledTime, 'hh:mm a')}
                </span>
                <span className="text-gray-500">
                  {appointment.duration} minutes
                </span>
              </div>
              <div className="mt-3 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-700">
                  <strong className="text-gray-800">Chief Complaint:</strong> {appointment.reason}
                </p>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => joinAppointment(appointment)}
          disabled={!isToday(appointment.scheduledTime)}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ml-4 ${isToday(appointment.scheduledTime)
              ? 'bg-green-600 text-white hover:bg-green-700'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
          <Video size={20} />
          {isToday(appointment.scheduledTime) ? 'Start Call' : 'Not Today'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Doctor Dashboard</h1>
        <p className="text-gray-600 mt-1">View and manage your patient appointments</p>
      </div>

      {/* Today's Appointments */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Clock className="text-blue-600" />
          Today's Appointments ({todayAppointments.length})
        </h2>
        {todayAppointments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Calendar className="mx-auto mb-3 text-gray-400" size={48} />
            <p className="text-gray-600">No appointments scheduled for today</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {todayAppointments.map(renderAppointmentCard)}
          </div>
        )}
      </div>

      {/* Upcoming Appointments */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Calendar className="text-green-600" />
          Upcoming Appointments ({upcomingAppointments.length})
        </h2>
        {upcomingAppointments.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <Calendar className="mx-auto mb-3 text-gray-400" size={48} />
            <p className="text-gray-600">No upcoming appointments</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {upcomingAppointments.map(renderAppointmentCard)}
          </div>
        )}
      </div>
    </div>
  );
};
