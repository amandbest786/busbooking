const {Sequelize,DataTypes} = require('sequelize');
const sequelize=require('../connection/connection');

const user=sequelize.define('user',{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    }
});

const bus=sequelize.define('bus',{
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    totalSeats:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    availableSeats:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
});

module.exports={user,bus};
