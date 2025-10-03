const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    fileName: String,
    storedName: String,
    size: Number,
    etag: String,
    uploadedAt: {type: Date, default: Date.now},
    user: String
})


module.exports = mongoose.model("File", fileSchema)