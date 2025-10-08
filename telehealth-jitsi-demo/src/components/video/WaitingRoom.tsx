import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Mic, MicOff, VideoOff } from 'lucide-react';
import { Appointment } from '../../types/appointment.types';
import { User } from '../../types/user.types';
import { format } from 'date-fns';

interface WaitingRoomProps {
  appointment: Appointment;
  currentUser: User;
}

export const WaitingRoom: React.FC<WaitingRoomProps> = ({
  appointment,
  currentUser
}) => {
  const navigate = useNavigate();
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [timeUntilAppointment, setTimeUntilAppointment] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = appointment.scheduledTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeUntilAppointment('Starting now...');
      } else {
        const minutes = Math.floor(diff / 60000);
        setTimeUntilAppointment(`Starting in ${minutes} minutes`);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [appointment.scheduledTime]);

  const joinCall = () => {
    navigate(`/meeting/${appointment.id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Waiting Room</h1>

        <div className="mb-6">
          <p className="text-lg text-gray-700">
            Appointment with <strong>{appointment.doctorName}</strong>
          </p>
          <p className="text-sm text-gray-500">{appointment.doctorSpecialty}</p>
          <p className="text-sm text-gray-500 mt-2">
            {format(appointment.scheduledTime, 'PPP p')}
          </p>
          <p className="text-sm text-blue-600 font-semibold mt-1">{timeUntilAppointment}</p>
        </div>

        {/* Video Preview */}
        <div className="bg-gray-900 rounded-lg aspect-video mb-6 flex items-center justify-center relative overflow-hidden">
          {videoEnabled ? (
            <div className="flex flex-col items-center">
              <Video className="text-white mb-2" size={48} />
              <p className="text-white text-sm">Camera Preview</p>
              <p className="text-gray-400 text-xs mt-1">(Browser will request permission)</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <VideoOff className="text-white mb-2" size={48} />
              <p className="text-white text-sm">Camera Off</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-4 mb-6 justify-center">
          <button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`p-4 rounded-full transition ${audioEnabled ? 'bg-gray-200 hover:bg-gray-300' : 'bg-red-500 hover:bg-red-600'}`}
            title={audioEnabled ? 'Mute Microphone' : 'Unmute Microphone'}
          >
            {audioEnabled ? <Mic size={24} /> : <MicOff size={24} className="text-white" />}
          </button>
          <button
            onClick={() => setVideoEnabled(!videoEnabled)}
            className={`p-4 rounded-full transition ${videoEnabled ? 'bg-gray-200 hover:bg-gray-300' : 'bg-red-500 hover:bg-red-600'}`}
            title={videoEnabled ? 'Turn Off Camera' : 'Turn On Camera'}
          >
            {videoEnabled ? <Video size={24} /> : <VideoOff size={24} className="text-white" />}
          </button>
        </div>

        <button
          onClick={joinCall}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Join Call
        </button>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full mt-3 bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
