import { useState } from "react";
import "./App.css";
import Upload from "./components/Upload";
import Gallery from "./components/Gallery";

function App() {
  const [images, setImages] = useState([]);

  return (
    <>
      <Upload
        images={images}
        setImages={setImages} />
      <Gallery
        images={images}
        setImages={setImages} />
    </>
  );
}

export default App
