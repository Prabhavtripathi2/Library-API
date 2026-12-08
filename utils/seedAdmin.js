const User = require("../models/user");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    const existingAdmin = await User.findOne({
        email: process.env.ADMIN_EMAIL.toLowerCase().trim()
    });

    if (existingAdmin) {
        console.log("Admin account already exists");
        return;
    }

    const hashedPassword = await bcrypt.hash(
        process.env.ADMIN_PASSWORD,
        10
    );

    await User.create({
        name: process.env.ADMIN_NAME,
        email: process.env.ADMIN_EMAIL,
        password: hashedPassword,
        role: "admin"
    });

    console.log("Admin account created successfully");
};

module.exports = seedAdmin;