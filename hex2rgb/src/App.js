import { useState } from "react";
import "./App.css";
import HexInput from "./components/HexInput";
import { useEffect } from "react";

function App() {
  const [hexColor, setHexColor] = useState("#ffffff");
  const [error, setError] = useState(false);
  const [rgbColor, setRgbColor] = useState("rgb(255, 255, 255)");
  
  useEffect(() => {
    if(!error && hexColor.length == 7) {
      const hex = hexColor.substring(1);
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);

      setRgbColor(`rgb(${r},${g},${b})`);
    }
  }, [hexColor]);

  return (
    <div style={{width: "100%", height: "100%", backgroundColor: rgbColor}}>
      <div className="main-content-row">
        <div className="main-content-column">
          <HexInput
            color={hexColor}
            setColor={setHexColor}
            setError={setError} />
          <div className="box">
            {error ? "Ошибка!" : rgbColor}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
