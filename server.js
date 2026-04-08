
const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());
app.use(express.static('public'));

app.get('/api/data', (req,res)=>{
  const data = JSON.parse(fs.readFileSync('db.json'));
  res.json(data);
});

app.post('/api/data',(req,res)=>{
  const data = JSON.parse(fs.readFileSync('db.json'));
  data.contacts.push(req.body);
  fs.writeFileSync('db.json', JSON.stringify(data,null,2));
  res.json({msg:'saved'});
});

app.listen(3000,()=>console.log("Running on http://localhost:3000"));
