import React from 'react';
import '../../styles/global.css';

const Input = ({
  type = 'text',
  label,
  name,
  value,
  onChange,
  error,
  required = false,
  className = '',
  ...props
}) => {
  const inputId = `input-${name}`;
  const inputClass = `input ${error ? 'error' : ''} ${className}`;

  return (
    <div className="input-group">
      {label && (
        <label htmlFor={inputId}>
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className={inputClass}
        required={required}
        {...props}
      />
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default Input;