
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft,
  Clock,
  Sparkles,
  ArrowRight,
} from "lucide-react";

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
          `http://localhost:5000/api/events/${id}`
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

  if (loading) {
    return (
      <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 border-4 border-[#F4EDE0]/20 border-t-[#FF6B5B] rounded-full animate-spin" />
        <p className="text-[#F4EDE0]/60">Loading event details...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#14213D] text-[#F4EDE0] flex flex-col items-center justify-center gap-5 px-4">
        <p className="text-red-300">{error || "Event not found."}</p>
        <button
          onClick={() => navigate("/")}
          className="bg-[#FF6B5B] text-[#14213D] px-6 py-3 rounded-xl font-bold"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#14213D] text-[#F4EDE0]">

      {/* Header */}
      <div className="border-b border-[#F4EDE0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-[#F4EDE0]/60 hover:text-[#FF6B5B] transition"
          >
            <ArrowLeft size={18} />
            Back to Events
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">

        {/* Event Image */}
        <div className="relative rounded-3xl overflow-hidden border border-[#F4EDE0]/10 shadow-2xl">
          <img
            src={eventImages[event.category] || defaultImage}
            alt={event.title}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = defaultImage;
            }}
            className="w-full h-[260px] sm:h-[380px] lg:h-[480px] object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/80 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
            <span className="inline-flex items-center gap-2 bg-[#FF6B5B] text-[#14213D] px-4 py-2 rounded-full text-xs sm:text-sm font-bold mb-3">
              <Sparkles size={15} />
              {event.category}
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold max-w-3xl">
              {event.title}
            </h1>
          </div>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mt-10">

          {/* Left Content */}
          <div className="lg:col-span-2">
            <div className="mb-9">
              <p className="text-[#FF6B5B] text-xs font-bold uppercase tracking-[2px] mb-3">
                About this event
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Experience something unforgettable.
              </h2>

              <p className="text-[#F4EDE0]/65 leading-8 text-sm sm:text-base">
                {event.description}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">

              {/* Date */}
              <div className="flex items-center gap-4 bg-[#1B2B49] border border-[#F4EDE0]/10 rounded-2xl p-5">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                  <CalendarDays className="text-[#FF6B5B]" size={23} />
                </div>
                <div>
                  <p className="text-[#F4EDE0]/45 text-sm mb-1">Event Date</p>
                  <p className="font-semibold">
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 bg-[#1B2B49] border border-[#F4EDE0]/10 rounded-2xl p-5">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-[#FF6B5B]" size={23} />
                </div>
                <div className="min-w-0">
                  <p className="text-[#F4EDE0]/45 text-sm mb-1">Location</p>
                  <p className="font-semibold break-words">{event.location}</p>
                </div>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4 bg-[#1B2B49] border border-[#F4EDE0]/10 rounded-2xl p-5">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                  <Ticket className="text-[#FF6B5B]" size={23} />
                </div>
                <div>
                  <p className="text-[#F4EDE0]/45 text-sm mb-1">Ticket Price</p>
                  <p className="font-semibold">Rs. {event.ticketPrice}</p>
                </div>
              </div>

              {/* Seats */}
              <div className="flex items-center gap-4 bg-[#1B2B49] border border-[#F4EDE0]/10 rounded-2xl p-5">
                <div className="w-12 h-12 rounded-xl bg-[#FF6B5B]/10 flex items-center justify-center shrink-0">
                  <Clock className="text-[#FF6B5B]" size={23} />
                </div>
                <div>
                  <p className="text-[#F4EDE0]/45 text-sm mb-1">Available Seats</p>
                  <p className="font-semibold">{event.availableSeats}</p>
                </div>
              </div>

            </div>
          </div>

          {/* Booking Card */}
          <div>
            <div className="bg-[#1B2B49] border border-[#F4EDE0]/10 rounded-3xl p-6 sm:p-7 lg:sticky lg:top-28 shadow-xl">

              <p className="text-[#F4EDE0]/50 text-sm">
                Starting from
              </p>

              <h2 className="text-4xl font-extrabold text-[#FF6B5B] mt-2">
                Rs. {event.ticketPrice}
              </h2>

              <p className="text-[#F4EDE0]/50 text-sm mt-2">
                Secure your spot before it's too late.
              </p>

              <div className="border-t border-[#F4EDE0]/10 my-6" />

              <div className="flex justify-between text-sm mb-5">
                <span className="text-[#F4EDE0]/50">Available seats</span>
                <span className="font-bold">{event.availableSeats}</span>
              </div>

              <button
                onClick={() => navigate(`/book/${event._id}`)}
                disabled={event.availableSeats <= 0}
                className="w-full flex items-center justify-center gap-2 bg-[#FF6B5B] hover:bg-[#ff8173] disabled:opacity-50 disabled:cursor-not-allowed text-[#14213D] py-4 rounded-xl font-extrabold transition-all hover:shadow-lg hover:shadow-[#FF6B5B]/20"
              >
                {event.availableSeats <= 0 ? "Sold Out" : "Book Now"}
                {event.availableSeats > 0 && <ArrowRight size={19} />}
              </button>

              <p className="text-center text-[#F4EDE0]/40 text-xs mt-5">
                Your next unforgettable experience starts here.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EventDetails;
