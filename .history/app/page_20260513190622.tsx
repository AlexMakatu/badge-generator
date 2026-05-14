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

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;
      if (!data) return;

      const workbook = XLSX.read(data, { type: "binary" });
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

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <main className="min-h-screen bg-gray-200 p-10 print:bg-white print:p-0">
      <h1 className="print:hidden text-4xl font-bold text-center mb-8">
        Guest Badge Generator
      </h1>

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

      <div className="badge-grid grid grid-cols-2 gap-4 justify-items-center">
        {guests.map((guest, index) => (
          <div
            key={index}
            className="badge-card relative w-[300px] h-[180px] bg-white shadow-xl overflow-hidden rounded-sm"
          >
            <div className="absolute top-4 left-4 bg-white p-1 rounded z-10">
              <QRCode value={guest.guestId} size={45} />
            </div>

            {/* NAME */}
            <div className="absolute top-[55px] left-0 w-full px-4 text-center z-20">
              <h1 className="text-[22px] font-bold text-black leading-tight break-words">
                {guest.name}
              </h1>
            </div>

            {/* COMPANY */}
            <div className="absolute top-[110px] left-0 w-full px-4 text-center z-20">
              <p className="text-[16px] font-semibold text-black break-words">
                {guest.company}
              </p>
            </div>

            <div className="absolute bottom-0 left-0 w-full z-0">
              <div className="absolute bottom-0 left-0 w-full h-[55px] z-10">
                <Image
                  src="/badge-footer.png"
                  alt="Badge Footer"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
