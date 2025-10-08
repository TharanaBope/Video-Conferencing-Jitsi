import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Video, Users, Shield, Clock, ArrowRight, Sparkles, Zap, User as UserIcon, Stethoscope } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30" />

      {/* Header */}
      <header className="relative bg-white/80 backdrop-blur-md shadow-sm border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-primary-600 p-2 rounded-xl">
              <Video className="text-white" size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-neutral-900">TeleHealth Connect</h1>
              <p className="text-xs text-neutral-600">Secure Video Consultations</p>
            </div>
          </div>
          <Button variant="primary" size="lg" onClick={() => navigate('/login')}>
            Sign In
          </Button>
        </div>
      </header>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <Badge variant="primary" size="lg" className="mb-6 animate-fade-in">
            HIPAA-Compliant Platform
          </Badge>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight">
            Healthcare Video <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">
              Consultations Made Simple
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-neutral-600 mb-4 leading-relaxed">
            Connect with your doctor from anywhere with our secure, reliable video platform.
          </p>
          <p className="text-base lg:text-lg text-neutral-500 mb-8">
            Unlimited concurrent meetings. No time limits. Always available.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              size="xl"
              icon={Video}
              onClick={() => navigate('/login')}
            >
              Get Started Free
            </Button>
            <Button
              variant="outline"
              size="xl"
              onClick={() => navigate('/login')}
            >
              View Demo
            </Button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {/* Feature Card 1 */}
          <Card hover padding="lg">
            <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg">
              <Video className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3 text-neutral-800">HD Video Calls</h3>
            <p className="text-neutral-600 leading-relaxed">
              Crystal clear video quality for effective consultations with adaptive bitrate
            </p>
          </Card>

          {/* Feature Card 2 */}
          <Card hover padding="lg">
            <div className="w-14 h-14 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg">
              <Users className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3 text-neutral-800">Unlimited Meetings</h3>
            <p className="text-neutral-600 leading-relaxed">
              Multiple concurrent consultations with no limitations or restrictions
            </p>
          </Card>

          {/* Feature Card 3 */}
          <Card hover padding="lg">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg">
              <Shield className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3 text-neutral-800">Secure & Private</h3>
            <p className="text-neutral-600 leading-relaxed">
              End-to-end encryption for complete privacy and HIPAA compliance
            </p>
          </Card>

          {/* Feature Card 4 */}
          <Card hover padding="lg">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-5 shadow-lg">
              <Clock className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-xl mb-3 text-neutral-800">No Time Limits</h3>
            <p className="text-neutral-600 leading-relaxed">
              Spend as much time as needed with your patients without restrictions
            </p>
          </Card>
        </div>

        {/* Demo Section */}
        <Card padding="lg" className="border-2 border-primary-200">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-primary-100 p-3 rounded-xl">
              <Sparkles className="text-primary-600" size={32} />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-2">Interactive Demo</h3>
              <p className="text-neutral-600 text-base md:text-lg">
                Experience the platform firsthand with our interactive demonstration
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-primary-50 to-blue-50 border-l-4 border-primary-600 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-3">
              <Zap className="text-primary-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="font-semibold text-primary-900 mb-2">Key Advantage Over Zoom SDK</p>
                <p className="text-neutral-700">
                  Unlike Zoom SDK's limitation of only <strong>ONE concurrent meeting</strong>,
                  Jitsi enables <strong className="text-primary-700">unlimited simultaneous consultations</strong>
                  {' '}— perfect for busy medical practices with multiple doctors!
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card
              hover
              padding="lg"
              className="border-2 border-medical-200 bg-gradient-to-br from-white to-medical-50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-medical-500 rounded-xl flex items-center justify-center">
                  <Stethoscope className="text-white" size={24} />
                </div>
                <h4 className="font-bold text-xl text-neutral-900">Demo as Doctor</h4>
              </div>
              <p className="text-neutral-600 mb-6">
                View patient queue, manage appointments, and start video consultations
              </p>
              <Button
                variant="medical"
                size="lg"
                fullWidth
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/login?role=doctor')}
              >
                Login as Doctor
              </Button>
            </Card>

            <Card
              hover
              padding="lg"
              className="border-2 border-primary-200 bg-gradient-to-br from-white to-primary-50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center">
                  <UserIcon className="text-white" size={24} />
                </div>
                <h4 className="font-bold text-xl text-neutral-900">Demo as Patient</h4>
              </div>
              <p className="text-neutral-600 mb-6">
                Book appointments, join waiting rooms, and connect with doctors
              </p>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                icon={ArrowRight}
                iconPosition="right"
                onClick={() => navigate('/login?role=patient')}
              >
                Login as Patient
              </Button>
            </Card>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default HomePage;
