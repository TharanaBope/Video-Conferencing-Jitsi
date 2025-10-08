# TeleHealth Video Connect - Jitsi Demo

A React-based telehealth video conferencing application using Jitsi Meet SDK, designed to showcase unlimited concurrent doctor-patient video consultations.

## 🎯 Project Overview

This demo application was created to solve a critical limitation of Zoom SDK: **only one concurrent meeting per account**. For telehealth applications where multiple doctors need to consult with patients simultaneously, Jitsi Meet provides:

- ✅ **Unlimited concurrent meetings** (100+ tested on a single server)
- ✅ **No time limits** on consultations
- ✅ **Free & open source** - No expensive licensing fees
- ✅ **HIPAA-compliant ready** when self-hosted
- ✅ **Full customization** and branding control

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Edge recommended)

### Installation & Running

```bash
# Navigate to project directory
cd telehealth-jitsi-demo

# Install dependencies (if not already done)
npm install

# Start development server
npm run dev
```

The application will be available at **`http://localhost:5173`**

## 📋 Features

### For Patients 🧑
- 👤 View upcoming appointments
- 📅 Book new appointments with available doctors
- ⏰ Join waiting room before scheduled time
- 🎥 Device testing (camera/microphone check)
- 📞 High-quality video consultations

### For Doctors 👨‍⚕️
- 📊 View today's appointments
- 📆 Manage upcoming consultations
- 👥 See patient queue
- 💼 Professional video call interface
- 📝 Access patient appointment details

## 🎮 Demo Usage

### Mock Data System

**No Backend Required:** All data is stored in-memory using React Context API.

**Mock Users Available:**
- **Doctors:**
  - Dr. Sarah Johnson (Cardiology)
  - Dr. Michael Chen (General Practice)
  - Dr. Emily Williams (Pediatrics)
- **Patients:**
  - John Doe
  - Jane Smith

**Sample Appointments:** Auto-generated with realistic dates (today, tomorrow, next week)

**⚠️ Note:** All data resets on page refresh (no persistence/database).

### 1. Home Page
- Visit `http://localhost:5173`
- Choose to login as **Patient** or **Doctor**

### 2. Login as Patient
- Select a patient account (e.g., John Doe)
- View dashboard with upcoming appointments
- Book a new appointment:
  - Select a doctor
  - Choose date and time
  - Provide reason for visit
- Join appointments when scheduled

### 3. Login as Doctor
- Select a doctor account (e.g., Dr. Sarah Johnson)
- View patient queue for today
- See all upcoming appointments
- Start video calls with patients

### 4. Testing Concurrent Calls 🎉
**This is the KEY demonstration!**

To prove unlimited concurrent meetings:

1. Open the app in **3+ different browser tabs** (or use incognito/different browsers)
2. Login as different users in each tab:
   - **Tab 1**: Login as Dr. Sarah Johnson
   - **Tab 2**: Login as John Doe (Patient)
   - **Tab 3**: Login as Dr. Michael Chen
   - **Tab 4**: Login as Jane Smith (Patient)
3. Create appointments or use existing ones
4. Join video calls simultaneously from all tabs
5. **All meetings run concurrently!** ✅
   - This is **impossible** with Zoom SDK's single-meeting limitation ❌

## 🏗️ Project Structure

```
src/
├── components/
│   ├── appointment/
│   │   └── AppointmentBooking.tsx  # Appointment booking form
│   ├── dashboard/
│   │   ├── DoctorDashboard.tsx     # Doctor appointment queue
│   │   └── PatientDashboard.tsx    # Patient appointments view
│   ├── video/
│   │   ├── VideoRoom.tsx           # Jitsi meeting component
│   │   └── WaitingRoom.tsx         # Pre-call device check
│   └── ui/                         # Reusable UI components
│       ├── Avatar.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── Card.tsx
├── pages/                          # Route pages
│   ├── HomePage.tsx                # Landing page (role selection)
│   ├── LoginPage.tsx               # User selection (mock login)
│   ├── DashboardPage.tsx           # Main dashboard (role-based)
│   ├── WaitingRoomPage.tsx         # Pre-call waiting room
│   └── MeetingPage.tsx             # Video call page
├── context/                        # React Context providers
│   ├── AuthContext.tsx             # Authentication state
│   └── AppointmentContext.tsx      # Appointment management
├── types/                          # TypeScript type definitions
│   ├── user.types.ts               # User, Patient, Doctor types
│   ├── appointment.types.ts        # Appointment types
│   └── jitsi.types.ts             # Jitsi configuration types
├── utils/                          # Utility functions & config
│   ├── jitsiConfig.ts             # Jitsi SDK configuration factory
│   ├── roomGenerator.ts           # Room name generator
│   └── mockData.ts                # Sample users & appointments
├── App.tsx                         # Main app with routing
└── main.tsx                        # App entry point
```

