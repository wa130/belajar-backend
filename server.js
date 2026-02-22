const express = require('express')
const app = express()
const PORT = 3006

app.use(express.json())

const database = [
    { name: 'nasyuwa', umur: 17 }
]

// mencari username
app.get('/user/cari', (req, res) => {
    const username = req.query.username

    const cari = database.find((database) => database.name === username )

    if (!username) {

        return res.json({
            message: 'username harus di isi'
        })
    }
    
    if (!cari) {
        
        return res.status(404).json({

            error: 'username tidak ditemukan'
        })
    }

    res.status(200).json({
        message: 'success',
        username: cari
    })
})

// list data
app.get('/user/list', (req, res) => {
    res.status(200).json({
        list_user: database
    })
})

// hidupin di port 3006
app.listen(PORT, () => {
    console.log('server berhasil dijalankan')
})