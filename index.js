const express = require('express');
const bookRoutes = require("./routes/book")
const swaggerjsdoc = require("swagger-jsdoc")
const swaggerui = require("swagger-ui-express")
const app = express()
const port = 8000

//middleware
app.use(express.json());

app.use('/',bookRoutes)

const options = {
    definition : {
        openapi : "3.0.0",
        info : {
            title : "Hemanth Books API",
            version: "0.1",
            description: 
            "This is a sample API made with express and done documentation using swagger for learning purpose",
            contact : {
                name : "Hemanth S Nair",
                email : "hsnair535@gmail.com",
                url : "https://www.linkedin.com/in/hemanth-s-nair-8a8101240?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app "
            }
        },
        servers : [
            {
                url : "http://localhost:8000/",
            }
        ]
    },
    apis : ["./routes/*.js"]
};

const spacs =  swaggerjsdoc(options)
app.use("/app-docs",
    swaggerui.serve,
    swaggerui.setup(spacs))
app.get('/', (req, res) => {
  res.send('Hello World nodemon!')
})

app.get('/learn', (req, res) => {
  res.send('Hello learn with arif')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