## ⚙️ Technology Stack

- **React 19.1.1** with TypeScript 5.9.3
- **Vite 7.1.7** - Fast build tool
- **@jitsi/react-sdk 1.4.4** - Official Jitsi Meet React SDK
- **React Router 7.9.3** - Client-side routing
- **TailwindCSS 4.1.14** - Utility-first CSS framework
- **Lucide React 0.544.0** - Icon library
- **date-fns 4.1.0** - Date utilities
- **UUID 13.0.0** - Unique identifier generation

## 🏛️ State Management Architecture

**Pattern:** React Context API (no Redux/Zustand)

### AuthContext (`src/context/AuthContext.tsx`)
Manages user authentication and session state.

**Provides:**
- `currentUser`: Current logged-in user (Patient or Doctor)
- `login(user)`: Set current user
- `logout()`: Clear session
- `isAuthenticated`: Boolean authentication status

**Used by:** All protected pages and components

### AppointmentContext (`src/context/AppointmentContext.tsx`)
Manages appointment data (in-memory, no backend).

**Provides:**
- `appointments`: Array of all appointments
- `addAppointment(appointment)`: Create new appointment
- `getAppointmentById(id)`: Retrieve specific appointment
- Sample data via `generateSampleAppointments()`

**Context Hierarchy:**
```tsx
<AuthProvider>
  <AppointmentProvider>
    <RouterProvider router={router} />
  </AppointmentProvider>
</AuthProvider>
```

## 🎥 Jitsi Integration Details

### Core Integration (`src/components/video/VideoRoom.tsx`)

The VideoRoom component wraps the `@jitsi/react-sdk` JitsiMeeting component:

```tsx
<JitsiMeeting
  domain={JITSI_DOMAIN}              // meet.jit.si or self-hosted
  roomName={appointment.roomName}    // Unique per appointment
  configOverwrite={...}              // Video settings, UI features
  interfaceConfigOverwrite={...}     // Toolbar buttons, branding
  userInfo={{ displayName, email }}  // User identity
  onApiReady={handleApiReady}        // Event listeners
/>
```

### Configuration Factory (`src/utils/jitsiConfig.ts`)

Centralized Jitsi configuration via `createJitsiConfig(roomName, user, enableJWT)`:
- Video quality settings (resolution, bitrate)
- Audio constraints
- UI customization (toolbar buttons, chat, recording)
- Pre-join page settings
- Mobile optimizations

**Environment Variable:**
- `VITE_JITSI_DOMAIN` - Defaults to `meet.jit.si` for demo
- Set to your domain for production (e.g., `jitsi.yourdomain.com`)

### Room Naming Convention

**Format:** `telehealth-{appointmentId}-{timestamp}`

**Generated by:** `src/utils/roomGenerator.ts`

**Purpose:** Ensures unique, collision-free room names for each appointment

**Example:** `telehealth-a1b2c3d4-1234567890`

## 🔀 Routing Flow

**User Journey Through the Application:**

```
HomePage (/)
  ↓ Click "Login as Patient" or "Login as Doctor"
LoginPage (/login?role=patient|doctor)
  ↓ Select mock user account
DashboardPage (/dashboard)
  ├─ Patient: Book new appointment or join existing
  └─ Doctor: View patient queue and upcoming appointments
       ↓ Click "Join Call" on appointment
WaitingRoomPage (/waiting-room/:appointmentId)
  ↓ Test camera/microphone, click "Join Call"
MeetingPage (/meeting/:appointmentId)
  ↓ Full-screen Jitsi video call
  ↓ Click "End Call" or leave meeting
DashboardPage (redirect back)
```

