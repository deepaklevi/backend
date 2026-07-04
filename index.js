import express from 'express';

import notes from './notes.js';
const PORT = 3000

const app = express()
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next() // ← next() bhool gaye toh request yahan ruk jaayegi forever
})

// 1. Middleware define karo
const fakeAuthMiddleware = (req, res, next) => {
  const token = req.headers['authorization']
  if (token !== 'secret-token-123') {
    return res.status(401).json({ error: 'Unauthorized' })
  }
  next()
}

app.use(express.json())
app.use('/notes', fakeAuthMiddleware, notes)



app.listen(PORT,() =>{
  console.log(`server is running on port ${PORT} `);
  
})