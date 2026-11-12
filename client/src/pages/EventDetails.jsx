import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";
import { CalendarDays, MapPin, Ticket, ArrowLeft, Clock } from "lucide-react";

function EventDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/events/${id}`,
        );
        setEvent(response.data.event || response.data);
      } catch (err) {
        setError("Unable to load event details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080914] text-white flex items-center justify-center">
        Loading event details...
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#080914] text-white flex flex-col items-center justify-center gap-5">
        <p className="text-red-400">{error || "Event not found."}</p>
        <button onClick={() => navigate("/")} className="text-violet-400">
          Back to Home
        </button>
      </div>
    );
  }
  const defaultImage =
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900";

  const eventImages = {
    Music: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=900",
    Technology:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900",
    Business:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=900",
    Festival:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900",
  };

  return (
    <div className="min-h-screen bg-[#080914] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Events
        </button>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="rounded-3xl overflow-hidden border border-white/10">
            <img
              src={eventImages[event.category] || defaultImage}
              alt={event.title}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = defaultImage;
              }}
              className="w-full h-[350px] md:h-[500px] object-cover"
            />
          </div>

          <div className="py-4">
            <span className="inline-block bg-violet-600/20 text-violet-300 border border-violet-500/30 px-4 py-2 rounded-full text-sm mb-6">
              {event.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              {event.title}
            </h1>

            <p className="text-gray-400 leading-8 mt-6">{event.description}</p>

            <div className="space-y-5 mt-10">
              <div className="flex items-center gap-4">
                <CalendarDays className="text-violet-400" size={22} />
                <div>
                  <p className="text-gray-500 text-sm">Event Date</p>
                  <p>{new Date(event.date).toLocaleDateString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-violet-400" size={22} />
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p>{event.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Ticket className="text-violet-400" size={22} />
                <div>
                  <p className="text-gray-500 text-sm">Ticket Price</p>
                  <p>Rs. {event.ticketPrice}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Clock className="text-violet-400" size={22} />
                <div>
                  <p className="text-gray-500 text-sm">Available Seats</p>
                  <p>{event.availableSeats}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-[#131525] border border-white/10">
              <p className="text-gray-400 text-sm">Starting from</p>
              <p className="text-3xl font-bold text-violet-400 mt-1">
                Rs. {event.ticketPrice}
              </p>

              <button
                onClick={() => navigate(`/book/${event._id}`)}
                className="w-full mt-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 py-4 rounded-xl font-bold transition"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