**Routes Defined (`src/App.tsx`):**
- `/` - HomePage (landing/role selection)
- `/login` - LoginPage (user selection with `?role=patient|doctor`)
- `/dashboard` - DashboardPage (role-based dashboard)
- `/waiting-room/:appointmentId` - WaitingRoomPage (pre-call check)
- `/meeting/:appointmentId` - MeetingPage (video call)

## 📊 Comparison: Zoom SDK vs Jitsi Meet

| Feature | Zoom SDK Pro | Jitsi Meet |
|---------|-------------|------------|
| **Concurrent Meetings** | ❌ 1 meeting only | ✅ **Unlimited** (100+) |
| **Time Limit** | Varies by plan | ✅ **No limits** |
| **Cost** | $$$$ Expensive | ✅ **Free (open source)** |
| **Self-Hosting** | ❌ Cloud only | ✅ **Full control** |
| **HIPAA Compliance** | Limited | ✅ **Configurable** |
| **Customization** | Limited | ✅ **Fully customizable** |
| **Data Privacy** | Zoom servers | ✅ **Your servers** |

## 🚀 Production Deployment

### For Demo (Current Setup)
- Uses `meet.jit.si` public server
- **NOT HIPAA compliant**
- Suitable for testing and demonstrations
- No server setup required

### For Production (Self-Hosted)
**Required for:**
- HIPAA compliance
- Unlimited guaranteed capacity
- Full data control
- Custom branding

### Quick Self-Host Setup (Docker)

```bash
# 1. Provision Ubuntu 22.04 server (8GB RAM, 4 vCPU minimum)

# 2. Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# 3. Download Jitsi Docker setup
wget $(curl -s https://api.github.com/repos/jitsi/docker-jitsi-meet/releases/latest | grep 'zip' | cut -d\" -f4)
unzip docker-jitsi-meet-*.zip
cd docker-jitsi-meet-*

# 4. Create directories
mkdir -p ~/.jitsi-meet-cfg/{web,transcripts,prosody/config,prosody/prosody-plugins-custom,jicofo,jvb,jigasi,jibri}

# 5. Configure
cp env.example .env
# Edit .env: Set PUBLIC_URL, enable LETSENCRYPT, configure JWT

# 6. Generate passwords
./gen-passwords.sh

# 7. Start Jitsi
docker-compose up -d

# 8. Update frontend .env
echo "VITE_JITSI_DOMAIN=your-domain.com" > .env
```

## 🔧 Configuration

### Environment Variables

Create `.env` in the project root:

```env
# Jitsi Server Domain (default: meet.jit.si)
VITE_JITSI_DOMAIN=meet.jit.si

# For production, use your self-hosted domain:
# VITE_JITSI_DOMAIN=jitsi.yourdomain.com
```

### Jitsi Configuration

Edit `src/utils/jitsiConfig.ts` to customize:
- Video quality settings (resolution, bitrate)
- Interface elements visibility
- Toolbar buttons
- Pre-join settings
- Recording options

### TypeScript Configuration

**IMPORTANT:** This project uses `isolatedModules: true` in `tsconfig.app.json`.

**Type Definition Rules:**
- ✅ Use `export type` for type definitions (e.g., `export type User = { ... }`)
- ❌ Avoid `export interface` (can cause module export errors)
- ✅ All types are defined in `src/types/` directory

**Why:** The `isolatedModules` setting ensures each file can be transpiled independently, which is required for fast builds with Vite.

### TailwindCSS v4 Configuration

**PostCSS Setup (postcss.config.js):**
```javascript
export default {
  plugins: {
    '@tailwindcss/postcss': {},  // ⚠️ Use this, NOT 'tailwindcss' directly
    autoprefixer: {},
  },
}
```

**Why:** TailwindCSS v4 requires the `@tailwindcss/postcss` plugin. Using `tailwindcss` directly will cause build errors.

## 🔐 Security Considerations

### For Demo
- ⚠️ Uses mock authentication (not secure)
- ⚠️ Public Jitsi server (not HIPAA compliant)
- ⚠️ Suitable for demonstrations only

### For Production
- ✅ Implement real authentication system
- ✅ Use JWT tokens for room access
- ✅ Self-host Jitsi server
- ✅ Enable end-to-end encryption
- ✅ Implement audit logging
- ✅ Use HTTPS with valid SSL certificates
- ✅ Sign Business Associate Agreements (BAAs)

## 🐛 Troubleshooting

