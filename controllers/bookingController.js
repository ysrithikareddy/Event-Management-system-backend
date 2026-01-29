import Booking from "../models/Booking.js";
import Event from "../models/Event.js";

// BOOK EVENT (User)
export const bookEvent = async (req, res) => {
  const event = await Event.findById(req.params.eventId);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const alreadyBooked = await Booking.findOne({
    user: req.user._id,
    event: event._id,
  });

  if (alreadyBooked) {
    return res.status(400).json({ message: "Event already booked" });
  }

  const booking = await Booking.create({
    user: req.user._id,
    event: event._id,
  });

  res.status(201).json(booking);
};

// GET MY BOOKINGS (User)
export const getMyBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id })
    .populate("event", "title date location");

  res.json(bookings);
};

// GET ALL BOOKINGS (Admin)
export const getAllBookings = async (req, res) => {
  const bookings = await Booking.find()
    .populate("user", "name email")
    .populate("event", "title");

  res.json(bookings);
};
