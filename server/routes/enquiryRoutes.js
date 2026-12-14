
const express = require("express");
const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");
const { protectAdmin } = require("../middleware/authMiddleware");
const enquiryLimiter = require("../middleware/enquiryLimiter");

const {
  doubleCsrfProtection,
} = require("../middleware/csrfMiddleware");

const router = express.Router();

const allowedStatuses = [
  "New",
  "Contacted",
  "In Progress",
  "Closed",
];

// PUBLIC: Customer submits an enquiry
router.post(
  "/",
  enquiryLimiter,
  doubleCsrfProtection,
  async (req, res) => {
    try {
      const { name, phone, loanType, loanAmount, consent } = req.body;

      if (
        typeof name !== "string" ||
        !name.trim() ||
        name.trim().length > 80 ||
        typeof phone !== "string" ||
        !/^[6-9]\d{9}$/.test(phone.trim()) ||
        typeof loanType !== "string" ||
        typeof consent !== "boolean" ||
        consent !== true
      ) {
        return res.status(400).json({
          success: false,
          message: "Please provide valid details and consent.",
        });
      }

      const allowedLoanTypes = [
        "Personal Loan",
        "Business Loan",
        "Home Loan",
        "Other",
      ];

      if (!allowedLoanTypes.includes(loanType)) {
        return res.status(400).json({
          success: false,
          message: "Invalid loan type.",
        });
      }

      let parsedAmount = null;

      if (loanAmount !== undefined && loanAmount !== null && loanAmount !== "") {
        parsedAmount = Number(loanAmount);

        if (
          !Number.isFinite(parsedAmount) ||
          parsedAmount < 0 ||
          parsedAmount > 1000000000
        ) {
          return res.status(400).json({
            success: false,
            message: "Please provide a valid loan amount.",
          });
        }
      }

      const enquiry = await Enquiry.create({
        name: name.trim(),
        phone: phone.trim(),
        loanType,
        loanAmount: parsedAmount,
        consent,
      });

      return res.status(201).json({
        success: true,
        message: "Your enquiry has been submitted successfully.",
        enquiryId: enquiry._id,
      });
    } catch (error) {
      if (error.name === "ValidationError" || error.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Please check your submitted details.",
        });
      }

      console.error("Enquiry submission failed:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to submit your enquiry right now.",
      });
    }
  });

// ADMIN ONLY: Get all enquiries with pagination and status filter
router.get("/", protectAdmin, async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      50,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );


    const filter = {};

    if (req.query.status) {
      if (!allowedStatuses.includes(req.query.status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry status.",
        });
      }

      filter.status = req.query.status;
    }

    // Search by customer name or phone
    if (req.query.search) {
      const search = req.query.search.trim().slice(0, 80);

      if (search) {
        const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        filter.$or = [
          { name: { $regex: escapedSearch, $options: "i" } },
          { phone: { $regex: escapedSearch } },
        ];
      }
    }


    const total = await Enquiry.countDocuments(filter);

    const enquiries = await Enquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select("-__v");

    return res.status(200).json({
      success: true,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      enquiries,
    });
  } catch (error) {
    console.error("Fetching enquiries failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch enquiries.",
    });
  }
});


// ADMIN ONLY: Get dashboard statistics
router.get("/stats", protectAdmin, async (req, res) => {
  try {
    const [
      totalEnquiries,
      newEnquiries,
      contactedEnquiries,
      inProgressEnquiries,
      closedEnquiries,
    ] = await Promise.all([
      Enquiry.countDocuments(),
      Enquiry.countDocuments({ status: "New" }),
      Enquiry.countDocuments({ status: "Contacted" }),
      Enquiry.countDocuments({ status: "In Progress" }),
      Enquiry.countDocuments({ status: "Closed" }),
    ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalEnquiries,
        newEnquiries,
        contactedEnquiries,
        inProgressEnquiries,
        closedEnquiries,
      },
    });
  } catch (error) {
    console.error("Dashboard statistics failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch dashboard statistics.",
    });
  }
});


// ADMIN ONLY: Get a single enquiry by ID
router.get("/:id", protectAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid enquiry ID.",
      });
    }

    const enquiry = await Enquiry.findById(id).select("-__v");

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found.",
      });
    }

    return res.status(200).json({
      success: true,
      enquiry,
    });
  } catch (error) {
    console.error("Fetching enquiry failed:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch enquiry.",
    });
  }
});



// ADMIN ONLY: Update enquiry status
router.patch(
  "/:id/status",
  protectAdmin,
  doubleCsrfProtection,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry ID.",
        });
      }

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid enquiry status.",
        });
      }

      const enquiry = await Enquiry.findByIdAndUpdate(
        id,
        { $set: { status } },
        { new: true, runValidators: true }
      ).select("-__v");

      if (!enquiry) {
        return res.status(404).json({
          success: false,
          message: "Enquiry not found.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Enquiry status updated successfully.",
        enquiry,
      });
    } catch (error) {
      console.error("Updating enquiry failed:", error.message);

      return res.status(500).json({
        success: false,
        message: "Unable to update enquiry status.",
      });
    }
  });

module.exports = router;
