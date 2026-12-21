import mongoose from 'mongoose';

const connectDB = async () =>{
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/ems')
        console.log('Database successfully connected')
    }catch(err){
        console.log('Database not connected');
    }
}

export default connectDB;