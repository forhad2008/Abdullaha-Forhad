import React from 'react';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: 'subtle' | 'high';
  rounded?: string;
}

export const GlowCard: React.FC<GlowCardProps> = ({
  children,
  className = '',
  intensity = 'subtle',
  rounded = 'rounded-2xl',
}) => {
  const glowClass = intensity === 'high' ? 'uiverse-box' : 'uiverse-box-hover';

  return (
    <div className={`relative ${glowClass} ${rounded} p-[1.5px] overflow-hidden ${className}`}>
      <div className={`relative z-10 w-full h-full ${rounded} overflow-hidden`}>
        {children}
      </div>
    </div>
  );
};
