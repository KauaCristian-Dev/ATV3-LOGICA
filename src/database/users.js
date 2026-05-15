const pool = require("./connection");

async function listUsers() {
    const sql = "SELECT * FROM users ORDER BY name ASC";

    const { rows } = await pool.query(sql);
    return rows;
}

async function createUser(name, email) {
    // Tem que rodar o comando no pgAdmin para que o código funcione (não esquece de conferir se a tabela já foi criada)
    //No lugar de $1 e $2, tem que escrever Pedro Souza e pedro@tste.com (vídeo 2, 6:00 - 7:40)
    const sql = `INSERT INTO users (name,email)
                VALUES ($1,$2)
                RETURNING *`;
    const values = [name, email];
    const { rows } = await pool.query(sql, values);
    return rows[0];
}

async function deleteUser(id) {
    // Tem que rodar o comando no pgAdmin para que o código funcione (não esquece de conferir se a tabela já foi criada)
    //No lugar de $1 e $2, tem que escrever Pedro Souza e pedro@tste.com (vídeo 2, 6:00 - 7:40)
    const sql = `DELETE FROM users
                WHERE id_users = $1
                RETURNING *`;
    const values = [id];
    const response = await pool.query(sql, values);
    if (response.rowCount == 1) {
        return response.rows[0];
    } else {
        return { message: "Usuário não encontrado"};
    }
}
    module.exports = {
        listUsers,
        createUser,
        deleteUser
    };