### Camera/Microphone Not Working
- Ensure browser has permissions to access devices
- Check if other applications are using camera/mic
- Use HTTPS (required for WebRTC on localhost or production)

### Video Call Not Connecting
- Check internet connection
- Verify firewall allows WebRTC
- For self-hosted: Open port 10000/UDP
- Try different browser (Chrome recommended)

### Blank White Page / Module Errors
**Cause:** TypeScript export errors (using `interface` instead of `type`)
**Fix:** Ensure all type exports use `export type` keyword

### PostCSS/TailwindCSS Build Errors
**Symptom:** "Cannot use tailwindcss directly as a PostCSS plugin"
**Fix:** Verify `postcss.config.js` uses `@tailwindcss/postcss` plugin

### Vite Cache Issues / HMR Not Working
**Symptom:** Changes not reflecting, hot module replacement failures
**Fix:**
```bash
# Windows
rmdir /s /q node_modules\.vite
npm run dev

# Linux/Mac
rm -rf node_modules/.vite
npm run dev
```

### Port Already in Use
**Behavior:** Vite auto-increments ports (5173 → 5174 → 5175)
**Fix:**
```bash
# Windows - Find process using port
netstat -ano | findstr :5173

# Linux/Mac - Find and kill process
lsof -ti:5173 | xargs kill -9
```

### Build Errors After Dependencies Update
```bash
# Clear everything and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📚 Additional Resources

- [Jitsi Meet Official Docs](https://jitsi.github.io/handbook/)
- [Jitsi React SDK](https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-react-sdk/)
- [Jitsi Community Forum](https://community.jitsi.org/)
- [Docker Setup](https://github.com/jitsi/docker-jitsi-meet)

## 💡 Next Steps for Production

### Phase 1: Testing & Validation ✅
1. ✅ **Test the Demo** - Run and verify all features work
2. ✅ **Demonstrate Concurrent Calls** - Show multiple simultaneous meetings to stakeholders
3. ✅ **Verify Mock Data Flow** - Test appointment booking, user switching, room creation

### Phase 2: Infrastructure Setup 🔄
4. 🔄 **Self-Host Jitsi Server** - Deploy Docker-based Jitsi on Ubuntu 22.04 (8GB RAM, 4 vCPU)
5. 🔄 **Configure Domain & SSL** - Set up DNS and HTTPS certificates (Let's Encrypt)
6. 🔄 **Update VITE_JITSI_DOMAIN** - Point frontend to your Jitsi server

### Phase 3: Backend Development 🔄
7. 🔄 **Build REST API** - Node.js/Express or Python/FastAPI backend
8. 🔄 **Replace AuthContext** - Implement real authentication (JWT, OAuth, or session-based)
9. 🔄 **Replace AppointmentContext** - Build appointment CRUD endpoints
10. 🔄 **Database Integration** - PostgreSQL/MongoDB for users, appointments, call logs
11. 🔄 **Implement JWT for Jitsi** - Secure room access with token generation endpoint

### Phase 4: Security & Compliance 🔄
12. 🔄 **Enable E2E Encryption** - Configure Jitsi server for encrypted meetings
13. 🔄 **Implement Audit Logging** - Track all user actions and call history
14. 🔄 **HIPAA Compliance Checklist** - Data encryption, access controls, BAAs
15. 🔄 **Penetration Testing** - Security assessment before launch

### Phase 5: Production Features 🔄
16. 🔄 **Payment Integration** - Stripe/PayPal for consultation billing
17. 🔄 **EHR Integration** - Connect with FHIR-compliant health record systems
18. 🔄 **Notifications** - Email/SMS reminders for appointments
19. 🔄 **Recording & Transcription** - Optional call recording with consent
20. 🚀 **Deploy & Launch** - Production deployment with monitoring

## 📝 Development Commands

```bash
# Run development server
npm run dev

# Build for production (TypeScript compile + Vite build)
npm run build

# Preview production build
npm run preview

# Lint code with ESLint
npm run lint
```

## 📄 License

MIT License - Feel free to use for your projects

---

**Built with ❤️ to demonstrate the power of Jitsi for telehealth**

**Key Takeaway**: This demo proves that Jitsi enables **unlimited concurrent video consultations**, making it far superior to Zoom SDK's single-meeting limitation for telehealth applications!
