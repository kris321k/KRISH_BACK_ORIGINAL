const play = require("../services/videoplaying")


const videoPlayer = (req, res) => {


    try {


        const filename = req.params.filename
        const range = req.headers.range

        console.log(filename)

        const { file, headers } = play(filename, range)

        res.writeHead(206, headers)
        file.pipe(res)
        
    } catch (error) {

        res.status(500).json({
            'error': error.message
        })
    }
}


module.exports = videoPlayer
