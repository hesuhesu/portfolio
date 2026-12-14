const FullWhiteOverlay = () => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: '#ffffff',
        zIndex: 2147483647,
      }}
    />
  );
};

export default FullWhiteOverlay;
