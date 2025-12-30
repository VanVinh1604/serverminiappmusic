const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existed = await User.findOne({ email });
    if (existed) {
      return res.status(400).json({ success: false, message: "Email đã tồn tại" });
    }

    const hashed = bcrypt.hashSync(password, 10);

    await User.create({
      name,
      email,
      password: hashed,
    });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // LOG để debug
    console.log("LOGIN:", email, password);

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Thiếu email hoặc mật khẩu",
      });
    }

    const user = await User.findOne({ email }).lean();
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Email không tồn tại",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Mật khẩu sai",
      });
    }

    return res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
      },
    });

  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return res.status(500).json({
      success: false,
      message: "Lỗi server",
    });
  }
};

