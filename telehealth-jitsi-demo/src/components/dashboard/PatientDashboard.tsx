import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, Video, Plus, Timer } from 'lucide-react';
import { Appointment, AppointmentStatus } from '../../types/appointment.types';
import { format, isToday, isFuture } from 'date-fns';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Avatar } from '../ui/Avatar';

interface PatientDashboardProps {
  appointments: Appointment[];
  onBookAppointment: () => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  appointments,
  onBookAppointment
}) => {
  const navigate = useNavigate();

  const upcomingAppointments = appointments.filter(
    apt => apt.status === AppointmentStatus.SCHEDULED && isFuture(apt.scheduledTime)
  );

  const joinAppointment = (appointment: Appointment) => {
    navigate(`/waiting-room/${appointment.id}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">My Appointments</h1>
          <p className="text-neutral-600 mt-1">Manage your upcoming consultations</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          icon={Plus}
          onClick={onBookAppointment}
        >
          Book New Appointment
        </Button>
      </div>

      {upcomingAppointments.length === 0 ? (
        <Card padding="lg" className="text-center">
          <div className="py-12">
            <div className="w-24 h-24 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Calendar className="text-neutral-400" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-neutral-800 mb-3">
              No upcoming appointments
            </h3>
            <p className="text-neutral-600 mb-8 max-w-md mx-auto">
              Book your first appointment with a doctor to get started with your healthcare journey
            </p>
            <Button variant="primary" size="lg" icon={Plus} onClick={onBookAppointment}>
              Book Your First Appointment
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-6">
          {upcomingAppointments.map(appointment => (
            <Card
              key={appointment.id}
              hover
              padding="lg"
              className="border-l-4 border-l-primary-500"
            >
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar
                      name={appointment.doctorName}
                      size="xl"
                      variant="medical"
                    />
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-2 gap-2">
                        <div>
                          <h3 className="text-2xl font-bold text-neutral-900">
                            {appointment.doctorName}
                          </h3>
                          <Badge variant="medical" size="md" className="mt-1">
                            {appointment.doctorSpecialty}
                          </Badge>
                        </div>
                        {isToday(appointment.scheduledTime) && (
                          <Badge variant="success" dot size="lg">
                            Today
                          </Badge>
                        )}
                      </div>

                      {/* Date/Time Information */}
                      <div className="flex flex-wrap gap-4 mt-4">
                        <div className="flex items-center gap-2 bg-neutral-50 px-3 py-2 rounded-lg">
                          <Calendar className="text-primary-600" size={18} />
                          <span className="font-medium text-neutral-700">
                            {format(appointment.scheduledTime, 'EEEE, MMMM dd, yyyy')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 bg-neutral-50 px-3 py-2 rounded-lg">
                          <Clock className="text-primary-600" size={18} />
                          <span className="font-medium text-neutral-700">
                            {format(appointment.scheduledTime, 'hh:mm a')}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 bg-neutral-50 px-3 py-2 rounded-lg">
                          <Timer className="text-primary-600" size={18} />
                          <span className="font-medium text-neutral-700">
                            {appointment.duration} minutes
                          </span>
                        </div>
                      </div>

                      {/* Reason Card */}
                      <div className="mt-4 bg-primary-50 border border-primary-200 rounded-xl p-4">
                        <p className="text-sm font-semibold text-primary-900 mb-1">
                          Consultation Reason
                        </p>
                        <p className="text-neutral-700">{appointment.reason}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex items-center justify-end lg:justify-center">
                  <Button
                    variant={isToday(appointment.scheduledTime) ? 'medical' : 'outline'}
                    size="xl"
                    icon={Video}
                    disabled={!isToday(appointment.scheduledTime)}
                    onClick={() => joinAppointment(appointment)}
                    className="whitespace-nowrap"
                  >
                    {isToday(appointment.scheduledTime) ? 'Join Call Now' : 'Not Today'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
