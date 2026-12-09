'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

const apiUrl = 'http://localhost:8001/api/events';

export default function EditEventPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    title: '',
    description: '',
    type: '',
    location: '',
    date: '',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadEvent() {
      try {
        const response = await fetch(`${apiUrl}/${id}`);

        if (!response.ok) {
          throw new Error('Event not found');
        }

        const event = await response.json();
        setForm({
          ...event,
          date: event.date.slice(0, 10),
        });
      } catch {
        setError('Could not load this event.');
      } finally {
        setLoading(false);
      }
    }

    loadEvent();
  }, [id]);

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function updateEvent(event) {
    event.preventDefault();

    try {
      const response = await fetch(`${apiUrl}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Could not update event');
      }

      router.push('/events');
    } catch {
      setError('Could not update the event. Please try again.');
    }
  }

  if (loading) {
    return <main><p>Loading event...</p></main>;
  }

  return (
    <main>
      <h1>Edit event</h1>
      {error ? (
        <p>{error}</p>
      ) : (
        <form onSubmit={updateEvent}>
          <p>
            <label>
              Title
              <br />
              <input name="title" value={form.title} onChange={updateField} required />
            </label>
          </p>
          <p>
            <label>
              Description
              <br />
              <input name="description" value={form.description} onChange={updateField} required />
            </label>
          </p>
          <p>
            <label>
              Type
              <br />
              <input name="type" value={form.type} onChange={updateField} required />
            </label>
          </p>
          <p>
            <label>
              Location
              <br />
              <input name="location" value={form.location} onChange={updateField} required />
            </label>
          </p>
          <p>
            <label>
              Date
              <br />
              <input name="date" type="date" value={form.date} onChange={updateField} required />
            </label>
          </p>
          <button type="submit">Save changes</button>
        </form>
      )}
      <p>
        <Link href="/events">Back to events</Link>
      </p>
    </main>
  );
}
