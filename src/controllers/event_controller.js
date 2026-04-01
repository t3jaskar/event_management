const eventModel = require("../models/event_models");

// CREATE EVENT
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      time,
      location,
      category,
      price,
      is_private,
    } = req.body;

    if (!title || !description || !date || !time || !location) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const userId = req.user.id;

    await eventModel.createEvent(
      title,
      description,
      date,
      time,
      location,
      category,
      price || 0,
      is_private || false,
      userId
    );

    res.status(201).json({
      message: "Event created successfully",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET EVENTS
const getEvents = async (req, res) => {
  try {
    const events = await eventModel.getAllEvents();

    res.status(200).json({
      events,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE EVENTS
const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, date, location } = req.body;

    const userId = req.user.id;

    const result = await eventModel.updateEvent(
      id,
      title,
      description,
      date,
      location,
      userId
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Event not found or unauthorized" });
    }

    res.json({ message: "Event updated successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//delete events
const deleteEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const result = await eventModel.deleteEvent(id, userId);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Event not found or unauthorized" });
    }

    res.json({ message: "Event deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//search

const searchEvents = async (req, res) => {
  try {
    const filters = {
      location: req.query.location,
      category: req.query.category,
      date: req.query.date,
      keyword: req.query.keyword,
    };

    const events = await eventModel.searchEvents(filters);

    res.status(200).json({
      events,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createEvent,
  getEvents,
  updateEvent,
  deleteEvent,
  searchEvents
};