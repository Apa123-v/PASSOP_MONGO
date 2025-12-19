const express = require('express')
const {MongoClient} = require('mongodb' )
const dotenv= require('dotenv')
const bodyParser = require('body-parser')
const cors = require('cors')

dotenv.config()

const url = 'mongodb://localhost:27017'
const client = new MongoClient(url)

//database name
const dbName ='passop'
const app = express()
const port = 3000
app.use(bodyParser.json())
app.use(cors())

 client.connect();
const db = client.db(dbName);

app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const Collection = db.collection('Passwords')
   const findResult =  await Collection.find({}).toArray();
  res.json(findResult)
})

app.post('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const Collection = db.collection('Passwords')
   const findResult =  await Collection.insertOne(password);
  res.send({success: true, result:findResult})
})

//deleting a password

app.delete('/', async (req, res) => {
    const password = req.body
    const db = client.db(dbName);
    const Collection = db.collection('Passwords')
   const findResult =  await Collection.deleteOne(password);
  res.send({success: true, result:findResult})
})


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
