
import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";
import {
  Plus,
  Pencil,
  Trash2,
  CalendarDays,
  MapPin,
  Ticket,
  X,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  LayoutGrid,
  ArrowUpRight,
  Clock,
} from "lucide-react";

const EVENTS_API = `${API_URL}/api/events`;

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
      const response = await axios.get(EVENTS_API);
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
        await axios.put(`${EVENTS_API}/${editingId}`, payload, config);
        alert("Event updated successfully!");
      } else {
        await axios.post(EVENTS_API, payload, config);
        alert("Event added successfully!");
      }

      setForm(initialForm);
      setEditingId(null);
      setShowForm(false);
      fetchEvents();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${EVENTS_API}/${id}`, {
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

  const inputClass =
    "w-full bg-[#14213D]/5 border border-[#14213D]/10 rounded-xl px-4 py-3.5 text-[#14213D] placeholder:text-[#14213D]/35 outline-none transition-all focus:border-[#FF6B5B] focus:ring-4 focus:ring-[#FF6B5B]/10";

  const labelClass =
    "block text-sm font-semibold text-[#14213D] mb-2";

  return (
    <div className="space-y-7 text-[#14213D]">

      {/* Header */}
      <div className="relative overflow-hidden rounded-3xl bg-[#14213D] p-6 sm:p-8 text-[#F4EDE0] shadow-xl">
        <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-[#FF6B5B]/15 blur-3xl" />
        <div className="absolute -bottom-20 right-1/3 w-56 h-56 rounded-full bg-[#F4EDE0]/10 blur-3xl" />

        <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4EDE0]/15 bg-white/10 px-3 py-1.5 text-xs text-[#F4EDE0]/80 mb-4">
              <Sparkles size={14} className="text-[#FF6B5B]" />
              Event Management Studio
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Manage Events
            </h2>

            <p className="text-[#F4EDE0]/65 text-sm mt-2 max-w-md">
              Create experiences, manage your events and keep everything organized.
            </p>
          </div>

          <button
            onClick={openAddForm}
            className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#FF6B5B] text-white font-bold shadow-lg shadow-[#FF6B5B]/20 hover:bg-[#ff5948] hover:-translate-y-0.5 transition-all duration-300"
          >
            <Plus size={19} />
            Add New Event
            <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        <div className="relative mt-7 pt-5 border-t border-white/10 flex items-center gap-3 text-sm text-[#F4EDE0]/65">
          <LayoutGrid size={17} className="text-[#FF6B5B]" />
          <span>
            Total Events:
            <strong className="text-white ml-2">{events.length}</strong>
          </span>
          <span className="w-1 h-1 rounded-full bg-[#FF6B5B]" />
          <span>Eventora Admin</span>
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <div className="bg-white border border-[#14213D]/10 rounded-3xl shadow-xl shadow-[#14213D]/5 overflow-hidden">
          <div className="bg-[#14213D] px-5 sm:px-7 py-5 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#FF6B5B] text-xs font-bold uppercase tracking-widest mb-1">
                <Sparkles size={14} />
                Event Studio
              </div>

              <h3 className="text-xl font-bold text-[#F4EDE0]">
                {editingId ? "Edit Event" : "Create New Event"}
              </h3>
            </div>

            <button
              onClick={closeForm}
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-[#FF6B5B] transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}>Event Title</label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Enter event title"
                />
              </div>

              <div>
                <label className={labelClass}>Category</label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Music, Technology, Business..."
                />
              </div>

              <div>
                <label className={labelClass}>Event Date</label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Location</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  required
                  className={inputClass}
                  placeholder="Lahore, Pakistan"
                />
              </div>

              <div>
                <label className={labelClass}>Total Seats</label>
                <input
                  type="number"
                  name="totalSeats"
                  value={form.totalSeats}
                  onChange={handleChange}
                  required
                  min="1"
                  disabled={!!editingId}
                  className={`${inputClass} disabled:opacity-50 disabled:cursor-not-allowed`}
                  placeholder="Enter total seats"
                />

                {editingId && (
                  <p className="text-xs text-[#14213D]/50 mt-2">
                    Seat count editing will be enabled after updating the backend seat logic.
                  </p>
                )}
              </div>

              <div>
                <label className={labelClass}>Ticket Price (Rs.)</label>
                <input
                  type="number"
                  name="ticketPrice"
                  value={form.ticketPrice}
                  onChange={handleChange}
                  required
                  min="0"
                  className={inputClass}
                  placeholder="Enter ticket price"
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Event Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                rows="4"
                className={`${inputClass} resize-none`}
                placeholder="Describe your event..."
              />
            </div>

            <div>
              <label className={labelClass}>Event Image URL</label>
              <div className="relative">
                <ImageIcon
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#14213D]/40"
                />
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleChange}
                  required
                  className={`${inputClass} pl-11`}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff5948] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold shadow-lg shadow-[#FF6B5B]/15 transition-all"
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
                className="px-7 py-3.5 rounded-xl border border-[#14213D]/15 text-[#14213D] font-semibold hover:bg-[#14213D]/5 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Events List */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-xl font-bold">All Events</h3>
            <p className="text-sm text-[#14213D]/50 mt-1">
              Your complete event collection
            </p>
          </div>

          <span className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full bg-[#14213D]/5 text-[#14213D] text-sm font-semibold">
            <CalendarDays size={15} />
            {events.length} Events
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-[#14213D]/10">
            <Loader2 className="animate-spin text-[#FF6B5B]" size={34} />
            <p className="text-sm text-[#14213D]/50 mt-3">
              Loading events...
            </p>
          </div>
        ) : error && events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-red-200">
            <p className="text-red-500 font-semibold">{error}</p>
            <button
              onClick={fetchEvents}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#14213D] text-white text-sm font-semibold hover:bg-[#20365d] transition"
            >
              Try Again
            </button>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#14213D]/10">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#14213D]/5 flex items-center justify-center mb-4">
              <CalendarDays size={30} className="text-[#14213D]/40" />
            </div>
            <p className="text-[#14213D] font-bold text-lg">
              No events found
            </p>
            <p className="text-[#14213D]/50 text-sm mt-2">
              Add your first event to get started.
            </p>

            <button
              onClick={openAddForm}
              className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B5B] text-white font-semibold hover:bg-[#ff5948] transition"
            >
              <Plus size={18} />
              Create First Event
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {events.map((event) => (
              <div
                key={event._id}
                className="group bg-white border border-[#14213D]/10 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#14213D]/10 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-48 bg-[#14213D] overflow-hidden">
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/85 via-transparent to-[#14213D]/10" />

                  <span className="absolute top-4 left-4 text-xs font-bold px-3 py-1.5 rounded-full bg-[#F4EDE0] text-[#14213D] shadow-lg">
                    {event.category}
                  </span>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white/70 text-xs font-medium uppercase tracking-wider mb-1">
                      Featured Event
                    </p>
                    <h4 className="text-white font-bold text-xl line-clamp-1">
                      {event.title}
                    </h4>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-[#14213D]/60 text-sm line-clamp-2 min-h-10 mb-5">
                    {event.description}
                  </p>

                  <div className="space-y-3 text-sm">
                    <p className="flex items-center gap-3 text-[#14213D]/70">
                      <span className="w-9 h-9 rounded-xl bg-[#14213D]/5 flex items-center justify-center shrink-0">
                        <CalendarDays size={16} className="text-[#FF6B5B]" />
                      </span>
                      {new Date(event.date).toLocaleDateString()}
                    </p>

                    <p className="flex items-center gap-3 text-[#14213D]/70">
                      <span className="w-9 h-9 rounded-xl bg-[#14213D]/5 flex items-center justify-center shrink-0">
                        <MapPin size={16} className="text-[#FF6B5B]" />
                      </span>
                      <span className="line-clamp-1">{event.location}</span>
                    </p>

                    <p className="flex items-center gap-3 text-[#14213D]/70">
                      <span className="w-9 h-9 rounded-xl bg-[#14213D]/5 flex items-center justify-center shrink-0">
                        <Ticket size={16} className="text-[#FF6B5B]" />
                      </span>
                      {event.availableSeats} / {event.totalSeats} seats available
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#14213D]/10 mt-5 pt-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#14213D]/45 font-bold">
                        Ticket Price
                      </p>
                      <p className="text-xl font-extrabold text-[#14213D] mt-0.5">
                        Rs. {event.ticketPrice}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(event)}
                        className="p-3 rounded-xl bg-[#14213D]/5 text-[#14213D] hover:bg-[#14213D] hover:text-white transition-all"
                        title="Edit Event"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => handleDelete(event._id)}
                        className="p-3 rounded-xl bg-[#FF6B5B]/10 text-[#FF6B5B] hover:bg-[#FF6B5B] hover:text-white transition-all"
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
