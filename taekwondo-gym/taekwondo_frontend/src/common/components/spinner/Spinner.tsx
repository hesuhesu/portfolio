const Spinner = ({ fullscreen = false }: { fullscreen?: boolean }) => {
    return (
        <div className={fullscreen ? 'spinner-overlay' : 'spinner-inline'}>
            <div className="spinner" />
        </div>
    );
};

export default Spinner;