/*const express =require('express');
const app =express();
app.use(express.json());
app.get('/',(req,res)=>{
    res.send("Welcome to Day2 Backend Training Class");
});
app.post("/students",(req,res)=>{
    const student =req.body;
    res.json({
        message :"Student data Created",
        data :student
    });
    res.send(data);
});

app.listen(3000,()=>{
    console.groupCollapsed("Server is Running on the port 3000");
})
const express =require('express');
const app =express();
const studentRoutes =require('./routes/studentRoutes');
const logger = require("./middleware/logger")
 
app.use(express.json());
app.use(logger);
 app.use("/students",studentRoutes);                                   
 app.listen(3000, () =>{
    console.log("Server is running on the port 3000");
 });
 */

