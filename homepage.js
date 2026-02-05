// const express=require("express");
// const app = express();
// console.log(app);
// const PORT=3000;

// app.get("/",(req,res)=>{
//     res.send(`hello`);
// });
// app.get("/home",(req,res)=>{
//     res.send(`This is home page`);
// });
// app.get("/about",(req,res)=>{
//     res.send(`This is about page`);
// });
// app.get("/update",(req,res)=>{
//     res.send(`update page`);
// });
// app.get("/delete",(req,res)=>{
//     res.send(`delete page`);
// });
// app.get("/user",(req,res)=>{
//     const { name , age} = req.query;
//     res.send(`Name; ${name}, Age: ${age}`);
// });
// app.listen(PORT,()=>{
//     console.log(`server running on port 3000`);
// });

const express = require("express");
const app = express();
const PORT = 3000;
const data = [
  { name: "Anshika", age: 21 },
  { name: "Riya", age: 22 },
  { name: "Tanu", age: 23 },
  { name: "Manya", age: 24 }
];


app.get("/", (req, res) => {
  res.send("Welcome to the main page!");
});


app.get("/add", (req, res) => {
  const { name, age } = req.query;
  res.send(`Added user - Name: ${name}, Age: ${age}`);
});


app.get("/update", (req, res) => {
  const { name, age } = req.query;
  res.send(`Updated user - Name: ${name}, Age: ${age}`);
});


app.get("/delete", (req, res) => {
  const { name } = req.query;
  res.send(`Deleted user - Name: ${name}`);
});


data.forEach(user => {
  console.log(`http://localhost:${PORT} ${user.name} ${user.age}`);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
app.get('/:id',(req,res)=>{
  const{id}=req.params;
  res.send('http://localhost:3000/card/${id}')
}
);