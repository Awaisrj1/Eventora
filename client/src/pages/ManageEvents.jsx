import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  MapPin,
  Ticket,
  X,
  Image,
  Loader2,
} from "lucide-react";

const API_URL = "http://localhost:5000/api/events";

const initialForm = {
  title: "",
  description: "",
  date: "",
  location: "",
  category: "",
  totalSeats: "",
  ticketPrice: "",
  imageUrl: "",
};

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEvents(response.data);
      setError("");
    } catch (err) {
      setError("Unable to load events. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(true);
    setError("");
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title,
      description: event.description,
      date: new Date(event.date).toISOString().split("T")[0],
      location: event.location,
      category: event.category,
      totalSeats: event.totalSeats,
      ticketPrice: event.ticketPrice,
      imageUrl: event.imageUrl,
    });

    setEditingId(event._id);
    setShowForm(true);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const payload = {
        ...form,
        date: new Date(form.date).toISOString(),
        totalSeats: Number(form.totalSeats),
        ticketPrice: Number(form.ticketPrice),
      };

      const config = {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, payload, config);
        alert("Event updated successfully!");
      } else {
        await axios.post(API_URL, payload, config);
        alert("Event added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?",
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Event deleted successfully!");
      fetchEvents();
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete event.");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(initialForm);
    setError("");
  };

  return (
    <div className="space-y-8 text-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold">Manage Events</h2>
          <p className="text-gray-400 mt-2 text-sm">
            Create, update and manage your events.
          </p>
        </div>

        <button
          onClick={openAddForm}
          className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 transition font-semibold"
        >
          <Plus size={19} />
          Add New Event
        </button>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-[#111225] border border-violet-500/20 rounded-2xl p-5 sm:p-7">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">
              {editingId ? "Edit Event" : "Create New Event"}
            </h3>

            <button
              onClick={closeForm}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Event Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                  placeholder="Enter event title"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                  placeholder="Music, Technology, Business..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Event Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                  placeholder="Lahore, Pakistan"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Total Seats
                </label>
                <input
                  type="number"
                  name="totalSeats"
                  value={form.totalSeats}
                  onChange={handleChange}
                  required
                  min="1"
                  disabled={!!editingId}
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500 disabled:opacity-50"
                  placeholder="Enter total seats"
                />
                {editingId && (
                  <p className="text-xs text-gray-500 mt-1">
                    Seat count editing will be enabled after updating the
                    backend seat logic.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm text-gray-300 mb-2">
                  Ticket Price (Rs.)
                </label>
                <input
                  type="number"
                  name="ticketPrice"
                  value={form.ticketPrice}
                  onChange={handleChange}
                  required
                  min="0"
                  className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500"
                  placeholder="Enter ticket price"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Event Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full bg-[#080914] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500 resize-none"
                placeholder="Describe your event..."
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Event Image URL
              </label>
              <div className="relative">
                <Image
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#080914] border border-white/10 rounded-xl pl-11 pr-4 py-3 outline-none focus:border-violet-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:opacity-90 disabled:opacity-50 rounded-xl py-3 font-semibold"
              >
                {saving ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Plus size={18} />
                )}
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Event"
                    : "Create Event"}
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events List */}
      <div>
        <h3 className="text-xl font-bold mb-5">All Events ({events.length})</h3>

        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-violet-400" size={32} />
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 bg-[#111225] rounded-2xl border border-white/5">
            <CalendarDays size={40} className="mx-auto text-gray-500 mb-3" />
            <p className="text-gray-300 font-semibold">No events found</p>
            <p className="text-gray-500 text-sm mt-1">
              Add your first event to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-[#111225] border border-white/10 rounded-2xl overflow-hidden hover:border-violet-500/40 transition"
              >
                <div className="h-44 bg-[#080914]">
                  <img
                    src={
                      event.category === "Music"
                        ? "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900"
                        : event.category === "Technology"
                          ? "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900"
                          : event.category === "Business"
                            ? "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900"
                            : "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"
                    }
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h4 className="font-bold text-lg">{event.title}</h4>
                    <span className="text-xs px-3 py-1 rounded-full bg-violet-500/15 text-violet-300 whitespace-nowrap">
                      {event.category}
                    </span>
                  </div>

                  <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm text-gray-400">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={16} className="text-violet-400" />
                      {new Date(event.date).toLocaleDateString()}
                    </p>

                    <p className="flex items-center gap-2">
                      <MapPin size={16} className="text-violet-400" />
                      {event.location}
                    </p>

                    <p className="flex items-center gap-2">
                      <Ticket size={16} className="text-violet-400" />
                      {event.availableSeats} / {event.totalSeats} seats
                      available
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 mt-5 pt-4">
                    <p className="font-bold text-violet-300">
                      Rs. {event.ticketPrice}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(event)}
                        className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20"
                        title="Edit Event"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(event._id)}
                        className="p-2.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        title="Delete Event"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ManageEvents;
