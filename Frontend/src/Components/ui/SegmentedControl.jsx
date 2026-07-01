const SegmentedControl = ({ options, value, onChange }) => (
  <div className="tab-group">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        onClick={() => onChange(option)}
        className={`tab-item ${
          value === option ? "tab-item-active" : "tab-item-inactive"
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);

export default SegmentedControl;
