//Require express
const express = require ("express");

//app object
const app = express();

//main page
app.get("/", function(req,res) {
	res.send ("Welcome to my first Node.js web site.");
});

//contact page
app.get("/contact", function(req,res) {
	res.send ("My name is Amadou Bella Diallo, and I am Franklin University Student");
});

//Bio page
app.get("/bio", function(req,res) {
	res.send ("My Bio! I like reading and having fun with my familly.");
});

app.listen(8002)