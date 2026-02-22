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

// list user
app.get('/user/list', (req, res) => {
    res.status(200).json({
        list_user: database
    })
})


// add user
app.post('user/add', (req, res) => {
    const name = req.body.namae
    const umur = req.body.umur

    if (!name && !umur) {
        return res.json({
            error: 'username / umur wajib di isii'
        })
    }

    database.push({ name: name, umur: umur})

    res.status(201).json({
        message: 'data berehasil di tambahkan',
        user: {
            username: name,
            umur: umurr
        }
    })
})


// update username
app.put('/user/edit/:username', (req, res) => {
    const { username } = req.params
    const { name } = req.body

    const cari = database.find((u) => u.name === name)

    if (!cari) {
        return res.json({
            message: 'username tidak ditemukan'
        })
    }

    if (cari) {
        cari.name = name
    }

    res.status(201).json({
        message: 'username berhasil di update',
        username: cari
    })
})



// update umur
app.put('/user/edit/:username', (req, res) => {
    const { username } = req.params
    const { umur } = req.body

    const cari = database.find((u) => u.umur === umur)

    const cariUsername = database.find((u) => u.name === username);

    if (!cariUsername) {
        return res.json({
            message: 'username tidak ditemukan'
        })
    }

    if (cari) {
        cari.umur = umur
    }

    res.status(201).json({
        message: 'umur berhasil di update',
        username: cari
    })
})



// hidupin di port 3006
app.listen(PORT, () => {
    console.log('server berhasil dijalankan')
})