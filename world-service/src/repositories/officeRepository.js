const Office = require("../models/Office");
const CrudRepository = require("./crudRepository");

class OfficeRepository extends CrudRepository{
    constructor() {
        super(Office);
    }
    async findByPasskey(passKey) {
        const response = await Office.findOne({ passKey });
        return response;
    }
}

module.exports = OfficeRepository;