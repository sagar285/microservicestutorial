const UserProfile = require('../models/userProfile.model');

const createProfile = async (req, res) => {
  try {
    const existingProfile = await UserProfile.findOne({
      userId: req.headers['x-user-id'],
    });

    if (existingProfile) {
      return res.status(400).json({
        success: false,
        message: 'Profile already exists',
      });
    }

    const profile = await UserProfile.create({
      userId: req.headers['x-user-id'],
      name: req.body.name,
      phone: req.body.phone,
      address: req.body.address,
      avatar: req.body.avatar,
    });

    res.status(201).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getProfile = async (req, res) => {
  try {
    console.log(req.headers['x-user-id'],"hhhhhhhh");
    const profile = await UserProfile.findOne({
      userId: req.headers['x-user-id'],
    });

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createProfile,
  getProfile,
};