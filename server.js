const express = require('express')
const app  = express()
const PORT = 3002

app.use(express.json())

app.get('/', (req, res) => {
    res.json('halo nama saya nasyuwa')
})


//params
app.get('/params/:id', (req, res) => {
    const id = req.params.id

    res.json({
        userID: id,
    })
})



//hidupuin servernyaa  (:
app.listen(PORT, () => {
    console.log('server berhasil di jalankan')
})