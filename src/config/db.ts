import mongoose from 'mongoose';

const connectDB = async ()=> {
    try{
        await mongoose.connect("mongodb://ahmedwaly074_db_user:SDoZWOHosUJedtV8@ac-xvbtp75-shard-00-00.pavh7vv.mongodb.net:27017,ac-xvbtp75-shard-00-01.pavh7vv.mongodb.net:27017,ac-xvbtp75-shard-00-02.pavh7vv.mongodb.net:27017/Store?ssl=true&replicaSet=atlas-14effa-shard-0&authSource=admin&appName=Cluster-nodeJs")
        console.log('MongoDB connected successfully');
    }catch(error){
        console.error('Error connecting to MongoDB:', error);
        process.exit(1) // Exit the process with a failure code
    }
}

export default connectDB;