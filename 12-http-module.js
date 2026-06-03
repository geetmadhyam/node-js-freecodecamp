const http = require('http');

const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end('Welcome to the homepage')
    }
    if(req.url === '/about'){
        res.end('This is our short history')
    }
    res.end(`
    <h1>Oops!</h1>
<p>Not found</p>
<a href="/">Back Home</a>    
`)
})

server.listen(5000)