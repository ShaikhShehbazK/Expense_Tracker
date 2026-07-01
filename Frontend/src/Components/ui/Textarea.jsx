const Textarea = ({ label, id, className = "", ...props }) => (
  <div>
    {label && (
      <label htmlFor={id} className="field-label">
        {label}
      </label>
    )}
    <textarea id={id} className={`textarea-field ${className}`} {...props} />
  </div>
);

export default Textarea;
