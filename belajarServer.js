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


//body
app.post('/login', (req, res) => {
    const email = req.body.email
    const password = req.body.password

    res.json({
        email,
        password
    })
})

//===============================\\
const data = [
    { name: 'nasyuwa', umur: 17 }
]

//query
app.get('/query', (req, res) => {
    const name = req.query.name

    const cari = data.find(u => u.name === name)
    if(cari) {
        res.json(cari)
    } else {
        res.json('maaf data tersebut tidak ada')
    }
})

//================ [ BELAJAR STATUS CODE ] ====================\\

//dengan params
app.get('/users/:id', (req, res) => {
    const id = req.params.id

    if(isNaN(id)) {{
        return res.status(400).json({
            error: 'id harus berupa angka'
        })
    }}

    res.status(200).json({
        userId : id
    })
})

// status 200
app.get('status-200', (req, res) => {
    res.status(200).json({
        message: 'request berhasil masuk',
        status: 200
    })
})



// 201 dengan request body
app.post('/status-201', (req, res) => {
    const { name } = req.body

    res.status(201).json({
        message: 'data berhasil dibuat',
        name,
    })
})


// 400 -bad request dengan body 
app.post('/status-400', (req, res) => {
    const { email } = req.body

    if (!email) {
        return res.status(400).json({
            error: "email wajib di isi"
        })
    }

    res.status(201).json({
        message: 'succes'
    })
})



// 404
app.use((req, res) => {
    res.status(404).json({
        error: "endpoint not found"
    })
})

//hidupuin servernyaa  (:
app.listen(PORT, () => {
    console.log('server berhasil di jalankan')
})