import React from 'react';

const FormInput = ({ label, id, type = 'text', error, options, ...props }) => {
  return (
    <div className="form-group">
      {label && <label htmlFor={id} className="form-label">{label}</label>}
      
      {type === 'select' ? (
        <select
          id={id}
          className={`form-input ${error ? 'error' : ''}`}
          {...props}
        >
          <option value="" disabled>Select {label}</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={type}
          className={`form-input ${error ? 'error' : ''}`}
          {...props}
        />
      )}
      
      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default FormInput;
