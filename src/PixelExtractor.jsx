import bytesExtractor from "./BytesExtractor.jsx"
import PixelsData from "./PixelsData.jsx";

const AvailableFormats = ["msi", "bmp"]; // ovo cu da zamenim

const Funkcije = {
    msi: async function(bytes){
        
    },
    bmp: async function(file) {
        return new Promise((resolve, reject) => {
            const img = new Image();

            img.onload = () => {
                const Kanvas_ = document.createElement("canvas");
                const crc = Kanvas_.getContext("2d");

                Kanvas_.width = img.width;
                Kanvas_.height = img.height;

                crc.drawImage(img, 0, 0);

                const imagePodaci = crc.getImageData(
                    0,//koord
                    0,//koord
                    Kanvas_.width,
                    Kanvas_.height
                );

                //
                resolve(new PixelsData(imagePodaci.data, imagePodaci.width, imagePodaci.height, 3, "RGB"));
            };

            img.onerror = reject;

            img.src = URL.createObjectURL(file);
        });
    }
}

export default async function ExtractPixels(file){

    const extension = file.name.split('.').pop();
    if (!AvailableFormats.includes(extension)){
        console.log("Format nije podrzan" + toString(extension));
        return;
    }

    let pikseli = null;
    if (extension == "msi"){
        let bytes = null;
        try{
            bytes = await bytesExtractor(file);
        }catch(err){
            console.log(err)
            return;
        }
        pikseli = await Funkcije.msi(bytes);
    }else{
        pikseli = await Funkcije[extension](file);
    }

    return pikseli;
}