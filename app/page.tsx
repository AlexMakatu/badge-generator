"use client";

import { useState } from "react";
import Image from "next/image";
import QRCode from "react-qr-code";
import { useSession, signIn, signOut } from "next-auth/react";

type Guest = {
  guestId: string;
  name: string;
  company: string;
};

export default function Home() {
  const { data: session, status } = useSession();

  const [guests, setGuests] = useState<Guest[]>([]);

  // LIVE SETTINGS
  const [settings, setSettings] = useState({
    badgeWidth: "9cm",
    badgeHeight: "6cm",

    footerHeight: "1.35cm",

    qrSize: 46,

    nameTop: "1.9cm",
    companyTop: "3.1cm",

    nameFontSize: "22px",
    companyFontSize: "15px",
  });

  // HANDLE SETTINGS
  const updateSetting = (key: string, value: string | number) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // HANDLE EXCEL UPLOAD
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    try {
      const file = event.target.files?.[0];

      if (!file) return;

      // OPTIONAL FRONTEND SIZE CHECK
      if (file.size > 5 * 1024 * 1024) {
        alert("File too large");
        return;
      }

      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Upload failed");
        return;
      }

      setGuests(data.guests);
    } catch (error) {
      console.error(error);

      alert("Something went wrong");
    }
  };

  // PRINT PDF
  const handlePrint = () => {
    window.print();
  };

  // AUTH LOADING
  if (status === "loading") {
    return null;
  }

  // LOGIN WALL
  if (!session) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-200">
        <div className="bg-white p-10 rounded-2xl shadow-xl text-center">
          <h1 className="text-4xl font-bold mb-4">Guest Badge Generator</h1>

          <p className="text-gray-600 mb-6">Sign in to continue</p>

          <button
            onClick={() => signIn("google")}
            className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Sign in with Google
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-gray-200 min-h-screen p-8 print:bg-white print:p-0">
      {/* TITLE */}
      <h1 className="print:hidden text-4xl font-bold text-center mb-8">
        Guest Badge Generator
      </h1>

      {/* TOP BAR */}
      <div className="print:hidden flex flex-wrap justify-center gap-4 mb-8">
        {/* FILE */}
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="bg-white p-4 rounded shadow"
        />

        {/* PRINT */}
        <button
          onClick={handlePrint}
          disabled={guests.length === 0}
          className="bg-blue-600 disabled:bg-gray-400 text-white px-6 py-4 rounded shadow hover:bg-blue-700 transition"
        >
          Download PDF
        </button>
        <button
          onClick={() => signOut()}
          className="bg-red-600 text-white px-6 py-4 rounded shadow hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      {/* SETTINGS PANEL */}
      <div className="print:hidden bg-white rounded-xl shadow p-6 mb-8 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Badge Settings</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* BADGE WIDTH */}
          <div>
            <label className="block text-sm font-bold mb-2">Badge Width</label>

            <input
              value={settings.badgeWidth}
              onChange={(e) => updateSetting("badgeWidth", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* BADGE HEIGHT */}
          <div>
            <label className="block text-sm font-bold mb-2">Badge Height</label>

            <input
              value={settings.badgeHeight}
              onChange={(e) => updateSetting("badgeHeight", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* FOOTER HEIGHT */}
          <div>
            <label className="block text-sm font-bold mb-2">
              Footer Height
            </label>

            <input
              value={settings.footerHeight}
              onChange={(e) => updateSetting("footerHeight", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* QR SIZE */}
          <div>
            <label className="block text-sm font-bold mb-2">QR Size</label>

            <input
              type="number"
              value={settings.qrSize}
              onChange={(e) => updateSetting("qrSize", Number(e.target.value))}
              className="w-full border rounded p-2"
            />
          </div>

          {/* NAME TOP */}
          <div>
            <label className="block text-sm font-bold mb-2">
              Name Position
            </label>

            <input
              value={settings.nameTop}
              onChange={(e) => updateSetting("nameTop", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* COMPANY TOP */}
          <div>
            <label className="block text-sm font-bold mb-2">
              Company Position
            </label>

            <input
              value={settings.companyTop}
              onChange={(e) => updateSetting("companyTop", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* NAME FONT */}
          <div>
            <label className="block text-sm font-bold mb-2">
              Name Font Size
            </label>

            <input
              value={settings.nameFontSize}
              onChange={(e) => updateSetting("nameFontSize", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>

          {/* COMPANY FONT */}
          <div>
            <label className="block text-sm font-bold mb-2">
              Company Font Size
            </label>

            <input
              value={settings.companyFontSize}
              onChange={(e) => updateSetting("companyFontSize", e.target.value)}
              className="w-full border rounded p-2"
            />
          </div>
        </div>
      </div>

      {/* BADGE GRID */}
      <div className="badge-grid">
        {guests.map((guest, index) => (
          <div
            key={index}
            className="badge-card relative bg-white border shadow-md overflow-hidden"
            style={{
              width: settings.badgeWidth,
              height: settings.badgeHeight,
            }}
          >
            {/* QR */}
            <div className="absolute top-4 left-4 z-20">
              <QRCode value={guest.guestId} size={settings.qrSize} />
            </div>

            {/* NAME */}
            <div
              className="absolute left-0 w-full px-4 z-20"
              style={{
                top: settings.nameTop,
              }}
            >
              <h2
                className="text-center text-black leading-tight"
                style={{
                  fontSize: settings.nameFontSize,
                  fontWeight: 500,
                }}
              >
                {guest.name}
              </h2>
            </div>

            {/* COMPANY */}
            <div
              className="absolute left-0 w-full px-4 z-20"
              style={{
                top: settings.companyTop,
              }}
            >
              <p
                className="text-center text-black"
                style={{
                  fontSize: settings.companyFontSize,
                  fontWeight: 700,
                }}
              >
                {guest.company}
              </p>
            </div>

            {/* FOOTER */}
            <div
              className="absolute bottom-0 left-0 w-full z-10"
              style={{
                height: settings.footerHeight,
              }}
            >
              <Image
                src="/badge-footer.png"
                alt="Badge Footer"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
