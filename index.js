var express = require("express");
var app = express();

var mysql = require("mysql2");
var conn = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Root",
    database:"a2z_58"
});
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.get("/",(req,res)=>{
    res.render("form.ejs");
// res.send(req.body);
});

app.post('/save',(req,res)=>{
    // res.send(req.body)
    console.log(req.body);
    var cname = req.body.cname;
    var cdist = req.body.cdist;
    var cpin = req.body.cpin;

var sql = `INSERT INTO city(cname,cdist,cpin) values('${cname}','${cdist}','${cpin}') `

conn.query(sql,(err,result)=>{
    // res.send(result);
    res.redirect('/');
})

});

app.get('/table',(req,res)=>{
    // res.render('table.ejs')
    var sql = `SELECT * FROM city`;
    conn.query(sql,(err,result)=>{
        // res.send(result);
        res.render('table.ejs',{data:result})
    });
});

app.get('/delete/:id',(req,res)=>{
    // res.send('delete');
    var id = req.params.id;
    var sql = `delete from city where id='${id}'`;
    conn.query(sql,(err,result)=>{
        res.redirect('/table')
    })
});


app.get('/edit/:id',(req,res)=>{
    var id= req.params.id;
    var sql = `SELECT * FROM city WHERE id ='${id}'`;
    conn.query(sql,(err,result)=>{
        res.render('update.ejs',{data:result[0]});
    })
})

app.post('/update_save/:id',(req,res)=>{
var id = req.params.id;
var cname = req.body.cname;
var cdist = req.body.cdist;
var cpin = req.body.cpin;


var sql = `UPDATE city SET
        cname ='${cname}',
        cdist= '${cdist}',
        cpin = '${cpin}'
        WHERE id ='${id}'`;

        conn.query(sql,(err,result)=>{
            
                res.redirect('/table');
            
            });
        });







app.listen(1000);