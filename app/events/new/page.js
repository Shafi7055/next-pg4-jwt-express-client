"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { clearAuthToken, getAuthToken } from "../../lib/auth.js";

const apiUrl = "http://localhost:8001/api/events";

export default function NewEventPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    location: "",
    date: "",
  });
  const [error, setError] = useState("");

  function updateField(event) {
    // ধরুন, আপনার HTML ইনপুট ট্যাগটি এমন:
    // HTML
    // <input name="location" value="Dhaka" />
    // JavaScript যখন এটিকে পড়ে, তখন ভেতরে ভেতরে বিষয়টাকে একটি সাধারণ অবজেক্টের মতো করে সাজিয়ে নেয়:

    // JavaScript
    // const event = {
    //   target: {
    //     name: "location",
    //     value: "Dhaka"
    //   }
    // };
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function createEvent(event) {
    event.preventDefault();

    const token = getAuthToken();
    if (!token) {
      router.push("/auth");
      return;
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        // headers অবজেক্টের ভেতরে মূলত HTTP প্রোটোকলের নিয়ম অনুযায়ী 
        // বিভিন্ন ধরনের মেটাডেটা (Metadata) পাঠানো হয়, Server 
        // কে রিকোয়েস্টটি কীভাবে প্রসেস করতে হবে তা বলে দেয়।
        // headers: {
        //   'Content-Type': 'application/json',          // সার্ভারকে জানায় আমরা JSON পাঠাচ্ছি
        //   'Accept': 'application/json',                // সার্ভার থেকেও JSON উত্তর আশা করছি
        //   'Authorization': `Bearer ${userToken}`,      // ইউজারের পরিচয় ও অনুমতি যাচাইয়ের টোকেন
        // },
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // ----body: JSON.stringify(form) কীভাবে কাজ করে?
        // যখন আপনি ফর্ম সাবমিট করেন, তখন fetch() রিকোয়েস্টটি ফ্রন্টএন্ড (ব্রাউজার) থেকে Backend Server-এর উদ্দেশ্যে যায়:
        // - body: POST রিকোয়েস্টের মাধ্যমে Backend Server-কে যে মূল ডেটাটুকু দিতে চান,
        // তা এই প্রপার্টির ভেতরে থাকJSON.stringify(form): ফ্রন্টএন্ডে আপনার form একটি JavaScript Object ({ title: "Tech Fest" })।
        // এটিকে নেটওয়ার্ক দিয়ে Backend Server-এ পাঠানোর জন্য

        // ----নেটওয়ার্কে কেন String হিসেবেই ডেটা পাঠানো হয় ?
        // 1 . প্রোগ্রামিং ভাষার ভিন্নতা: ফ্রন্টএন্ড JavaScript-এ লেখা হলেও Backend Server লেখা হতে পারে Python, Java, PHP বা Go-তে।
        // অন্য ভাষার সার্ভার সরাসরি JavaScript Object চিনবে না। কিন্তু JSON String একটি সর্বজনীন টেক্সট ফরম্যাট,
        // যা সব সার্ভারই পড়তে পারে।
        // 2 .HTTP প্রোটোকলের নিয়ম: ওয়েবে ডেটা আদান-প্রদানের মাধ্যম হলো HTTP, যা কেবল হেডার এবং বডি আকারে টেক্সট বা বাইনারি ডেটা বহন করতে পারে—কোনো জীবন্ত অবজেক্ট ন
        body: JSON.stringify(form),
      });

      // fetch() নেটওয়ার্ক server লেভেলে পৌঁছাতে পারলে 404 বা 500 স্ট্যাটাস কোডেও
      // Promise resolve করে।
      //  তাই res.ok চেক করা জরুরি:
      if (!response.ok) {
        if (response.status === 401) {
          clearAuthToken();
          setError("Your session expired. Sign in again to create events.");
          return;
        }
        throw new Error("Could not create event");
      }

      router.push("/events");
    } catch {
      //  DB server isn't running
      setError("Could not create the event. Please try again.");
    }
  }

  return (
    <main>
      <h1>Create an event</h1>

      <form onSubmit={createEvent}>
        <p>
          <label>
            Title
            <br />
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Description
            <br />
            <input
              name="description"
              value={form.description}
              onChange={updateField}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Type
            <br />
            <input
              name="type"
              value={form.type}
              onChange={updateField}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Location
            <br />
            <input
              name="location"
              value={form.location}
              onChange={updateField}
              required
            />
          </label>
        </p>
        <p>
          <label>
            Date
            <br />
            <input
              name="date"
              type="date"
              value={form.date}
              onChange={updateField}
              required
            />
          </label>
        </p>
        {error && (
          <p role="alert">
            {error}{" "}
            {error.includes("session expired") && <Link href="/auth">Sign in</Link>}
          </p>
        )}
        <button type="submit">Create event</button>
      </form>

      <p>
        <Link href="/events">Back to events</Link>
      </p>
    </main>
  );
}
