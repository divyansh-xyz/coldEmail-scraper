import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'default', ...props }, ref) => {
    
    const baseClass = "inline-flex items-center justify-center rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neon-red disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      primary: "bg-neon-red text-white hover:bg-neon-red-hover shadow-[0_0_15px_rgba(244,26,26,0.2)] hover:shadow-[0_0_25px_rgba(244,26,26,0.4)]",
      secondary: "bg-transparent border border-border-dim text-text-muted hover:text-white hover:bg-surface hover:border-text-muted",
      ghost: "hover:bg-surface hover:text-white text-text-muted"
    };

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-8 px-3 text-xs",
      lg: "h-12 px-8 text-base",
      icon: "h-10 w-10"
    };

    return (
      <button
        ref={ref}
        className={`${baseClass} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
