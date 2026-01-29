import Event from "../models/Event.js";

// CREATE EVENT (User & Admin)
export const createEvent = async (req, res) => {
  const { title, description, date, location } = req.body;

  const event = await Event.create({
    title,
    description,
    date,
    location,
    createdBy: req.user._id,
  });

  res.status(201).json(event);
};

// GET ALL EVENTS
export const getEvents = async (req, res) => {
  const events = await Event.find().populate("createdBy", "name");
  res.json(events);
};

// UPDATE EVENT
export const updateEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  event.title = req.body.title || event.title;
  event.description = req.body.description || event.description;
  event.date = req.body.date || event.date;
  event.location = req.body.location || event.location;

  const updated = await event.save();
  res.json(updated);
};

// DELETE EVENT (Admin)
export const deleteEvent = async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Event deleted" });
};

// SAVE EVENT
export const saveEvent = async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event.savedBy.includes(req.user._id)) {
    event.savedBy.push(req.user._id);
    await event.save();
  }

  res.json({ message: "Event saved" });
};

// DELETE COMPLETED EVENTS (Admin)
export const deleteCompletedEvents = async (req, res) => {
  await Event.deleteMany({ status: "completed" });
  res.json({ message: "Completed events deleted" });
};
