const Input = ({
  label,
  id,
  hint,
  className = "",
  containerClassName = "",
  ...props
}) => (
  <div className={containerClassName}>
    {label && (
      <label htmlFor={id} className="field-label">
        {label}
      </label>
    )}
    <input id={id} className={`input-field ${className}`} {...props} />
    {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
  </div>
);

export default Input;
