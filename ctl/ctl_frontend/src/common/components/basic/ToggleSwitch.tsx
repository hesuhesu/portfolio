interface ToggleSwitchPublishProps {
  className?: string;
  view: boolean;
  setView: (view: boolean) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchPublishProps> = ({
  className,
  view,
  setView,
}) => {
  return (
    <>
      <input
        type='checkbox'
        role='switch'
        className={`toggle_switch ${className}`}
        checked={view}
        onChange={(e) => setView(e.target.checked)}
      />
    </>
  );
};

export default ToggleSwitch;
