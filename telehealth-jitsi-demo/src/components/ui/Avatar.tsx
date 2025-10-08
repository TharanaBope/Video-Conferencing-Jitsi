import React from 'react';
import { User } from 'lucide-react';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type AvatarVariant = 'primary' | 'medical' | 'neutral';

type AvatarProps = {
  name: string;
  imageUrl?: string;
  size?: AvatarSize;
  variant?: AvatarVariant;
  className?: string;
};

const avatarSizes: Record<AvatarSize, { container: string; text: string; icon: number }> = {
  xs: { container: 'w-6 h-6', text: 'text-xs', icon: 14 },
  sm: { container: 'w-8 h-8', text: 'text-sm', icon: 16 },
  md: { container: 'w-12 h-12', text: 'text-lg', icon: 20 },
  lg: { container: 'w-16 h-16', text: 'text-2xl', icon: 28 },
  xl: { container: 'w-20 h-20', text: 'text-3xl', icon: 36 },
  '2xl': { container: 'w-24 h-24', text: 'text-4xl', icon: 44 },
};

const avatarVariants: Record<AvatarVariant, string> = {
  primary: 'bg-primary-100 text-primary-600',
  medical: 'bg-medical-100 text-medical-600',
  neutral: 'bg-neutral-200 text-neutral-700',
};

export const Avatar: React.FC<AvatarProps> = ({
  name,
  imageUrl,
  size = 'md',
  variant = 'primary',
  className = '',
}) => {
  const initials = name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeClasses = avatarSizes[size];

  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={name}
        className={`${sizeClasses.container} rounded-full object-cover border-2 border-white shadow-md ${className}`}
      />
    );
  }

  return (
    <div
      className={`
        ${sizeClasses.container}
        ${sizeClasses.text}
        ${avatarVariants[variant]}
        rounded-full flex items-center justify-center font-bold shadow-md border-2 border-white
        ${className}
      `.trim().replace(/\s+/g, ' ')}
    >
      {initials || <User size={sizeClasses.icon} />}
    </div>
  );
};
