"use client";

import { useState } from "react";
import Image from "next/image";
import QRCode from "react-qr-code";
import * as XLSX from "xlsx";

export default function Home() {
  const [guests, setGuests] = useState<
    {
      guestId: string;
      name: string;
      company: string;
    }[]
  >([]);

  // HANDLE EXCEL UPLOAD
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;

      const workbook = XLSX.read(data, {
        type: "binary",
      });

      const sheetName = workbook.SheetNames[0];

      const worksheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      setGuests(
        jsonData as {
          guestId: string;
          name: string;
          company: string;
        }[],
      );
    };

    reader.readAsBinaryString(file);
  };

  return (
    <main className="min-h-screen bg-gray-200 p-10">
      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-8">
        Guest Badge Generator
      </h1>

      {/* FILE UPLOAD */}
      <div className="flex justify-center mb-10">
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="bg-white p-4 rounded shadow"
        />
      </div>

      {/* BADGE GRID */}
      <div className="grid grid-cols-2 gap-10 max-w-7xl mx-auto">
        {guests.map((guest, index) => (
          <div
            key={index}
            className="badge-card relative w-[320px] h-[200px] bg-white shadow-xl overflow-hidden rounded-sm"
          >
            {/* QR CODE */}
            <div className="absolute top-5 left-5 bg-white p-1 rounded z-10">
              <QRCode value={String(guest.guestId)} size={45} />
            </div>

            {/* TEXT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-16 pt-4">
              <h1 className="text-2xl font-semibold text-black max-w-[260px] leading-tight">
                {guest.name}
              </h1>

              <p className="text-lg font-bold text-black mt-4">
                {guest.company}
              </p>
            </div>

            {/* FOOTER */}
            <div className="absolute bottom-0 left-0 w-full">
              <Image
                src="/badge-footer.png"
                alt="Badge Footer"
                width={400}
                height={80}
                className="w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
