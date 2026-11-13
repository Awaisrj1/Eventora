
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";

import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft,
  Clock,
  Sparkles,
  ShieldCheck,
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
          `${API_URL}/api/events/${id}`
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
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200";

  const eventImages = {
    Music: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200",
    Technology:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200",
    Business:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200",
    Festival:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200",
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4EDE0] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#14213D]/20 border-t-[#FF6B5B] rounded-full animate-spin mx-auto mb-5" />
          <p className="text-[#14213D] font-semibold">
            Preparing your event experience...
          </p>
        </div>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#F4EDE0] flex flex-col items-center justify-center px-6 text-center">
        <div className="w-20 h-20 rounded-full bg-[#14213D] flex items-center justify-center mb-6">
          <Ticket size={34} className="text-[#FF6B5B]" />
        </div>

        <h2 className="text-3xl font-bold text-[#14213D]">
          Event Not Found
        </h2>

        <p className="text-gray-600 mt-3">
          {error || "This event may no longer be available."}
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-7 bg-[#14213D] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#24385D] transition"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const eventImage = eventImages[event.category] || defaultImage;

  return (
    <div className="min-h-screen bg-[#F4EDE0] text-[#14213D]">

      {/* Premium Hero Header */}
      <section className="bg-[#14213D] text-white relative overflow-hidden">
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-[#FF6B5B]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-8 pb-12 relative z-10">

          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-white/65 hover:text-[#FF6B5B] transition mb-10"
          >
            <ArrowLeft size={19} />
            Back to Events
          </button>

          <div className="flex items-center gap-2 text-[#FF6B5B] text-sm font-semibold uppercase tracking-[3px] mb-5">
            <Sparkles size={16} />
            Event Details
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-block bg-white/10 border border-white/15 text-[#F4EDE0] px-4 py-2 rounded-full text-sm mb-5">
                {event.category}
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                {event.title}
              </h1>
            </div>

            <div className="shrink-0">
              <p className="text-white/50 text-sm mb-1">
                Starting from
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-[#FF6B5B]">
                Rs. {event.ticketPrice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Event Content */}
      <main className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-14">

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12 items-start">

          {/* Event Image */}
          <div className="lg:col-span-3">
            <div className="relative rounded-3xl overflow-hidden shadow-xl bg-[#14213D] group">
              <img
                src={eventImage}
                alt={event.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = defaultImage;
                }}
                className="w-full h-[280px] sm:h-[400px] lg:h-[520px] object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/60 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
                <span className="bg-[#FF6B5B] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  Experience Something Special
                </span>
              </div>
            </div>

            {/* About Event */}
            <div className="mt-9">
              <p className="text-[#FF6B5B] uppercase tracking-[3px] text-xs font-bold mb-3">
                About This Experience
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold mb-5">
                Get ready for an unforgettable experience.
              </h2>

              <p className="text-gray-600 text-base sm:text-lg leading-8 whitespace-pre-line">
                {event.description}
              </p>
            </div>
          </div>

          {/* Event Information */}
          <div className="lg:col-span-2 space-y-6">

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#14213D]/5">
              <h3 className="text-xl font-bold mb-7">
                Event Information
              </h3>

              <div className="space-y-7">

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#F4EDE0] flex items-center justify-center">
                    <CalendarDays className="text-[#FF6B5B]" size={22} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm mb-1">
                      Event Date
                    </p>
                    <p className="font-semibold">
                      {new Date(event.date).toLocaleDateString("en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#F4EDE0] flex items-center justify-center">
                    <MapPin className="text-[#FF6B5B]" size={22} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm mb-1">
                      Location
                    </p>
                    <p className="font-semibold">
                      {event.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#F4EDE0] flex items-center justify-center">
                    <Ticket className="text-[#FF6B5B]" size={22} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm mb-1">
                      Ticket Price
                    </p>
                    <p className="font-semibold">
                      Rs. {event.ticketPrice}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#F4EDE0] flex items-center justify-center">
                    <Clock className="text-[#FF6B5B]" size={22} />
                  </div>

                  <div>
                    <p className="text-gray-500 text-sm mb-1">
                      Available Seats
                    </p>
                    <p className="font-semibold">
                      {event.availableSeats}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Booking Card */}
            <div className="bg-[#14213D] text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute -right-16 -top-16 w-48 h-48 bg-[#FF6B5B]/10 rounded-full blur-2xl" />

              <div className="relative z-10">
                <p className="text-white/55 text-sm font-medium">
                  Your experience starts here
                </p>

                <p className="text-4xl font-bold text-[#FF6B5B] mt-2">
                  Rs. {event.ticketPrice}
                </p>

                <p className="text-white/55 text-xs mt-2">
                  Per ticket
                </p>

                <button
                  onClick={() => navigate(`/book/${event._id}`)}
                  disabled={event.availableSeats <= 0}
                  className="w-full mt-7 bg-[#FF6B5B] hover:bg-[#ff8174] disabled:bg-gray-500 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-base transition duration-300 shadow-lg shadow-[#FF6B5B]/20"
                >
                  {event.availableSeats <= 0 ? "Sold Out" : "Book Now"}
                </button>

                <div className="flex items-center justify-center gap-2 text-white/50 text-xs mt-5">
                  <ShieldCheck size={15} className="text-[#FF6B5B]" />
                  Secure booking experience
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer Strip */}
      <footer className="bg-[#14213D] text-white/50 py-6 px-5 text-center text-sm">
        © {new Date().getFullYear()} Eventora. Discover. Book. Experience.
      </footer>

    </div>
  );
}

export default EventDetails;
