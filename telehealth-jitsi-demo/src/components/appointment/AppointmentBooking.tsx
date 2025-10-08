import React, { useState } from 'react';
import { X, Calendar, Clock } from 'lucide-react';
import { User } from '../../types/user.types';
import { mockDoctors, createMockAppointment } from '../../utils/mockData';
import { Appointment } from '../../types/appointment.types';
import { format, addDays } from 'date-fns';

interface AppointmentBookingProps {
  patient: User;
  onClose: () => void;
  onBooking: (appointment: Appointment) => void;
}

export const AppointmentBooking: React.FC<AppointmentBookingProps> = ({
  patient,
  onClose,
  onBooking
}) => {
  const [selectedDoctor, setSelectedDoctor] = useState<User | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [reason, setReason] = useState('');

  // Generate next 7 days for date selection (starting from TODAY)
  const availableDates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  // Get current time to filter out past time slots for today
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  // Available time slots
  const allTimeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  // Filter time slots based on selected date
  const timeSlots = selectedDate === format(new Date(), 'yyyy-MM-dd')
    ? allTimeSlots.filter(time => {
        const [hours, minutes] = time.split(':').map(Number);
        return hours > currentHour || (hours === currentHour && minutes > currentMinute);
      })
    : allTimeSlots;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedDoctor || !selectedDate || !selectedTime || !reason) {
      alert('Please fill in all fields');
      return;
    }

    const [hours, minutes] = selectedTime.split(':').map(Number);
    const appointmentDate = new Date(selectedDate);
    appointmentDate.setHours(hours, minutes, 0, 0);

    const newAppointment = createMockAppointment(
      patient,
      selectedDoctor,
      appointmentDate,
      reason
    );

    onBooking(newAppointment);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Book Appointment</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Doctor Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Select Doctor
            </label>
            <div className="grid gap-3">
              {mockDoctors.map(doctor => (
                <button
                  key={doctor.id}
                  type="button"
                  onClick={() => setSelectedDoctor(doctor)}
                  className={`p-4 border-2 rounded-lg text-left transition ${selectedDoctor?.id === doctor.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-600 font-bold">
                        {doctor.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                      <p className="text-sm text-blue-600">{doctor.specialty}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <Calendar size={16} />
              Select Date
            </label>
            <div className="grid grid-cols-3 gap-2">
              {availableDates.map(date => (
                <button
                  key={date.toISOString()}
                  type="button"
                  onClick={() => setSelectedDate(format(date, 'yyyy-MM-dd'))}
                  className={`p-3 border-2 rounded-lg text-center transition ${selectedDate === format(date, 'yyyy-MM-dd')
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <div className="text-sm font-semibold text-gray-800">
                    {format(date, 'EEE')}
                  </div>
                  <div className="text-xs text-gray-600">
                    {format(date, 'MMM dd')}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1">
              <Clock size={16} />
              Select Time
            </label>
            <div className="grid grid-cols-4 gap-2">
              {timeSlots.map(time => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`p-3 border-2 rounded-lg text-center transition ${selectedTime === time
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                    }`}
                >
                  <span className="text-sm font-medium text-gray-800">{time}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Reason for Visit
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={4}
              className="w-full border-2 border-gray-200 rounded-lg p-3 focus:border-blue-600 focus:outline-none"
              placeholder="Describe your symptoms or reason for consultation..."
              required
            />
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Book Appointment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
