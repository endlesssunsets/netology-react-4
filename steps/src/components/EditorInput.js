import { useEffect } from "react";
import { useState } from "react";

export default function EditorInput({ label, name, type, defaultValue, disabled }) {
    const [value, setValue] = useState("");

    useEffect(() => {
        if(defaultValue != undefined) {
            setValue(defaultValue);
        }
    }, [defaultValue]);

    function onInput({target}) {
        if(!disabled) {
            setValue(target.value)
        }
    }

    return (
        <div className="input">
            <label htmlFor={name}>{label}</label>
            <input
                name={name}
                type={type}
                step={type == "number" ? "0.01" : undefined}
                value={value}
                onInput={onInput}
                required />
        </div>
    );
}