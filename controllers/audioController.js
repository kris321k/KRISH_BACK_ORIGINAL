const play = require("../services/mediaPlaying")

const audioPlayer = (req, res) => {


    try {


        const filename = req.params.filename
        const range = req.headers.range
        
        res.status(201).json({
            'filename' : filename
        })
   
    } catch (error) {

        res.status(500).json({
            'error' : error.message
        })
    }
}

module.exports = audioPlayer
