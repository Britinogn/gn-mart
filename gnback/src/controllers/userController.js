const User = require('../models/User');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find(); // if you want to fetch from DB
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error });
  }
};

exports.createUsers = async (req, res) => {
    try {
        const { name, email, password } = req.body;

            if (!name || !email || !password) {
                return res.status(400).json({ message: 'All fields are required' });
            }

        // Check if user with the same email already exists
        const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(409).json({ message: 'User with this email already exists' });
            }

        const newUser = await User.create({ name, email, password });
            res.status(201).json(newUser);

    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
};

