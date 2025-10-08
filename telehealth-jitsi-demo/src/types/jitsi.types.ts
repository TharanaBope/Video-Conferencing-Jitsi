export type JitsiConfig = {
  domain: string;
  roomName: string;
  jwt?: string;
  userInfo: {
    displayName: string;
    email: string;
  };
  configOverwrite?: Record<string, any>;
  interfaceConfigOverwrite?: Record<string, any>;
}
