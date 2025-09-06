const mongoose = require('mongoose');
const connectDB = async () => {

  try{
    await mongoose.connect('mongodb+srv://yashwant:123@cluster0.jqpnpkw.mongodb.net/notedb?retryWrites=true&w=majority&appName=Cluster0');
    console.log('Database Connected Successfuly.');
  }catch(err){
    console.error(err.message);
    process.exit(1);
  }
}
module.exports = connectDB