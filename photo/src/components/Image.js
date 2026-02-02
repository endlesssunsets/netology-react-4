export default function Image({ dataURL, onClose }) {
    return (
        <div className="image">
            <button className="close" onClick={onClose}>
                X
            </button>
            <img
                width={256}
                height={256}
                src={dataURL} />
        </div>
    );
}