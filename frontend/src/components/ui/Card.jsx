import React from 'react';

/**
 * Simple Card component for displaying content with a glassmorphism effect.
 * @param {object} props
 * @param {React.ReactNode} props.title - Card title.
 * @param {React.ReactNode} props.children - Card body content.
 * @param {string} [props.className] - Additional Tailwind classes.
 */
const Card = ({ title, children, className = '' }) => {
  return (
    <div className={`p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-xl shadow-xl ${className}`}>
      {title && <h3 className="text-lg font-semibold mb-3 text-slate-200">{title}</h3>}
      <div className="text-sm text-slate-300">{children}</div>
    </div>
  );
};

export default Card;
