const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  const cookieOptions = {
    expires: new Date(
      Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
    ),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  res.cookie("jwt", token, cookieOptions);

  // Remove password from output
  user.password = undefined;

  res.status(statusCode).json({
    status: "success",
    token,
    data: {
      user,
    },
  });
};

const incrementUplineTeamSize = async (referrerId) => {
  let currentId = referrerId;
  while (currentId) {
    await User.findByIdAndUpdate(currentId, { $inc: { teamSize: 1 } });
    const parent = await User.findById(currentId).select("referredBy");
    currentId = parent?.referredBy || null;
  }
};

const resolveReferrer = async (rawCode) => {
  const code = rawCode?.trim();
  if (!code) return null;

  let referrer = await User.findOne({
    referralCode: code.toUpperCase(),
  });

  if (!referrer && /^[0-9a-fA-F]{24}$/.test(code)) {
    referrer = await User.findById(code);
  }

  return referrer;
};

exports.signup = async (req, res, next) => {
  try {
    const { name, email, password, referralCode } = req.body;

    let referredBy = null;
    if (referralCode) {
      const referrer = await resolveReferrer(referralCode);
      if (referrer) {
        referredBy = referrer._id;
      }
    }

    const newUser = await User.create({
      name,
      email,
      password,
      referredBy,
    });

    if (referredBy) {
      await incrementUplineTeamSize(referredBy);
    }

    createSendToken(newUser, 201, res);
  } catch (err) {
    console.error("Signup Error:", err);
    next(err); // Use global error handler
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1) Check if email and password exist
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Please provide email and password!" });
    }

    // 2) Check if user exists && password is correct
    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({ message: "Incorrect email or password" });
    }

    // 3) If everything ok, send token to client
    createSendToken(user, 200, res);
  } catch (err) {
    console.error("Login Error:", err);
    next(err);
  }
};

exports.logout = (req, res) => {
  res.cookie("jwt", "loggedout", {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true,
  });
  res.status(200).json({ status: "success" });
};

exports.getMe = async (req, res) => {
  const directReferrals = await User.countDocuments({ referredBy: req.user._id });

  res.status(200).json({
    status: "success",
    data: {
      user: {
        ...req.user.toObject(),
        directReferrals,
      },
    },
  });
};
