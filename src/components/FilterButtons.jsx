import PropTypes from "prop-types";

const FilterButtons = ({ label, options, selected, onSelect }) => (
  <div role="group" aria-label={label} className="flex flex-wrap gap-2">
    {options.map((option) => (
      <button
        key={option}
        type="button"
        aria-pressed={selected === option}
        onClick={() => onSelect(option)}
        className={`min-h-[44px] px-4 rounded-lg border text-[15px] transition-colors ${
          selected === option
            ? "bg-accent border-accent text-accent-on font-medium"
            : "border-line text-text-secondary hover:text-primary"
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);

FilterButtons.propTypes = {
  label: PropTypes.string.isRequired,
  options: PropTypes.arrayOf(PropTypes.string).isRequired,
  selected: PropTypes.string.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default FilterButtons;
