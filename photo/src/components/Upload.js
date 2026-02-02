export default function Upload({ images, setImages }) {
    const fileToDataUrl = file => {
        return new Promise((resolve, reject) => {
            const fileReader = new FileReader();
        
            fileReader.addEventListener('load', evt => {
            resolve(evt.currentTarget.result);
            });
            
            fileReader.addEventListener('error', evt => {
            reject(new Error(evt.currentTarget.error));
            });
            
            fileReader.readAsDataURL(file);
        });
    }

    const handleSelect = async (evt) => {
        const files = [...evt.target.files];
        const urls = await Promise.all(files.map(o => fileToDataUrl(o)));
        setImages([...images, ...urls]);
    }

    return (
        <>
            <label htmlFor="upload" className="upload-label">Click to select</label>
            <input
                id="upload"
                type="file"
                accept="image/*"
                multiple="multiple"
                onChange={handleSelect} />
        </>
    );
}