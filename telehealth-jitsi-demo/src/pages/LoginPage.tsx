import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Video, ArrowLeft, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { mockDoctors, mockPatients } from '../utils/mockData';
import { UserRole } from '../types/user.types';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Avatar } from '../components/ui/Avatar';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();

  const roleParam = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState<UserRole>(
    roleParam === 'doctor' ? UserRole.DOCTOR : UserRole.PATIENT
  );

  const handleLogin = (userId: string) => {
    const users = selectedRole === UserRole.DOCTOR ? mockDoctors : mockPatients;
    const user = users.find(u => u.id === userId);

    if (user) {
      login(user);
      navigate('/dashboard');
    }
  };

  const users = selectedRole === UserRole.DOCTOR ? mockDoctors : mockPatients;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 border border-neutral-100">
        {/* Logo Header */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="bg-primary-600 p-2 rounded-xl">
            <Video className="text-white" size={32} />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-neutral-900">TeleHealth Connect</h1>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-neutral-800 mb-6 text-center">Sign In</h2>

        {/* Role Toggle */}
        <div className="flex gap-2 mb-6 bg-neutral-100 p-1 rounded-xl">
          <button
            onClick={() => setSelectedRole(UserRole.PATIENT)}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-200 ${
              selectedRole === UserRole.PATIENT
                ? 'bg-primary-600 text-white shadow-md'
                : 'text-neutral-700 hover:text-neutral-900'
            }`}
          >
            Patient
          </button>
          <button
            onClick={() => setSelectedRole(UserRole.DOCTOR)}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-200 ${
              selectedRole === UserRole.DOCTOR
                ? 'bg-medical-600 text-white shadow-md'
                : 'text-neutral-700 hover:text-neutral-900'
            }`}
          >
            Doctor
          </button>
        </div>

        {/* User Selection */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-neutral-600 mb-4">
            Select a {selectedRole === UserRole.DOCTOR ? 'doctor' : 'patient'} account to continue:
          </p>
          {users.map(user => (
            <Card
              key={user.id}
              hover
              padding="md"
              className="cursor-pointer border-2 border-neutral-200 hover:border-primary-400 transition-all"
              onClick={() => handleLogin(user.id)}
            >
              <div className="flex items-center gap-4">
                <Avatar
                  name={user.name}
                  size="lg"
                  variant={selectedRole === UserRole.DOCTOR ? 'medical' : 'primary'}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-neutral-900">{user.name}</h3>
                  {user.specialty && (
                    <Badge
                      variant={selectedRole === UserRole.DOCTOR ? 'medical' : 'primary'}
                      size="sm"
                      className="mt-1"
                    >
                      {user.specialty}
                    </Badge>
                  )}
                  <p className="text-sm text-neutral-500 mt-1">{user.email}</p>
                </div>
                <ArrowRight className="text-neutral-400" size={20} />
              </div>
            </Card>
          ))}
        </div>

        {/* Back Button */}
        <div className="mt-6 pt-6 border-t border-neutral-200">
          <Button
            variant="ghost"
            size="md"
            fullWidth
            icon={ArrowLeft}
            onClick={() => navigate('/')}
          >
            Back to Home
          </Button>
        </div>

        {/* Demo Mode Warning */}
        <div className="mt-4 bg-warning-light border border-yellow-300 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-yellow-700 flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-sm font-semibold text-yellow-900 mb-1">Demo Mode</p>
              <p className="text-xs text-yellow-800">
                This is a demonstration. No real authentication is performed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
