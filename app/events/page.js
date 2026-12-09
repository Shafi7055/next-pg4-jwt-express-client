"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const apiUrl = "http://localhost:8001/api/events";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // কম্পোনেন্টটি মাউন্ট হওয়ার পর একবারই ইভেন্টগুলো লোড হবে, কারণ dependency array খালি ([])
  useEffect(() => {
    async function loadEvents() {
      try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
          throw new Error("Could not load events");
        }

        setEvents(await response.json());
      } catch {
        setError(
          "Could not connect to the API. Start the backend and try again.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  async function deleteEvent(id) {

    // window.confirm() হলো ব্রাউজারের একটি বিল্ট-ইন JavaScript ফাংশন, যা স্ক্রিনে একটি 
    // পপ-আপ ডায়ালগ বক্স দেখায় এবং ইউজারের কাছ থেকে "হ্যাঁ" (OK) অথবা 
    // "না" (Cancel) সম্মতি নেয়।
    if (!window.confirm("Delete this event?")) {
      return;
    }

    try {
      const response = await fetch(`${apiUrl}/${id}`
        , { method: "DELETE" }
      );

      if (!response.ok) {
        throw new Error("Could not delete event");
      }

      setEvents((currentEvents) =>
        currentEvents.filter((event) => event.id !== id),
      );
      setError("");
    } catch {
      setError("Could not delete the event. Please try again.");
    }
  }

  return (
    <main>
      <h1>Events</h1>
      <p>
        <Link href="/events/new">Create an event</Link>
      </p>
      {loading && <p>Loading events...</p>}
      {error && <p>{error}</p>}

      <ul>
        {events.map((event) => (
          <li key={event.id}>
            <h2>{event.title}</h2>
            <p>{event.description}</p>
            <p>Type: {event.type}</p>
            <p>Location: {event.location}</p>
            <p>Date: {event.date}</p>
            <Link href={`/events/${event.id}/edit`}>Edit</Link>{" "}
            <button type="button" onClick={() => deleteEvent(event.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <Link href="/">Home</Link>
    </main>
  );
}
