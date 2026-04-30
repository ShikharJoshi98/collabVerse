const mongoose= require("mongoose");

const roomSchema = new mongoose.Schema({
    name: {
        type: String
    },
    type: {
        type: String
    },
    office: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Office'
    }
}, { timestamps: true });

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;