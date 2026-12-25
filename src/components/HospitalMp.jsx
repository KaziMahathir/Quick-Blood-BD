"use client"; // Safe for Next.js App Router; harmless in Vite/React

import { useState } from "react";

const DEFAULT_HOSPITALS = [
  {
    name: "Dhaka Medical College Hospital (DMCH)",
    address: "Secretariat Rd, Shahbag, Dhaka 1000",
    lat: 23.7259,
    lng: 90.3976,
    phone: "+880255165088",
  },
  {
    name: "Square Hospital",
    address: "18/F Bir Uttam Qazi Nuruzzaman Sarak, Panthapath, Dhaka",
    lat: 23.7529,
    lng: 90.3816,
    phone: "10616",
  },
  {
    name: "BSMMU (PG Hospital)",
    address: "Shahbag, Dhaka 1000",
    lat: 23.7393,
    lng: 90.3948,
    phone: "+880255165760",
  },
  {
    name: "Bangladesh Red Crescent Blood Centre",
    address: "7/5 Aurongzeb Rd, Mohammadpur, Dhaka",
    lat: 23.7586,
    lng: 90.3654,
    phone: "+880248115098",
  },
];

export default function HospitalMap({
  hospital = null,
  showSelector = true,
}) {
  const [selected, setSelected] = useState(hospital || DEFAULT_HOSPITALS[0]);
  const [locating, setLocating] = useState(false);

  const activeHospital = hospital || selected;
  const query = encodeURIComponent(
    `${activeHospital.name}, ${activeHospital.address}`
  );

  // Embedded Google Maps view (no API key required)
  const embedSrc =
    activeHospital.lat && activeHospital.lng
      ? `https://maps.google.com/maps?q=${activeHospital.lat},${activeHospital.lng}&z=15&output=embed`
      : `https://maps.google.com/maps?q=${query}&z=15&output=embed`;

  // Opens turn-by-turn directions from user's GPS location to the hospital
  const handleGetDirections = () => {
    const destination =
      activeHospital.lat && activeHospital.lng
        ? `${activeHospital.lat},${activeHospital.lng}`
        : query;

    if (!navigator.geolocation) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
        "_blank",
        "noopener,noreferrer"
      );
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        const { latitude, longitude } = position.coords;
        window.open(
          `https://www.google.com/maps/dir/?api=1&origin=${latitude},${longitude}&destination=${destination}&travelmode=driving`,
          "_blank",
          "noopener,noreferrer"
        );
      },
      () => {
        setLocating(false);
        window.open(
          `https://www.google.com/maps/dir/?api=1&destination=${destination}`,
          "_blank",
          "noopener,noreferrer"
        );
      },
      { timeout: 5000 }
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">
            Hospital Location &amp; Route
          </p>
          <h3 className="text-lg font-bold text-slate-900 mt-0.5">
            {activeHospital.name}
          </h3>
          <p className="text-sm text-slate-600">{activeHospital.address}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeHospital.phone && (
            <a
              href={`tel:${activeHospital.phone}`}
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-medium text-slate-800 hover:bg-slate-50 transition"
            >
              Call
            </a>
          )}
          <button
            type="button"
            onClick={handleGetDirections}
            disabled={locating}
            className="rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-800 disabled:opacity-60 transition cursor-pointer"
          >
            {locating ? "Locating..." : "Get Directions"}
          </button>
        </div>
      </div>

      {/* Optional Quick Hospital Switcher */}
      {showSelector && !hospital && (
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-100 flex flex-wrap gap-2">
          {DEFAULT_HOSPITALS.map((item) => {
            const isActive = item.name === activeHospital.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelected(item)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300"
                }`}
              >
                {item.name.split(" (")[0]}
              </button>
            );
          })}
        </div>
      )}

      {/* Interactive Map */}
      <div className="relative w-full h-80 sm:h-96 bg-slate-100">
        <iframe
          title={`Map to ${activeHospital.name}`}
          src={embedSrc}
          className="w-full h-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </div>
  );
}
