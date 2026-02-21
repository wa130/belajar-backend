const express = require('express')
const app  = express()
const PORT = 3002

app.use(express.json())

app.get('/', (req, res) => {
    res.json('halo nama saya nasyuwa')
})



app.listen(PORT, () => {
    console.log('server berhasil di jalankan')
})