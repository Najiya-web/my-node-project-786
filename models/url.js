const mongoose = require('mongoose');
const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        required: true,
        unique: true
    },
    //original url
    redirectUrl: {
        type: String,
        required: true
    },
    // totalClicks
    visitHistory: [{ timestamp: { type: Number } }],

},
    {
        timestamps: true

    }
);
const urlModule=mongoose.model('url',urlSchema);
module.exports=urlModule;