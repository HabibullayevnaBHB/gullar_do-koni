import React from 'react';
interface AvatarProps {
  avatarId: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
export function Avatar({
  avatarId,
  size = 'md',
  className = ''
}: AvatarProps) {
  const sizes = {
    sm: 'w-10 h-10 text-lg',
    md: 'w-16 h-16 text-2xl',
    lg: 'w-24 h-24 text-4xl',
    xl: 'w-32 h-32 text-6xl'
  };
  // Simple emoji mapping for avatars
  const getAvatarEmoji = (id: string) => {
    switch (id) {
      case 'boy-1':
        return '👦';
      case 'girl-1':
        return '👧';
      case 'robot':
        return '🤖';
      case 'cat':
        return '🐱';
      case 'dog':
        return '🐶';
      case 'alien':
        return '👽';
      default:
        return '🙂';
    }
  };
  return <div className={`flex items-center justify-center bg-white rounded-full border-4 border-yellow-400 shadow-md ${sizes[size]} ${className}`}>
      {getAvatarEmoji(avatarId)}
    </div>;
}