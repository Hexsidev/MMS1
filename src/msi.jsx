export default class MSIFormat {

    sizes = {
        MAGIC: 4,
        VERSION: 2,
        HEADER_LEN: 2,
        WIDTH: 4,
        HEIGHT: 4,
        CHANNELS: 1,
        COLORSPACE: 1,
        COMPRESSION: 1,
        RESERVED: 1,
        META_LEN: 4,
        PIXEL_LEN: 4,
        META: -1,
        PIXELS: -1,
        CRC32: 4
    }

    MAGIC = null
    VERSION = null
    HEADER_LEN = 28
    WIDTH = null
    HEIGHT = null
    CHANNELS = null
    COLORSPACE = null
    COMPRESSION = null
    RESERVED = null
    META_LEN = null
    PIXEL_LEN = null
    META = null
    PIXELS = null
    CRC32 = null

    constructor(
        magic,
        version,
        width,
        height,
        channels,
        colorspace,
        compression,
        reserved,
        meta,
        pixels,
        crc32
    ){
        this.MAGIC = magic
        this.VERSION = version
        this.WIDTH = width
        this.HEIGHT = height
        this.CHANNELS = channels
        this.COLORSPACE = colorspace
        this.COMPRESSION = compression
        this.RESERVED = reserved

        this.META = meta || new Uint8Array(0)
        this.PIXELS = pixels || new Uint8Array(0)

        this.META_LEN = this.META.length
        this.PIXEL_LEN = this.PIXELS.length

        this.CRC32 = crc32 || 0

        this.sizes.META = this.META_LEN
        this.sizes.PIXELS = this.PIXEL_LEN
    }

    download(filename = "image.msi") {

        const totalSize =
            this.HEADER_LEN +
            this.META_LEN +
            this.PIXEL_LEN +
            4

        const buffer = new ArrayBuffer(totalSize)

        const view = new DataView(buffer)

        const uint8 = new Uint8Array(buffer)

        let offset = 0

        // MAGIC

        for(let i = 0; i < this.MAGIC.length; i++) {
            view.setUint8(
                offset++,
                this.MAGIC.charCodeAt(i)
            )
        }

        // VERSION

        view.setUint16(offset, this.VERSION, true)
        offset += 2

        // HEADER_LEN

        view.setUint16(offset, this.HEADER_LEN, true)
        offset += 2

        // WIDTH

        view.setUint32(offset, this.WIDTH, true)
        offset += 4

        // HEIGHT

        view.setUint32(offset, this.HEIGHT, true)
        offset += 4

        // CHANNELS

        view.setUint8(offset++, this.CHANNELS)

        // COLORSPACE

        view.setUint8(offset++, this.COLORSPACE)

        // COMPRESSION

        view.setUint8(offset++, this.COMPRESSION)

        // RESERVED

        view.setUint8(offset++, this.RESERVED)

        // META_LEN

        view.setUint32(offset, this.META_LEN, true)
        offset += 4

        // PIXEL_LEN

        view.setUint32(offset, this.PIXEL_LEN, true)
        offset += 4

        // META

        uint8.set(this.META, offset)
        offset += this.META_LEN

        // PIXELS

        uint8.set(this.PIXELS, offset)
        offset += this.PIXEL_LEN

        // CRC32

        view.setUint32(offset, this.CRC32, true)

        // DOWNLOAD

        const blob = new Blob(
            [buffer],
            { type: "application/octet-stream" }
        )

        const url = URL.createObjectURL(blob)

        const a = document.createElement("a")

        a.href = url
        a.download = filename

        a.click()

        URL.revokeObjectURL(url)
    }
}