export const CircleProgressGradient = () => {
  const idCSS = 'hello';
  const gradientTransform = `rotate(90)`;
  return (
    <svg style={{ height: 0 }}>
      <defs>
        <linearGradient id={idCSS} gradientTransform={gradientTransform}>
          <stop offset="0%" stopColor="#C8EAF9" />
          <stop offset="25%" stopColor="#53B6DF" />
          <stop offset="50%" stopColor="#0C81B3" />
          <stop offset="75%" stopColor="#005275" />
          <stop offset="75%" stopColor="#004B6B" />
        </linearGradient>
      </defs>
    </svg>
  );
};
