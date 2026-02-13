const User = require('../models/User');

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'خطا در دریافت پروفایل' });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, phone, address } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: 'کاربر یافت نشد' });

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (address) user.address = address;

    await user.save();

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
      role: user.role,
    });
  } catch (error) {
    res.status(400).json({ message: error.message || 'خطا در بروزرسانی پروفایل' });
  }
};

module.exports = { getProfile, updateProfile };