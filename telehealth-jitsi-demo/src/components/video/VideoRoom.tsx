import React, { useCallback } from 'react';
import { JitsiMeeting } from '@jitsi/react-sdk';
import { useNavigate } from 'react-router-dom';
import { createJitsiConfig } from '../../utils/jitsiConfig';
import { User } from '../../types/user.types';
import { Appointment } from '../../types/appointment.types';

interface VideoRoomProps {
  appointment: Appointment;
  currentUser: User;
}

export const VideoRoom: React.FC<VideoRoomProps> = ({ appointment, currentUser }) => {
  const navigate = useNavigate();

  const jitsiConfig = createJitsiConfig(appointment.roomName, currentUser);

  const handleApiReady = useCallback((externalApi: any) => {
    console.log('Jitsi API ready');

    // Listen to various events
    externalApi.addEventListener('videoConferenceJoined', () => {
      console.log('User joined the conference');
    });

    externalApi.addEventListener('videoConferenceLeft', () => {
      console.log('User left the conference');
      navigate('/dashboard', {
        state: { appointmentId: appointment.id }
      });
    });

    externalApi.addEventListener('participantJoined', (participant: any) => {
      console.log('Participant joined:', participant.displayName);
    });

    externalApi.addEventListener('participantLeft', (participant: any) => {
      console.log('Participant left:', participant.displayName);
    });

    // For production: Send events to your backend for logging
  }, [appointment.id, navigate]);

  const handleReadyToClose = useCallback(() => {
    navigate('/dashboard');
  }, [navigate]);

  return (
    <div className="h-screen w-screen">
      <JitsiMeeting
        domain={jitsiConfig.domain}
        roomName={jitsiConfig.roomName}
        configOverwrite={jitsiConfig.configOverwrite}
        interfaceConfigOverwrite={jitsiConfig.interfaceConfigOverwrite}
        userInfo={jitsiConfig.userInfo}
        onApiReady={handleApiReady}
        onReadyToClose={handleReadyToClose}
        getIFrameRef={(iframeRef) => {
          if (iframeRef) {
            iframeRef.style.height = '100vh';
            iframeRef.style.width = '100vw';
          }
        }}
      />
    </div>
  );
};
