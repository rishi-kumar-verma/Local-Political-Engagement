'use client';

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'success';
  children: React.ReactNode;
  className?: string;
}

export default function Badge({
  variant = 'primary',
  children,
  className = '',
}: BadgeProps) {
  const variants = {
    primary: 'bg-primary-container text-on-primary-container',
    secondary: 'bg-secondary-container text-on-secondary-container',
    tertiary: 'bg-tertiary-container text-on-tertiary-container',
    error: 'bg-error-container text-on-error-container',
    success: 'bg-tertiary text-on-tertiary',
  };

  return (
    <span
      className={`px-md py-xs rounded-full font-label-caps text-label-caps flex items-center gap-xs ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
