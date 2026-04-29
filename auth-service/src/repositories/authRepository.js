const User = require("../model/user");
const CrudRepository = require("./crudRepository");

class AuthRepository extends CrudRepository{
    constructor() {
        super(User);
    }
    async findUserByEmail(email) {
        const response = await User.findOne({ email: email }).select('+password');
        return response;
    }
}

module.exports = AuthRepository;