export default function HexInput({ color, setColor, setError }) {
    function handleColorChange({target}) {
        const {_, value} = target;
        
        if(value.length > 7) {
            return;
        } else if(value.length == 7 && (!value.startsWith("#") || !/^#[0-9A-F]{6}$/i.test(value))) {
            setError(true);
        } else {
            setError(false);
        }

        setColor(value);
    }

    return (
        <input
            type="text"
            value={color}
            onChange={handleColorChange} />
    );
}