import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

const Button = React.forwardRef(({
  children,
  className,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  iconLeft,
  iconRight,
  onClick,
  type = 'button',
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-display font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary-hover text-white glow-red hover:shadow-[0_0_25px_rgba(255,14,31,0.4)] border border-primary',
    secondary: 'bg-transparent text-white border border-white hover:border-primary hover:text-primary hover:shadow-[0_0_20px_rgba(255,14,31,0.15)]',
    outlineRed: 'bg-transparent text-primary border border-primary hover:bg-primary hover:text-white hover:shadow-[0_0_25px_rgba(255,14,31,0.3)]',
    dark: 'bg-bg-card text-white border border-border-dark hover:border-white hover:bg-bg-card-hover',
    text: 'bg-transparent text-white hover:text-primary border-b-2 border-transparent hover:border-primary px-0 rounded-none',
  };

  const sizes = {
    sm: 'text-xs px-4 py-2 skew-x-[-6deg]',
    md: 'text-sm px-6 py-3 skew-x-[-6deg]',
    lg: 'text-base px-8 py-4 skew-x-[-6deg]',
    full: 'w-full text-base py-4 skew-x-[-6deg]',
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -2 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {/* Unskew children so text stays straight */}
      <span className="flex items-center justify-center gap-2 skew-x-[6deg]">
        {isLoading ? (
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        ) : (
          iconLeft && <span className="text-lg">{iconLeft}</span>
        )}
        
        {children}
        
        {!isLoading && iconRight && <span className="text-lg">{iconRight}</span>}
      </span>
    </motion.button>
  );
});

Button.displayName = 'Button';

export default Button;
