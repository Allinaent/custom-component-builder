const ColorPicker = ({ label, value, onChange }) => {
  return (
    <div className="color-picker">
      <label className="control-label">{label}</label>
      <div className="color-input-wrapper">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="color-input"
          aria-label={label}
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="color-text-input"
          aria-label={`${label} hex value`}
        />
      </div>
    </div>
  );
};

export default ColorPicker;
