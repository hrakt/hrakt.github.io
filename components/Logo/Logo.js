// "Notch" mark: a rounded square with notches cut from the top and bottom,
// leaving a solid H. Inherits its color from `currentColor`.
export const LOGO_PATH =
  "M8 4h8v11h8V4h8a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4h-8V25h-8v11H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z";

const Logo = ({ size = 40, className, title }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    className={className}
    role={title ? "img" : undefined}
    aria-label={title}
    aria-hidden={title ? undefined : true}
  >
    <path d={LOGO_PATH} fill="currentColor" />
  </svg>
);

export default Logo;
