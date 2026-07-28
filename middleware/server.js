import express from 'express'
import {productsRouter} from './routes/products.js'
const app = express()
const PORT = 8000




app.use(express.static('public'))

app.use('/api', productsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`)
}).on('error', (err) => {
  console.error('Failed to start server:', err)
}) 



// import express from 'express';expp
// const app=express();

// app.use((req,res,next)=>{
//  console.log("Middleware is created");
//  next();

// });

// app.use((req, res, next) => {

//     console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
//     next()

// });

// app.get('/', (req, res) => {
//     res.send('<!doctype html><html><body>Hello Express!</body></html>')
// })

// app.listen(8000, () => console.log('listening 8000')) 