import "./RoleSwitcher.css";

export type Role = "passenger" | "driver";

export type RoleSwitcherProps = {
  value: Role;
  onChange: (value: Role) => void;
};

export function RoleSwitcher({
  value,
  onChange,
}: RoleSwitcherProps) {
  return (
    <div
      className="role-switcher"
      role="tablist"
      aria-label="Role switcher"
    >
      <button
        type="button"
        role="tab"
        aria-selected={value === "passenger"}
        className={`role-switcher__item ${
          value === "passenger" ? "role-switcher__item--active" : ""
        }`}
        onClick={() => onChange("passenger")}
      >
        Passenger
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={value === "driver"}
        className={`role-switcher__item ${
          value === "driver" ? "role-switcher__item--active" : ""
        }`}
        onClick={() => onChange("driver")}
      >
        Driver
      </button>
    </div>
  );
}