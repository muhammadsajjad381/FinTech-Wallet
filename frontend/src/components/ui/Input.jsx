import React from 'react';

/**
 * Reusable input component with label and Tailwind styling.
 * @param {object} props
 * @param {string} props.label - Input label.
 * @param {string} props.type - Input type (e.g., 'text', 'email').
 * @param {string} props.name - Input name attribute.
 * @param {string|number} props.value - Controlled value.
 * @param {function} props.onChange - Change handler.
 * @param {string} [props.placeholder] - Placeholder text.
 * @param {boolean} [props.required] - Required flag.
 */
const Input = ({ label, type = 'text', name, value, onChange, placeholder = '', required = false }) => (
  <div className="mb-4">
    {label && (
      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
        {label}
      </label>
    )}
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      className="w-full px-4 py-3 bg-slate-950/60 border border-slate-800 rounded-md focus:outline-none focus:border-indigo-500 text-slate-200 placeholder-slate-600 transition duration-300"
    />
  </div>
);

export default Input;
