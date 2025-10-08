export const generateRoomName = (appointmentId: string): string => {
  // Create a secure, unique room name
  // Format: telehealth-{appointmentId}-{timestamp}
  return `telehealth-${appointmentId}-${Date.now()}`;
};

export const parseRoomName = (roomName: string): { appointmentId: string } | null => {
  const match = roomName.match(/^telehealth-([a-f0-9-]+)-\d+$/);
  if (!match) return null;
  return { appointmentId: match[1] };
};
