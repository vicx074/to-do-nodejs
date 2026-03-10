const http = require("http"); //aqui é importando modulo http
const url = require("url"); //isso url 

let todos = []; //lista que vai ser nosso 'banco de dados'


//na hora de criar o server temos o req e o res req requisição(tudo oq o cliente envia) e res resposta (a resposta q o server devolve)
const server = http.createServer((req, res) => {

  console.log(req.method, req.url);

  //metodo pra pegar tudo
  if (req.url === "/todos" && req.method === "GET") {
    res.end(JSON.stringify(todos));
    return;
  }

  //metodo pra adicionar 
  if (req.url === "/todos" && req.method === "POST") {

    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const todo = JSON.parse(body);

      todo.id = Date.now();
      todos.push(todo);

      res.end(JSON.stringify(todo));
    });

    return;
  }

  const parsedUrl = url.parse(req.url, true); //Isso separa: /todos?id=123

  //metodo delete
  if (parsedUrl.pathname === "/todos" && req.method === "DELETE") {

    const id = parsedUrl.query.id;

    todos = todos.filter(t => t.id != id);

    res.end("Deletado");
    return;
  }

  res.end("API funcionando");

});

server.listen(3000, () => {
  console.log("servidor ta funcionando");
}); //esse .listen já vem pronto de um objeto que o proprio node disponibiliza