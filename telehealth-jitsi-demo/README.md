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
│   ├── appointment/       # Appointment booking components
│   ├── dashboard/         # Patient & Doctor dashboards
│   ├── video/            # VideoRoom & WaitingRoom
│   └── common/           # Reusable UI components
├── pages/                # Route pages
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── WaitingRoomPage.tsx
│   └── MeetingPage.tsx
├── context/              # React Context providers
│   ├── AuthContext.tsx
│   └── AppointmentContext.tsx
├── types/                # TypeScript type definitions
├── utils/                # Utility functions & config
│   ├── jitsiConfig.ts   # Jitsi SDK configuration
│   ├── roomGenerator.ts
│   └── mockData.ts
└── App.tsx              # Main app with routing
```

## ⚙️ Technology Stack

- **React 18** with TypeScript
- **Vite** - Fast build tool
- **@jitsi/react-sdk** - Official Jitsi Meet React SDK
- **React Router v6** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **date-fns** - Date utilities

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
- Use HTTPS (required for WebRTC)

### Video Call Not Connecting
- Check internet connection
- Verify firewall allows WebRTC
- For self-hosted: Open port 10000/UDP
- Try different browser (Chrome recommended)

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Additional Resources

- [Jitsi Meet Official Docs](https://jitsi.github.io/handbook/)
- [Jitsi React SDK](https://jitsi.github.io/handbook/docs/dev-guide/dev-guide-react-sdk/)
- [Jitsi Community Forum](https://community.jitsi.org/)
- [Docker Setup](https://github.com/jitsi/docker-jitsi-meet)

## 💡 Next Steps for Production

1. ✅ **Test the Demo** - Run and verify all features
2. ✅ **Demonstrate** - Show concurrent meeting capability to stakeholders
3. 🔄 **Self-Host Jitsi** - Set up your own server
4. 🔄 **Implement Backend** - Build API for appointments, users, authentication
5. 🔄 **Add JWT Auth** - Secure room access with tokens
6. 🔄 **Database Integration** - Store appointments, users, call logs
7. 🔄 **HIPAA Compliance** - Follow healthcare regulations
8. 🔄 **Payment Integration** - Billing for consultations
9. 🔄 **EHR Integration** - Connect with existing health records
10. 🚀 **Deploy** - Launch your telehealth platform!

## 📝 Development Commands

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type check
npm run type-check
```

## 📄 License

MIT License - Feel free to use for your projects

---

**Built with ❤️ to demonstrate the power of Jitsi for telehealth**

**Key Takeaway**: This demo proves that Jitsi enables **unlimited concurrent video consultations**, making it far superior to Zoom SDK's single-meeting limitation for telehealth applications!
