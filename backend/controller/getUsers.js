const User = require("../models/User");

exports.getUsers = async(req, res) => {
    try{
        const UserData = await User.find({});
        res.status(200).json({
            success: true,
            data: UserData
        });

    } catch(error){
        res.status(500).json({
            success: false,
            error: error.message
        })
    }
};