const mongoose = require("mongoose")

const officeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    passKey: {
        type: String,
        unique: true,
        required: true
    },
    teamSize: {
        type: String,
        enum: ["1-2", "4-5", "10-15"]
    },
    layoutTemplate: {
        type: String,
        required: true
    },
    members: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }]
},
    {
        timestamps: true
    });

const Office = mongoose.model('Office', officeSchema);

module.exports = Office;