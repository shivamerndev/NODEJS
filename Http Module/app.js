let http = require('http');

let server = http.createServer(function(req, res){
    if(req.url === '/home'){
        res.end('home')
    }
    else if(req.url === '/about'){
        res.end('about')
    }
    else{        
        res.end('hello bhai')
    }
})

server.listen(3000) 