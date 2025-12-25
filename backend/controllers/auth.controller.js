const User = require("../models/user.model");

// Register a new user
exports.register = async (req, res) => {
  try {
    // In a real application, you should hash the password using bcrypt here
    // const hashedPassword = bcrypt.hashSync(req.body.password, 8);

    const user = new User({
      username: req.body.username,
      email: req.body.email,
      password: req.body.password, // Store hashed password in production
    });

    await user.save();
    res.send({ message: "User was registered successfully!" });
  } catch (err) {
    res
      .status(500)
      .send({
        message: err.message || "Some error occurred while creating the User.",
      });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(404).send({ message: "User Not found." });
    }

    // In a real application, compare hashed password:
    // const passwordIsValid = bcrypt.compareSync(password, user.password);
    const passwordIsValid = user.password === password;

    if (!passwordIsValid) {
      return res.status(401).send({
        message: "Invalid Password!",
      });
    }

    // You can generate a JWT token here if needed
    res.status(200).send({
      id: user._id,
      username: user.username,
      email: user.email,
    });
  } catch (err) {
    res.status(500).send({ message: err.message });
  }
};
