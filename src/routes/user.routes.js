const express = require("express");

const {listUsers, createUser, deleteUser} = require("../database/users");

const router = express.Router();

// curl -X GET http://localhost:3003/users (deu certo) 
router.get("/", async function(_req,res){
    const users  = await listUsers();
    res.status(200).json(users);
});

router.post("/", async function(req,res){
    const {name, email} = req.body;
    const user  = await createUser(name, email);
    res.status(201).json(user);
    //Rode o comando a seguir no terminal (vídeo 2, 13:25  - 21:30): curl -X POST http://localhost:3003/users -H "Content-Type: application/json" -d "{\"name\":\"Tiago\",\"email\":\"tiago@teste.com\"}" (Por algum movo ele respondeu certo, com Gabriel ao invés de Tiago)
});

//O próxim passo é fazer o método de delete, mas como não tenho o PgAdmin instalado, vou fazer o codigo, mas é importante que rode antes no PgAdmin para confirmar se funciona. O código é:
//DELETE FROM users
//WHERE id_user = 2
//RETURNING *;
//Talvez em outro lugar ele tenha usado o id_user, mas no PgAdmin está id_users.
//Vídeo 2, 21:40 - 27:35
router.delete("/:id", async function(req,res){
    const id = req.params.id;
    const user  = await deleteUser(id);
    res.send(user);
    if (user.message){
    res.status(404).json(user);
   }else{
    res.status(200).json(user);
   }
//Rode o comando a seguir no terminal (vídeo 2, 26:27 - 21:30): curl -X DELETE http://localhost:3003/users/3
});
module.exports = router;