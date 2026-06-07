const User = require("../models/User");

exports.createUser = async (req, res) => {
    try {
        console.log(req.body);

        const { name, email, title, department, role } = req.body;

        if (!name || !email || !title || !department || !role) {
            return res.status(400).json({
                status: 400,
                message: "Please provide all required fields",
            });
        }

        const user = await User.create({
            name,
            email,
            title,
            department,
            role,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${name}`,
        });

        return res.status(201).json({
            status: 201,
            message: "User created Successfully",
            data: user,
        });

    } catch (error) {
        console.error("Error creating user:", error);

        return res.status(500).json({
            status: 500,
            message: "Internal Server Error",
        });
    }
};