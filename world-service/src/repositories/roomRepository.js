const Room = require("../models/Room");
const CrudRepository = require("./crudRepository");

class RoomRepository extends CrudRepository{
    constructor() {
        super(Room);
    }
    async createRooms(rooms, officeId) {
        const response = await Room.insertMany(
            rooms.map(r => ({
                ...r,
                office: officeId
            }))
        );
        return response;
    }

    async findRooms(officeId) {
        const response = await Room.find({
            office: officeId
        });
        return response;
    }
}

module.exports = RoomRepository;