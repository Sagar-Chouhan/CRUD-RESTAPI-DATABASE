const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../model/Users")


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const hashpassword = await bcrypt.hash(password, 10);

        const user = await User.create(
            {  
                name,
                email: email.toLowerCase(),
                password: hashpassword
            });

        const token = jwt.sign({
            id: user._id,
            email: user.email
        },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        if (password.length < 6 || password.length > 20) {
            return res.status(400).json({
                message: "Password must be between 6 and 20 characters"
            })
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email Already Registered"
            });
        }

        res.status(201).json({
            message: "User Register Sucessfully",
            token,
            user
        });
        console.log(req.body);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

//---------------------------------------------------------USER LOGIN -------------------------------------------------------- 
const LoginUser = async (req, res) => {
    try {

        const { email, password } = req.body;
        console.log("Body = ", req.body);

        const user = await User.findOne({ email: email.toLowerCase() });
        console.log(" User = ", user);

        if (!user) {
            return res.status(400).json({
                message: "User Not Found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            message: "Login Successfully",
            token
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

//---------------------------------------------------------GET ALL USER -------------------------------------------------------- 
const getAllUsers = async (req, res) => {
    try {
        const user = await User.find();
        res.status(201).json({
            message: "GET User",
            user
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

//---------------------------------------------------------GET USER BY ID -------------------------------------------------------- 
const getUserByID = async (req, res) => {
    try {
        const id = req.params.id;

        const user = await User.findById(id);
        console.log("PARAM ID =", req.params.id);
        console.log("USER =", user);

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        return res.status(200).json({
            message: "Get User",
            user
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

//------------------------------------------------------UPDATE USER --------------------------------------------
const updateUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true
            }
        );
        if (!user) {
            res.staus(404).json({
                message: "User Not Found"
            })
        }
        return res.status(200).json({
            message: "User Updated Successfully",
            user
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        })
    }
}

// -----------------------------------------------------DELETE USER ------------------------------------------------
const deleteUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findByIdAndUpdate(id);

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }
        return res.status(200).json({
            message: "User Delete Sucessfully"
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
module.exports = { registerUser, getAllUsers, getUserByID, LoginUser, updateUser , deleteUser };

