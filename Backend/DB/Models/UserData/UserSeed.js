import bcrypt from "bcryptjs";

const users = [
  {
    name: "admin",
    email: "admin@admin.com",
    password: bcrypt.hashSync("Sunny@123", 10),
    isAdmin: true,
  },
  {
    name: "user",
    email: "user@user.com",
    password: bcrypt.hashSync("Sanam@123", 10),
    isAdmin: false,
  },
];

export default users;
