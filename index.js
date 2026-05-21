let express = require("express");

let app = express();

app.use(express.json());

app.get("/",(req, res) =>{
    res.send({name:"John", age:30, city:"New York"});
})

let myToken = "12345";
let myPass = "12345";

//Middleware to check token
let checkToken = (req, res, next) =>{
    if(req.query.token ==""|| req.query.token == undefined){
        return res.send({
            status:0,
            msg:"Token is required"
        })
    };
    if(req.query.token != myToken){
        return res.send({
            status:0,
            msg:"Invalid token"
        })
    }
    next();
}
app.use(checkToken);

app.use((req, res, next) =>{
    if(req.query.token ==="" || req.query.myPass == undefined){
        return res.send({
            status:0,
            msg:"Password is required"
        })
    }
    if(req.query.myPass != myPass){
        return res.send({
            status:0,
            msg:"Invalid password"
        })
    }
    next();
})

app.get("/news",(req,res) =>{
    res.send({title:"Breaking News", content:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."});
})

app.post("/login",(req, res)=>{
    console.log(req.body);
    res.send({status:1, msg:"login API called",bodyData:req.body,
    queryData:req.query ,

    });
})

app.listen("8000");