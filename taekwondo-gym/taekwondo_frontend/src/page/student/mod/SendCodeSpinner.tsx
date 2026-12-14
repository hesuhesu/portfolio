const SendCodeSpinner = ({
    fullscreen = false,
    currentIndex = 0,
    totalCount = 0,
}: {
    fullscreen?: boolean;
    currentIndex?: number;
    totalCount?: number;
}) => {
    return (
        <div
            style={{
                position: fullscreen ? 'fixed' : 'relative',
                top: fullscreen ? 0 : undefined,
                left: fullscreen ? 0 : undefined,
                width: fullscreen ? '100vw' : '100%',
                height: fullscreen ? '100vh' : '100%',
                zIndex: fullscreen ? 9999 : undefined,
                backgroundColor: fullscreen ? 'rgba(0, 0, 0, 0.4)' : 'transparent',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <div
                style={{
                    border: '4px solid #f3f3f3',
                    borderTop: '4px solid #3498db',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    animation: 'spin 0.8s linear infinite',
                }}
            />
            <div
                style={{
                    marginTop: '12px',
                    fontWeight: 600,
                    color: fullscreen ? '#fff' : '#000',
                    fontSize: '16px',
                }}
            >
                {currentIndex} / {totalCount}
            </div>

        </div>
    );
};

export default SendCodeSpinner;
