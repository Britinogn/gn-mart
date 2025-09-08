const mongoose = require ('mongoose');

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB coonection was successful');
        
    } catch (error) {
        console.log('MongoDB failed to connect');
        process.exit();
    }
}

module.exports = connectDB;