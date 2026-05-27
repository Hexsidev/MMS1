export default async function SlikaUByte_Array(file) {


    return new Promise((resolve, reject) => {
        const citac_r = new FileReader();

        citac_r.onload = () => {
            const rezultat = citac_r.result; //neindeksiran,bin
            const uint8Array = new Uint8Array(rezultat); //neindeksiran

            const bytes = Array.from(uint8Array);

            resolve(bytes);
        };

        citac_r.onerror = reject;

        citac_r.readAsArrayBuffer(file); //on load ide posle ovoga
    });
}