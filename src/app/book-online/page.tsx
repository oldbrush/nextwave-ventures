"use client";

import type { FormEvent } from "react";
import { useState } from "react";

export default function BookOnlinePage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-br from-primary-dark to-primary py-20 text-white text-center">
        <div className="mx-auto max-w-3xl px-6">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Book Online</h1>
          <p className="mt-4 text-lg text-blue-200">
            Tell us about your location and we&apos;ll find the perfect vending or ATM solution for you.
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-20">
        <div className="mx-auto max-w-2xl px-6">
          {submitted ? (
            <div className="rounded-2xl bg-emerald-50 p-12 text-center">
              <svg className="mx-auto h-16 w-16 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="mt-6 text-2xl font-bold text-emerald-900">Request Submitted!</h2>
              <p className="mt-3 text-emerald-700">
                Thank you for your interest. We&apos;ll review your request and reach out to arrange a convenient time for a site inspection.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="serviceType" className="block text-sm font-medium text-slate-700">
                  Service Type
                </label>
                <select
                  id="serviceType"
                  name="serviceType"
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="">Select a service</option>
                  <option value="vending">Vending Machine</option>
                  <option value="atm">ATM</option>
                  <option value="both">Both</option>
                </select>
              </div>

              <div>
                <label htmlFor="locationType" className="block text-sm font-medium text-slate-700">
                  Location Type
                </label>
                <select
                  id="locationType"
                  name="locationType"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
                >
                  <option value="">Select location type</option>
                  <option value="office">Office Building</option>
                  <option value="school">School / University</option>
                  <option value="hospital">Hospital / Healthcare</option>
                  <option value="retail">Retail / Mall</option>
                  <option value="transit">Transit Station</option>
                  <option value="gym">Gym / Recreation Center</option>
                  <option value="hotel">Hotel / Hospitality</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                  Additional Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none resize-none"
                  placeholder="Tell us about your location, foot traffic, and any specific requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-primary-dark focus:ring-2 focus:ring-primary/20 focus:outline-none"
              >
                Submit Request
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
