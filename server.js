const Database = require('json-db-engine')
const express = require('express')
const app = express()
const db = new Database('./database/data.json')
const PORT = 3006

app.use(express.json())

app.get('user/:username', (req, res) => {
    const username = req.params.userename

    const cari = db.find('name', username)
    if (cari) {

        return res.status(200).json({
            message: 'success',
            username: username
        })
    }
})

// hidupin di port 3006
app.use(PORT, () => {
    console.log('server berhasil dijalankan')
})