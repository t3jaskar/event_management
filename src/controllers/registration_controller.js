const registrationModel = require("../models/registration_model");

const registerEvent = async (req, res) => {
  try {
    const userId = req.user.id;
    const { eventId, ticketCount } = req.body;

    if (!eventId) {
      return res.status(400).json({ message: "Event ID required" });
    }

    await registrationModel.registerForEvent(
      userId,
      eventId,
      ticketCount || 1
    );

    res.json({ message: "Registered successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyRegistrations = async (req, res) => {
  try {
    const userId = req.user.id;

    const data = await registrationModel.getUserRegistrations(userId);

    res.json({ registrations: data });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  registerEvent,
  getMyRegistrations,
};