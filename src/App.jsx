import React, { useState, useRef } from "react";
import bytesExtractor from "./BytesExtractor.jsx";
import pixelExtractor from "./PixelExtractor.jsx";
import ImageExporter from "./ExportImage.jsx"

function App() {
    const ContextPixelsData = useRef({current: null});

    const [imageSrc, setImageSrc] = useState(null);

    const handleChange = async (e) => {
        const file = e.target.files[0];

        if (!file) return;

        try {
            const bytes = await bytesExtractor(file);

            console.log(bytes);
            console.log("Ukupno bajtova:", bytes.length);

            const imageUrl = URL.createObjectURL(file);

            setImageSrc(imageUrl);

            const pixelsData = await pixelExtractor(file);
            console.log("Pikseli:");
            console.log(pixelsData.pixels);
            ContextPixelsData.current["current"] = pixelsData
        }
        catch(err) {
            console.log("Desila se greska:", err);
        }
    };

    const ExportT1 = () => {
        if (ContextPixelsData.current["current"] == null){
            console.log("nothing to export");
            return;
        }
        console.log("Export poceo");
        ImageExporter(ContextPixelsData.current["current"], "bmp");
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>Upload slike</h1>

            <input
                type="file"
                accept="image/*"
                onChange={handleChange}
            />

            {imageSrc && (
                <div
                    style={{
                        marginTop: "20px",
                        width: "350px",
                        border: "2px solid gray",
                        padding: "10px"
                    }}
                >
                    <img
                        src={imageSrc}
                        alt="Preview"
                        style={{
                            width: "100%",
                            display: "block"
                        }}
                    />

                    <button onClick={ExportT1}>
                        Export u bmp    
                    </button>
                </div>
            )}
        </div>
    );
}

export default App;