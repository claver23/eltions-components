import React, { ReactNode } from 'react';

type ButtonSize = 'sm' | 'md' | 'lg';
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  isFullWidth?: boolean;
  isPill?: boolean;
  isIconOnly?: boolean;
}

export const Button = ({ 
  variant = 'primary', 
  size = 'md', 
  leftIcon,
  rightIcon,
  isLoading = false,
  isFullWidth = false,
  isPill = false,
  isIconOnly = false,
  className = '', 
  children,
  disabled,
  ...props 
}: ButtonProps) => {
  
  const baseStyles = "inline-flex items-center justify-center font-semibold transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed gap-2 overflow-hidden whitespace-nowrap";

  const roundedStyles = isPill ? "rounded-full" : {
    sm: "rounded-lg",
    md: "rounded-xl",
    lg: "rounded-2xl",
  }[size];

  const sizeStyles = {
    sm: isIconOnly ? "p-1.5" : "px-3 py-1.5 text-sm",
    md: isIconOnly ? "p-2.5" : "px-5 py-2.5 text-base",
    lg: isIconOnly ? "p-4" : "px-8 py-4 text-lg",
  }[size];

  const variants: Record<ButtonVariant, string> = {
    // Naranja Coral sobre el nuevo Dark se ve increíble
    primary: "bg-etlions-orange text-white shadow-lg shadow-etlions-orange/20 hover:brightness-110",
    // El secundario ahora usa el azul profundo amigable
    secondary: "bg-etlions-dark text-etlions-light hover:bg-etlions-gray shadow-md",
    outline: "border-2 border-etlions-orange text-etlions-orange hover:bg-etlions-orange hover:text-white bg-transparent",
    success: "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-600",
    danger: "bg-rose-500 text-white shadow-lg shadow-rose-500/20 hover:bg-rose-600",
    ghost: "bg-transparent text-etlions-gray hover:bg-etlions-orange/10 hover:text-etlions-orange",
  };

  const fullWidthStyle = isFullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${roundedStyles} ${sizeStyles} ${variants[variant]} ${fullWidthStyle} ${className}`} 
      disabled={isLoading || disabled}
      {...props} 
    >
      {isLoading && (
        <svg className="animate-spin h-[1.2em] w-[1.2em] text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}

      {!isLoading && (
        <>
          {leftIcon && <span className="flex shrink-0">{leftIcon}</span>}
          {!isIconOnly && children}
          {rightIcon && <span className="flex shrink-0">{rightIcon}</span>}
        </>
      )}

      {isLoading && !isIconOnly && <span className="ml-1">Cargando...</span>}
    </button>
  );
};