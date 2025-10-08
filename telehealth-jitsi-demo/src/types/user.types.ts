export enum UserRole {
  PATIENT = 'patient',
  DOCTOR = 'doctor'
}

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  specialty?: string; // for doctors
}
