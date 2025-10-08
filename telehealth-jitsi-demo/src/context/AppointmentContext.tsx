import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Appointment } from '../types/appointment.types';
import { generateSampleAppointments } from '../utils/mockData';

interface AppointmentContextType {
  appointments: Appointment[];
  addAppointment: (appointment: Appointment) => void;
  getAppointmentById: (id: string) => Appointment | undefined;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

const STORAGE_KEY = 'telehealth-appointments';

// Load appointments from localStorage or generate new ones
const loadAppointments = (): Appointment[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convert date strings back to Date objects
      const appointments = parsed.map((apt: Appointment) => ({
        ...apt,
        scheduledTime: new Date(apt.scheduledTime)
      }));
      console.log('✅ Loaded appointments from localStorage:', appointments.length, 'appointments');
      console.log('Appointment IDs:', appointments.map((a: Appointment) => a.id));
      return appointments;
    }
  } catch (error) {
    console.error('Failed to load appointments from localStorage:', error);
  }

  // Generate and save new appointments if none exist
  const newAppointments = generateSampleAppointments();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newAppointments));
  console.log('🆕 Generated NEW appointments and saved to localStorage:', newAppointments.length);
  console.log('Appointment IDs:', newAppointments.map((a: Appointment) => a.id));
  return newAppointments;
};

export const AppointmentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(loadAppointments());

  const addAppointment = (appointment: Appointment) => {
    setAppointments(prev => {
      const updated = [...prev, appointment];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const getAppointmentById = (id: string) => {
    return appointments.find(apt => apt.id === id);
  };

  // Sync appointments to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  return (
    <AppointmentContext.Provider value={{ appointments, addAppointment, getAppointmentById }}>
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error('useAppointments must be used within an AppointmentProvider');
  }
  return context;
};
