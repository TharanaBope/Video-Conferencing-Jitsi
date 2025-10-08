import { User, UserRole } from '../types/user.types';
import { Appointment, AppointmentStatus } from '../types/appointment.types';
import { v4 as uuidv4 } from 'uuid';

export const mockDoctors: User[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Johnson',
    email: 'sarah.johnson@hospital.com',
    role: UserRole.DOCTOR,
    specialty: 'Cardiology',
    avatar: 'https://i.pravatar.cc/150?img=1'
  },
  {
    id: 'doc-2',
    name: 'Dr. Michael Chen',
    email: 'michael.chen@hospital.com',
    role: UserRole.DOCTOR,
    specialty: 'General Practice',
    avatar: 'https://i.pravatar.cc/150?img=2'
  },
  {
    id: 'doc-3',
    name: 'Dr. Emily Williams',
    email: 'emily.williams@hospital.com',
    role: UserRole.DOCTOR,
    specialty: 'Pediatrics',
    avatar: 'https://i.pravatar.cc/150?img=3'
  }
];

export const mockPatients: User[] = [
  {
    id: 'pat-1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    role: UserRole.PATIENT,
    avatar: 'https://i.pravatar.cc/150?img=10'
  },
  {
    id: 'pat-2',
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    role: UserRole.PATIENT,
    avatar: 'https://i.pravatar.cc/150?img=11'
  }
];

export const createMockAppointment = (
  patient: User,
  doctor: User,
  scheduledTime: Date,
  reason: string
): Appointment => {
  const id = uuidv4();
  return {
    id,
    patientId: patient.id,
    patientName: patient.name,
    doctorId: doctor.id,
    doctorName: doctor.name,
    doctorSpecialty: doctor.specialty || '',
    scheduledTime,
    duration: 30,
    status: AppointmentStatus.SCHEDULED,
    roomName: `telehealth-${id}-${scheduledTime.getTime()}`,
    reason
  };
};

// Generate some sample appointments
export const generateSampleAppointments = (): Appointment[] => {
  const now = new Date();
  const appointments: Appointment[] = [];

  // 🔴 DEMO APPOINTMENT - John Doe + Dr. Sarah (ready to join NOW)
  const demoNow = new Date(now.getTime());
  appointments.push(
    createMockAppointment(
      mockPatients[0], // John Doe
      mockDoctors[0],  // Dr. Sarah Johnson
      demoNow,
      '🔴 DEMO: Join this appointment for testing (John Doe + Dr. Sarah)'
    )
  );

  // Today's appointment 1 - Current time + 2 hours (ready to join)
  const today1 = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  appointments.push(
    createMockAppointment(
      mockPatients[0],
      mockDoctors[0],
      today1,
      'Regular checkup for heart condition'
    )
  );

  // Today's appointment 2 - Current time + 3 hours (for testing concurrent calls)
  const today2 = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  appointments.push(
    createMockAppointment(
      mockPatients[1],
      mockDoctors[1],
      today2,
      'Follow-up consultation'
    )
  );

  // Today's appointment 3 - Current time (ready to join NOW for immediate testing)
  const todayNow = new Date(now.getTime());
  appointments.push(
    createMockAppointment(
      mockPatients[1],
      mockDoctors[0],
      todayNow,
      'Urgent consultation - Ready to join now'
    )
  );

  // Tomorrow's appointment
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(10, 0, 0, 0);
  appointments.push(
    createMockAppointment(
      mockPatients[0],
      mockDoctors[1],
      tomorrow,
      'General health consultation'
    )
  );

  // Next week appointment
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  nextWeek.setHours(14, 30, 0, 0);
  appointments.push(
    createMockAppointment(
      mockPatients[0],
      mockDoctors[2],
      nextWeek,
      'Annual physical examination'
    )
  );

  return appointments;
};
