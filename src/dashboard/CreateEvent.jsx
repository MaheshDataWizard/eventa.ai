import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { QRCodeCanvas } from "qrcode.react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const eventSchema = z.object({
  eventName: z.string().min(3, "Event name is required"),
  eventDate: z.string().min(1, "Date required"),
});

const CreateEvent = () => {
  const [eventLink, setEventLink] = useState("");
  const [showQR, setShowQR] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(eventSchema),
  });

  const onSubmit = async (data) => {
    // Generate event slug (clean URL)
    const slug = data.eventName.toLowerCase().replace(/\s+/g, "-");

    // Create event link (this will later come from backend)
    const link = `${window.location.origin}/event/${slug}`;

    setEventLink(link);
    setShowQR(true);

    // Example: Send event to backend
    // await axios.post("/api/event", { ...data, link });
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Create New Event</h2>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Event Name */}
        <div>
          <label className="block font-medium mb-1">Event Name</label>
          <input
            {...register("eventName")}
            className="w-full border px-3 py-2 rounded"
            placeholder="Wedding Ceremony"
          />
          {errors.eventName && (
            <p className="text-red-600 text-sm">
              {errors.eventName.message}
            </p>
          )}
        </div>

        {/* Date */}
        <div>
          <label className="block font-medium mb-1">Event Date</label>
          <input
            type="date"
            {...register("eventDate")}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.eventDate && (
            <p className="text-red-600 text-sm">
              {errors.eventDate.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900"
        >
          Create Event
        </button>

      </form>

      {/* QR + Link Display */}
      {showQR && (
        <div className="mt-6 text-center">
          <h3 className="text-lg font-semibold">Event QR Code</h3>

          <div className="flex justify-center my-4">
            <QRCodeCanvas value={eventLink} size={180} />
          </div>

          {/* Event Link */}
          <p className="font-medium">{eventLink}</p>

          {/* Copy Button */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(eventLink);
            }}
            className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Copy Link
          </button>
        </div>
      )}
    </div>
  );
};

export default CreateEvent;
