import mongoose, { mongo } from "mongoose";
const connectToDb =async()=>{
    mongoose.connection.on('connected',()=>console.log("Databse Connected"))
await mongoose.connect(`${process.env.MONGO_URL}/auth`)
}
export default connectToDb;