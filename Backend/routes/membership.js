const express = require("express")
const router = express.Router()
const Membership = require("../models/Membership")
const auth = require("../middleware/auth")

// Helper function to calculate end date
function calculateEndDate(startDate, duration) {
  const date = new Date(startDate)

  if (duration === "6 months") {
    date.setMonth(date.getMonth() + 6)
  } else if (duration === "1 year") {
    date.setFullYear(date.getFullYear() + 1)
  } else if (duration === "2 years") {
    date.setFullYear(date.getFullYear() + 2)
  }

  return date
}

// ================================
// ADD MEMBERSHIP
// ================================
router.post("/add", auth, async (req, res) => {
  try {
    const { duration } = req.body

    const startDate = new Date()
    const endDate = calculateEndDate(startDate, duration || "6 months")

    const membership = new Membership({
      user: req.user.id,
      duration: duration || "6 months",
      startDate,
      endDate
    })

    await membership.save()

    res.json(membership)
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
})

// ================================
// UPDATE MEMBERSHIP (Extend 6 Months)
// ================================
router.put("/extend/:id", auth, async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id)

    if (!membership) {
      return res.status(404).json({ msg: "Membership not found" })
    }

    // Extend by 6 months
    membership.endDate.setMonth(membership.endDate.getMonth() + 6)
    await membership.save()

    res.json(membership)
  } catch (err) {
    res.status(500).json({ msg: err.message })
  }
})

module.exports = router
