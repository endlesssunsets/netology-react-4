import Image from "./Image";

export default function Gallery({ images, setImages }) {
    function deleteImage(dataURL) {
        const imgs = images.slice();
        imgs.splice(images.indexOf(dataURL), 1);
        setImages(imgs);
    }

    return (
        <div className="gallery">
            {images.map((dataURL) => (
                <Image
                    dataURL={dataURL}
                    onClose={() => deleteImage(dataURL)} />
            ))}
        </div>
    );
}