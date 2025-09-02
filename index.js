import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.status(202).json({
    msg: "Hola Mundo"
  } )
  console.log("dentro de get")
})

app.listen(3000)