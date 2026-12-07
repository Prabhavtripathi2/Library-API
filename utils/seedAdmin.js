const users = require("../data/users");
const bcrypt = require("bcryptjs");

const seedAdmin = async () => {
    const existingAdmin = users.find(user => user.email === process.env.ADMIN_EMAIL);
    if (existingAdmin) {
        return;
    }
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

    users.push(
        {
            id: users.length + 1,
            name:process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: hashedPassword,
            role: "admin" 
        }
    );
    console.log("Admin account created successfully");
};

module.exports = seedAdmin;