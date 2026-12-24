import PropTypes from "prop-types";

const PATHS = {
  arrow: "M5 12h14M13 6l6 6-6 6",
  back: "M19 12H5M11 6l-6 6 6 6",
  out: "M7 17L17 7M8 7h9v9",
  search: "M20 20l-4.2-4.2M18 11a7 7 0 11-14 0 7 7 0 0114 0z",
  moon: "M20.4 15.4A9 9 0 018.6 3.6 9 9 0 1020.4 15.4z",
  sun: "M12 3v1.5M12 19.5V21M21 12h-1.5M4.5 12H3M18.4 5.6l-1.1 1.1M6.7 17.3l-1.1 1.1M18.4 18.4l-1.1-1.1M6.7 6.7L5.6 5.6M16 12a4 4 0 11-8 0 4 4 0 018 0z",
  heart: "M12 20.5S3 15.4 3 9.2C3 6.3 5.2 4.5 7.6 4.5c1.9 0 3.5 1 4.4 2.7.9-1.7 2.5-2.7 4.4-2.7C18.8 4.5 21 6.3 21 9.2c0 6.2-9 11.3-9 11.3z",
  share: "M12 15V4M8 7.5L12 3.5l4 4M5 13v6h14v-6",
  person: "M16 8a4 4 0 11-8 0 4 4 0 018 0zM4.5 20.5a7.5 7.5 0 0115 0",
  calendar: "M8 3v4M16 3v4M4 10h16M6 5h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V7a2 2 0 012-2z",
  clock: "M12 7v5l3.5 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  tag: "M4 4h7.5l8.4 8.4a1.5 1.5 0 010 2.1l-5.4 5.4a1.5 1.5 0 01-2.1 0L4 11.5zM8 8h.01",
  link: "M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7",
};

const Icon = ({ name, className = "w-5 h-5", filled = false }) => (
  <svg
    className={`shrink-0 ${className}`}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={PATHS[name]} />
  </svg>
);

Icon.propTypes = {
  name: PropTypes.oneOf(Object.keys(PATHS)).isRequired,
  className: PropTypes.string,
  filled: PropTypes.bool,
};

export default Icon;
