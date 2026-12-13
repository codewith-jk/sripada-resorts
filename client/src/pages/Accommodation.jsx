
import { useEffect, useState } from "react";
import { getPublicRoomAvailability } from "../services/roomService";

const roomImages = {
  standard: "/images/room-standard.png",
  premium: "/images/room-premium.png",
  luxury: "/images/room-luxury.png",
};

export default function Accommodation() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAvailability = async () => {
      try {
        const response = await getPublicRoomAvailability();
        setRooms(response.availability || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load room availability."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAvailability();
  }, []);

  return (
    <main className="min-h-screen bg-[#f8f7f3]">
      <section className="bg-[#173d35] px-6 py-20 text-center text-white">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-[#d8bd83]">
          Stay at Sripada Resorts
        </p>

        <h1 className="text-4xl font-serif md:text-6xl">
          Accommodation
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-white/75">
          Discover comfortable rooms and cottages for a relaxing stay.
          Check our current room availability below.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 text-center">
          <p className="text-sm uppercase tracking-[0.25em] text-[#a58a57]">
            Current Availability
          </p>

          <h2 className="mt-3 text-3xl font-serif text-[#173d35] md:text-4xl">
            Find Your Stay
          </h2>
        </div>

        {loading && (
          <p className="py-12 text-center text-gray-500">
            Loading room availability...
          </p>
        )}

        {error && (
          <p className="py-8 text-center text-red-600">{error}</p>
        )}

        {!loading && !error && rooms.length === 0 && (
          <p className="py-12 text-center text-gray-600">
            Room availability is currently being updated.
            Please contact us for assistance.
          </p>
        )}

        {!loading && !error && rooms.length > 0 && (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {rooms.map((room) => (
              <article
                key={room.category}
                className="overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <img
                  src={roomImages[room.category] || "/images/room-standard.png"}
                  alt={room.name}
                  className="h-64 w-full object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-serif text-[#173d35]">
                    {room.name}
                  </h3>

                  <p className="mt-3 text-sm text-gray-500">
                    Total Rooms: {room.totalRooms}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t pt-5">
                    <span className="text-sm text-gray-600">
                      Currently Vacant
                    </span>

                    <span className="text-2xl font-semibold text-[#31765c]">
                      {room.vacantRooms}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-gray-400">
                    Last updated:{" "}
                    {new Date(room.lastUpdated).toLocaleString("en-IN")}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
