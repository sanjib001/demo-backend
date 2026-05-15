import express from 'express'
import mongoose from 'mongoose'
import bodyParser from 'body-parser'

import serviveRoute from './routes/services.js'

const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded())

try {
    await mongoose.connect('mongodb://127.0.0.1:27017/demo-backend')
    app.listen(1234, () => {
        console.log('server is running on http://localhost:1234')
    })
    console.log('Sucessfully Connected with DataBase');
} catch (e) {
    console.log("failed to connect")
}


app.get('/', (req, res) => {
    res.send('Backend Running, All OK!! ')
})


app.use("/services", serviveRoute);

