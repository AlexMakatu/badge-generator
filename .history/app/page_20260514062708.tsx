"use client";

import { useState } from "react";
import Image from "next/image";
import QRCode from "react-qr-code";
import * as XLSX from "xlsx";

type Guest = {
  guestId: string;
  name: string;
  company: string;
};

export default function Home() {
  const [guests, setGuests] = useState<Guest[]>([]);

  // HANDLE EXCEL UPLOAD
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;

      if (!data) return;

      const workbook = XLSX.read(data, {
        type: "binary",
      });

      const sheetName = workbook.SheetNames[0];

      const worksheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json<any>(worksheet);

      const formattedGuests: Guest[] = jsonData.map((row) => ({
        guestId: String(row.guestId ?? row.GuestId ?? row["Guest ID"] ?? ""),

        name: String(row.name ?? row.Name ?? ""),

        company: String(row.company ?? row.Company ?? ""),
      }));

      setGuests(formattedGuests);
    };

    reader.readAsBinaryString(file);
  };

  // PRINT
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="bg-gray-200 p-10 print:bg-white print:p-0">
      {/* TITLE */}
      <h1 className="print:hidden text-4xl font-bold text-center mb-8">
        Guest Badge Generator
      </h1>

      {/* ACTIONS */}
      <div className="print:hidden flex justify-center gap-4 mb-10">
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="bg-white p-4 rounded shadow"
        />

        <button
          onClick={handlePrint}
          disabled={guests.length === 0}
          className="bg-blue-600 disabled:bg-gray-400 text-white px-6 py-4 rounded shadow hover:bg-blue-700 transition"
        >
          Download PDF
        </button>
      </div>

      {/* BADGE GRID */}
      <div className="badge-grid">
        {guests.map((guest, index) => (
          <div key={index} className="badge-card relative">
            {/* QR CODE */}
            <div className="absolute top-4 left-4 bg-white p-1 z-20">
              <QRCode value={guest.guestId} size={48} />
            </div>

            {/* NAME */}
            <div className="absolute top-[1.8cm] left-0 w-full px-4 z-20">
              <h2 className="text-center text-[24px] font-semibold leading-tight text-black">
                {guest.name}
              </h2>
            </div>

            {/* COMPANY */}
            <div className="absolute top-[3cm] left-0 w-full px-4 z-20">
              <p className="text-center text-[16px] font-bold text-black">
                {guest.company}
              </p>
            </div>

            {/* THICKER FOOTER */}
            <div className="absolute bottom-0 left-0 w-full h-[1.45cm] z-10">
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
