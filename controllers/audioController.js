const AudioPlay = require("../services/audioPlay")


const audioPlayer = (req, res) => {


    try {


        const filename = req.params.filename
        const range = req.headers.range
                

        const { file, headers } = AudioPlay(filename, range)
    
        res.writeHead(206, headers)
        file.pipe(res)

    } catch (error) {

        res.status(500).json({
            'error' : error.message
        })
    }
}


module.exports = audioPlayer
