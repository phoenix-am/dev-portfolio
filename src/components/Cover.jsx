import PropTypes from "prop-types";

/** An article's cover photo, or a plain lilac block with its category when it has none. */
const Cover = ({ src, label, className = "" }) => (
  <div className={`overflow-hidden rounded-lg bg-accent text-accent-on ${className}`}>
    {src ? (
      <img src={src} alt="" className="w-full h-full object-cover" />
    ) : (
      <span className="flex h-full items-end p-5 font-heading font-bold text-2xl leading-none tracking-tight">
        {label}
      </span>
    )}
  </div>
);

Cover.propTypes = {
  src: PropTypes.string,
  label: PropTypes.string,
  className: PropTypes.string,
};

export default Cover;
