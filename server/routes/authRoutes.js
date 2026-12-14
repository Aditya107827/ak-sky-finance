
const express = require("express");

const {
  login,
  logout,
  getMe,
  changePassword,
} = require("../controllers/authController");

const { protectAdmin } = require("../middleware/authMiddleware");

const {
  generateToken,
  doubleCsrfProtection,
} = require("../middleware/csrfMiddleware");

const router = express.Router();

// Generate CSRF token
router.get("/csrf-token", (req, res) => {
  return res.status(200).json({
    success: true,
    csrfToken: generateToken(req, res),
  });
});

// Authentication routes
router.post("/login", doubleCsrfProtection, login);

router.post(
  "/logout",
  protectAdmin,
  doubleCsrfProtection,
  logout
);

router.get("/me", protectAdmin, getMe);

router.patch(
  "/password",
  protectAdmin,
  doubleCsrfProtection,
  changePassword
);

module.exports = router;
