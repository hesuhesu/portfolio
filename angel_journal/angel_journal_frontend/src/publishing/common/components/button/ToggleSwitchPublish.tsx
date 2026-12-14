interface ToggleSwitchPublishProps {
  className?: string;
}

const ToggleSwitchPublish: React.FC<ToggleSwitchPublishProps> = ({
  className,
}) => {
  return (
    <>
      <input
        type='checkbox'
        role='switch'
        className={`toggle_switch ${className}`}
      />
    </>
  );
};

export default ToggleSwitchPublish;
