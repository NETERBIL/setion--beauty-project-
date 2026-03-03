const express = require('express');
const router  = express.Router();
const jwt     = require('jsonwebtoken');
const bcrypt  = require('bcryptjs');

const memUsers = [];
let useDB = false;
let User;
try { User = require('../models/User'); useDB = true; } catch(e){}

// Pre-seed admin
(async () => {
  const hash = await bcrypt.hash('admin123', 12);
  memUsers.push({ _id:'admin1', name:'Admin', email:'admin@kizilay.com', password: hash, role:'admin', points:0 });
})();

const sign = (id, role) => jwt.sign({id,role}, process.env.JWT_SECRET||'secret', {expiresIn:'7d'});

router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name||!email||!password) return res.status(400).json({success:false,message:'Tüm alanları doldurun'});
    if (!useDB) {
      if (memUsers.find(u=>u.email===email)) return res.status(400).json({success:false,message:'Email zaten kayıtlı'});
      const hash = await bcrypt.hash(password,12);
      const u = {_id:String(memUsers.length+1),name,email,password:hash,phone:phone||'',role:'customer',points:0};
      memUsers.push(u);
      return res.status(201).json({success:true,token:sign(u._id,u.role),user:{_id:u._id,name,email,role:u.role,points:0}});
    }
    if (await User.findOne({email})) return res.status(400).json({success:false,message:'Email zaten kayıtlı'});
    const u = await User.create({name,email,password,phone});
    res.status(201).json({success:true,token:sign(u._id,u.role),user:{_id:u._id,name,email,role:u.role}});
  } catch(e) { res.status(500).json({success:false,message:e.message}); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email||!password) return res.status(400).json({success:false,message:'Email ve şifre gerekli'});
    if (!useDB) {
      const u = memUsers.find(u=>u.email===email);
      if (!u||!(await bcrypt.compare(password,u.password))) return res.status(401).json({success:false,message:'Hatalı bilgiler'});
      return res.json({success:true,token:sign(u._id,u.role),user:{_id:u._id,name:u.name,email,role:u.role}});
    }
    const u = await User.findOne({email});
    if (!u||!(await u.comparePassword(password))) return res.status(401).json({success:false,message:'Hatalı bilgiler'});
    res.json({success:true,token:sign(u._id,u.role),user:{_id:u._id,name:u.name,email,role:u.role}});
  } catch(e) { res.status(500).json({success:false,message:e.message}); }
});

module.exports = router;
