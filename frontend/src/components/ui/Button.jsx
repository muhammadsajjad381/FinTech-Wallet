import React from 'react';

/**
 * Button component with customizable variants and sizes.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - Button label/content.
 * @param {function} [props.onClick] - Click handler.
 * @param {string} [props.type='button'] - Button type attribute.
 * @param {string} [props.variant='primary'] - Styling variant: primary, secondary, danger.
 * @param {string} [props.size='md'] - Size: sm, md, lg.
 */
const Button = ({ children, onClick, type = 'button', variant = 'primary', size = 'md' }) => {
  const baseClasses = 'font-semibold rounded-md transition-all duration-200 focus:outline-none';
  const sizeClasses = {
    sm: 'px-3 py-1 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }[size];
  const variantClasses = {
    primary: 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/20',
    secondary: 'bg-slate-800/60 hover:bg-slate-700 text-slate-200 border border-slate-600',
    danger: 'bg-rose-500 hover:bg-rose-600 text-white',
  }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${sizeClasses} ${variantClasses}`}
    >
      {children}
    </button>
  );
};

export default Button;
