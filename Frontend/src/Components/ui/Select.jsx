const Select = ({ label, id, children, className = "", ...props }) => (
  <div>
    {label && (
      <label htmlFor={id} className="field-label">
        {label}
      </label>
    )}
    <select id={id} className={`select-field ${className}`} {...props}>
      {children}
    </select>
  </div>
);

export default Select;
