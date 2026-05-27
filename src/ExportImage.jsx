import PixelsData from "./PixelsData.jsx";
import MSIFORMAT from "./msi.jsx"

const AvailableFormats = ["msi", "bmp"]; // ovo cu da zamenim

const Funkcije = {
    msi: function(pixelsData){
        const format_msi = new MSIFORMAT("MSI0", 1, pixelsData.width, pixelsData.height, 3, 1, 0, 0, new Uint8Array(0), pixelsData.pixelsData, 4);
    },
    bmp: function(pixelsData) {
        let result = false;

        const canvas = document.createElement("canvas");

        canvas.width = pixelsData.width;
        canvas.height = pixelsData.height;

        const crc = canvas.getContext("2d");

        const imageData = crc.createImageData(
            pixelsData.width,
            pixelsData.height
        );

        const pixels = pixelsData.pixels;

        for(let i = 0, j = 0; i < pixels.length; i += 4, j += 4) {

            imageData.data[j] = pixels[i];
            imageData.data[j + 1] = pixels[i + 1];
            imageData.data[j + 2] = pixels[i + 2];
            imageData.data[j + 3] = pixels[i + 3];
        }

        crc.putImageData(imageData, 0, 0);

        canvas.toBlob((blob) => {

            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");

            a.href = url;
            a.download = "image.bmp";

            a.click();

            URL.revokeObjectURL(url);

        }, "image/bmp");
    }
}

export default function ExportImage(pixelsData, targetFormat){
    //pikseli ce uvek da dodju u RGB formatu ovde

    if (!AvailableFormats.includes(targetFormat)){
        console.log("Format unavailable");
        return;
    }

    let rezultat = Funkcije[targetFormat](pixelsData);
}