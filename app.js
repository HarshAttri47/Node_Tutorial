//const math = require('./math');
//const fruit = require('./fruit');
//console.log(math.add(5, 9));
//console.log(math.substract(5, 3));
//console.log(fruit.fruits());
// const os = require('os');
// const currentOS ={
//     name: os.type(),
//     release: os.release(),
//     totalMem: os.totalmem(),
//     freeMem: os.freemem() 
// }
// console.log(currentOS)
// const { readFileSync, writeFileSync }= require('fs')
// const first = readFileSync('./content/fisrt.txt','utf8')
// const second = readFileSync('./content/second.txt', 'utf8')
// // console.log(first, second)
// writeFileSync('./content/result-sync.txt', `Here is the result : ${first}, ${second}`)
const http = require('http')
const server = http.createServer((req, res) =>{
  if(req.url==='/'){
    res.end('Welcome to our home page')
  }
  else if(req.url==='/about'){
    res.end('Here is our short history')
  }
  res.end(`
  <h1>Oops!</h1>
  <p>We can't seem to find the page you are looking for</p>
  <a href="/">back home</a>
  `)
   
})
server.listen(5000, () => {console.log('Server listening on port : 5000')})
