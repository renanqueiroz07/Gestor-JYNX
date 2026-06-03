import usersRepository from "../repository/user.repository.js";
import bcrypt from "bcrypt";

const usersController = {

    async get() {
        return usersRepository.get();
    },
    // request : receber imformações , reply: envia informações pro front//

    async post(request, reply) {

        const { first_name, last_name, age, email, password, cpf, id } = request.body;
        let soultRounds = 10;
        let hash = await bcrypt.hash(password , soultRounds);
        return usersRepository.post(first_name ,last_name ,age ,email , hash , cpf );
    },


    async put(request, reply) {
        const { id } = request.params;
        const { first_name, last_name, age, email, password, cpf } = request.body;
        let soultRounds = 10 ;
        let hash = await bcrypt.hash(password , soultRounds);
        return `Minha Senha atualizada é ${hash}`;
        // return usersRepository.put(first_name, last_name, age, email, password, cpf, id);

    },

    async delete(request, reply) {
        const { id } = request.params;
        return usersRepository.delete(id);

    },



}

export default usersController;