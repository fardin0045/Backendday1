let http = require('http');
let server = http.createServer((req, res) => {
 
  if (req.url == '/cart') {
    let obj = {
      name: 'iPhone',
      price: 1000,
      quantity: 1,
      name: 'samsung Phone',
      price: 300,
      quantity: 5,
    };
    res.end(JSON.stringify(obj));
  }
});
server.listen('8000');