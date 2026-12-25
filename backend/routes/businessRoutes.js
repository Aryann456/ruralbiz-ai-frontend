const express = require("express");

const router = express.Router();

// Temporary storage for business details
const businesses = [];

router.post("/add", (req, res) => {
    const {
        name,
        location,
        businessType,
        experience,
        skills,
        investment,
        funding,
        land,
        equipment
    } = req.body;

    if (!name || !location || !businessType) {
        return res.status(400).json({
            message: "Please fill in all required fields."
        });
    }

    const newBusiness = {
        id: businesses.length + 1,
        name,
        location,
        businessType,
        experience,
        skills,
        investment,
        funding,
        land,
        equipment
    };

    businesses.push(newBusiness);

    res.status(201).json({
        message: "Business details saved successfully!",
        business: newBusiness
    });
});

// Get all businesses
router.get("/", (req, res) => {
    res.json(businesses);
});

module.exports = router;