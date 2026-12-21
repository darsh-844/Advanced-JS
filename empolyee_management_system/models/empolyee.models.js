import mongoose from 'mongoose';

const empolyeeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    }
    ,
    department:{
        type:String,
        required:true
    }
    ,
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        lowercase:true,
        
    }
    ,
    salary:{
        type:Number,
        required:true,
        min:0,
        max:1000000
    }
    ,
    joiningDate:{
        type:Date,
        required:true,
    }
    ,
    age:{
        type:Number,
        required:true,
        min:21,
    }
    ,
    profile_pic:{
        type:String,
        required:true
    }
    ,
    role:{
        type:String,
        required:true,
    } 
},{timestamps:true});

export default mongoose.model('Employee',employeeSchema);