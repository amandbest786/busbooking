const connection=require('../connection/connection');
const {user,bus}=require('../model/model');
const { Op } = require('sequelize');


exports.createUser=async(req,res)=>{
    try{
        const {name,email}=req.body;

        const newUser=await user.create({name,email});
        res.status(201).json(newUser);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.getAllUsers=async(req,res)=>{
    try{
        const users=await user.findAll();
        res.status(200).json(users);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.createBus=async(req,res)=>{
    try{
        const {name,totalSeats,availableSeats}=req.body;

        const newBus=await bus.create({name,totalSeats,availableSeats});
        res.status(201).json(newBus);
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
};

exports.getAllBusesbySeat = async (req, res) => {
  try {
    const seat = req.params.seat;

    const buses = await bus.findAll({
      where: {
        availableSeats: {
          [Op.gte]: seat
        }
      }
    });

    res.status(200).json(buses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};