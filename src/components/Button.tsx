import type { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  fullWidth?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = `
    h-[56px] rounded-[8px] font-normal text-[14px]
    transition-all duration-200 ease-out cursor-pointer
    focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
    active:scale-[0.98]
  `;

  const variantStyles = {
    primary: `
      bg-yellow-hover text-[#1F2937]
      hover:bg-yellow
      focus-visible:ring-yellow
      shadow-[0_2px_8px_rgba(251,192,45,0.3)]
    `,
    secondary: `
      bg-white text-gray-text border border-gray-border
      hover:bg-gray-50
      focus-visible:ring-gray-300
    `,
  };

  const widthStyles = fullWidth ? 'w-full' : 'px-8';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${widthStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
