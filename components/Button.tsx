import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer relative z-10";
  
  const variants = {
    primary: "bg-biblical-deepblue text-white hover:opacity-90 focus:ring-blue-500 shadow-md",
    secondary: "bg-biblical-gold text-biblical-deepblue hover:opacity-90 focus:ring-yellow-500 shadow-md",
    outline: "border-2 border-biblical-deepblue text-theme-text hover:bg-theme-bg-muted focus:ring-blue-500",
    ghost: "text-theme-text hover:bg-theme-bg-muted hover:text-biblical-deepblue"
  };

  const sizes = "px-6 py-3 text-base";
  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};