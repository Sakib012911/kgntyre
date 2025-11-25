const express = require('express');
const path=require("path")
const app = express();
const mongoose=require("mongoose");
const port =3000 ;


// mongoose.connect('mongodb://localhost:27017/contactinfo');

// const userSchema=mongoose.Schema({
//   name:String,
//   phoneno:Number
// })

// const usermodel=mongoose.model("info",userSchema);

// Middleware to parse JSON bodies
app.use(express.static(path.join(__dirname,"public"))); // Serve static files from 'public' directory
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine",'ejs')

app.get('/',(req,res)=>{
  res.render("home")
})

// app.post('/add-clients', (req, res) => {
//   const { name, mobile } = req.body;
//   usermodel.create({
//     name:name,
//     phoneno:mobile
//   })
//   res.render("index")
// });


// Start the server
app.listen(port, () => {
  console.log(`Server is listening at http://localhost:${port}`);
});
