const path = require("path")
const fs = require("fs")

const AudioPlay = (filename, range) => {

    const filePath = path.join(process.cwd(), "public", "audio", filename)

    

    if (!fs.existsSync(filePath)) {
        throw new Error("Audio file not found")
    }

    const stat = fs.statSync(filePath)
    const fileSize = stat.size

    if (!range) {
        throw new Error("Range header not specified")
    }

    
    const parts = String(range).replace(/bytes=/, "").split("-")
    const start = parseInt(parts[0], 10)
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1

    if (start >= fileSize || end >= fileSize) {
        throw new Error("Range out of bounds")
    }
    
    const chunkSize = end - start + 1
    const file = fs.createReadStream(filePath, { start, end })


    const headers = {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunkSize,
        "Content-Type": "audio/mp3",
    }

    return { file, headers }
    
}

module.exports = AudioPlay
