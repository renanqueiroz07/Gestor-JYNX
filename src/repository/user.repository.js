
import { neon } from "@neondatabase/serverless"
import bcrypt from "bcrypt";
import "dotenv/config";
const sql = neon(process.env.DATABASE_URL)

// função par chamar o metodo get // 
const usersRepository = {

    async get() {

        return sql` select * from users`

    },


    async post(first_name, last_name, age, email, password, cpf) {

        return sql` insert into users (first_name , last_name , age , email , password , cpf )
        values(${first_name}, ${last_name} ,${age}, ${email} , ${password} , ${cpf}) `
    },

    async put(first_name, last_name, age, email, password, cpf , id) {

        return sql` 
       UPDATE users SET 
       first_name = ${first_name},
       last_name = ${last_name} ,
       age = ${age},
       email = ${email} ,
       password = ${password} ,
       cpf = ${cpf} 
       WHERE id=${id}  `

    
    },

    async delete(id) {

        return sql`
        DELETE FROM users 
        WHERE id = ${id}`

    },
}

export default usersRepository;