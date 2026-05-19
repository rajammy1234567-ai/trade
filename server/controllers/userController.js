const User = require("../models/User");

exports.updateMe = async (req, res, next) => {
  try {
    // 1) Create error if user POSTs password data
    if (req.body.password) {
      return res
        .status(400)
        .json({
          message:
            "This route is not for password updates. Please use /updateMyPassword.",
        });
    }

    // 2) Filtered out unwanted fields names that are not allowed to be updated
    const filteredBody = {};
    const allowedFields = ["name", "mobileNumber", "walletAddress"];
    Object.keys(req.body).forEach((el) => {
      if (allowedFields.includes(el)) filteredBody[el] = req.body[el];
    });

    // 3) Update user document
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      filteredBody,
      {
        new: true,
        runValidators: true,
      },
    );

    res.status(200).json({
      status: "success",
      data: {
        user: updatedUser,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.updatePassword = async (req, res, next) => {
  try {
    // 1) Get user from collection
    const user = await User.findById(req.user.id).select("+password");

    // 2) Check if posted current password is correct
    if (
      !(await user.correctPassword(req.body.currentPassword, user.password))
    ) {
      return res
        .status(401)
        .json({ message: "Your current password is wrong" });
    }

    // 3) If so, update password
    user.password = req.body.newPassword;
    await user.save();

    res.status(200).json({
      status: "success",
      message: "Password updated successfully",
    });
  } catch (err) {
    next(err);
  }
};

const formatMember = (u, level) => ({
  userId: u._id.toString(),
  name: u.name,
  email: u.email,
  mobileNumber: u.mobileNumber,
  level,
  status: u.isActive ? "Active" : "Inactive",
  createdAt: u.createdAt,
  referralCode: u.referralCode,
});

// Direct referrals only (level 1)
exports.getDirectTeam = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const team = await User.find({ referredBy: userId })
      .select("_id name email mobileNumber isActive createdAt referralCode")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({
      status: "success",
      count: team.length,
      data: team.map((u) => formatMember(u, 1)),
    });
  } catch (err) {
    next(err);
  }
};

// Full downline (all levels)
const collectDownline = async (parentId, level = 1) => {
  const direct = await User.find({ referredBy: parentId })
    .select("_id name email mobileNumber isActive createdAt referralCode")
    .sort({ createdAt: -1 })
    .lean();

  let members = direct.map((u) => formatMember(u, level));

  for (const member of direct) {
    const sub = await collectDownline(member._id, level + 1);
    members = members.concat(sub);
  }

  return members;
};

exports.getFullTeam = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const team = await collectDownline(userId);

    res.status(200).json({
      status: "success",
      count: team.length,
      data: team,
    });
  } catch (err) {
    next(err);
  }
};

// Genealogy tree (recursive)
exports.getTeamTree = async (req, res, next) => {
  try {
    const userId = req.user._id;

    const buildTree = async (parentId) => {
      const user = await User.findById(parentId)
        .select("_id name email isActive referralCode")
        .lean();

      if (!user) return null;

      const children = await User.find({ referredBy: parentId })
        .select("_id name email isActive referralCode")
        .lean();

      const childrenWithTree = (
        await Promise.all(children.map((child) => buildTree(child._id)))
      ).filter(Boolean);

      return {
        _id: user._id.toString(),
        name: user.name,
        email: user.email,
        status: user.isActive ? "Active" : "Inactive",
        referralCode: user.referralCode,
        children: childrenWithTree,
      };
    };

    const tree = await buildTree(userId);

    res.status(200).json({
      status: "success",
      data: tree,
    });
  } catch (err) {
    next(err);
  }
};

exports.submitKYC = async (req, res, next) => {
  try {
    const { documentType, documentNumber } = req.body;

    if (!documentType || !documentNumber) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide document type and document number."
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      {
        kycStatus: "pending",
        kycDocumentType: documentType,
        kycDocumentNumber: documentNumber,
        kycSubmittedAt: new Date(),
        kycRejectReason: ""
      },
      { new: true }
    );

    res.status(200).json({
      status: "success",
      message: "KYC documents submitted successfully for verification.",
      data: {
        user: updatedUser
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.reviewKYC = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: "fail",
        message: "You are not authorized to perform this action."
      });
    }

    const { targetUserId, action, rejectReason } = req.body;

    if (!targetUserId || !action || !['verified', 'rejected'].includes(action)) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide targetUserId and a valid action ('verified' or 'rejected')."
      });
    }

    const updateFields = { kycStatus: action };
    if (action === 'rejected') {
      updateFields.kycRejectReason = rejectReason || "Documents provided are invalid or illegible.";
    } else {
      updateFields.kycRejectReason = "";
    }

    const updatedUser = await User.findByIdAndUpdate(
      targetUserId,
      updateFields,
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({
        status: "fail",
        message: "Target user not found."
      });
    }

    res.status(200).json({
      status: "success",
      message: `KYC has been successfully ${action}.`,
      data: {
        user: updatedUser
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getAllUsersAdmin = async (req, res, next) => {
  try {
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: "fail",
        message: "You are not authorized to access this resource."
      });
    }

    const users = await User.find()
      .select("_id name email role kycStatus kycDocumentType kycDocumentNumber kycSubmittedAt kycRejectReason isActive balance totalEarnings teamSize createdAt")
      .sort({ kycSubmittedAt: -1, createdAt: -1 })
      .lean();

    res.status(200).json({
      status: "success",
      count: users.length,
      data: users
    });
  } catch (err) {
    next(err);
  }
};
