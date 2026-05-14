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

  // PRINT PDF
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen bg-gray-200 p-10">
      {/* TITLE */}
      <h1 className="text-4xl font-bold text-center mb-8">
        Guest Badge Generator
      </h1>

      {/* ACTIONS */}
      <div className="flex justify-center gap-4 mb-10">
        {/* FILE UPLOAD */}
        <input
          type="file"
          accept=".xlsx,.xls"
          onChange={handleFileUpload}
          className="bg-white p-4 rounded shadow"
        />

        {/* DOWNLOAD PDF */}
        <button
          onClick={handlePrint}
          className="bg-blue-600 text-white px-6 py-4 rounded shadow hover:bg-blue-700 transition"
        >
          Download PDF
        </button>
      </div>

      {/* BADGE GRID */}
      <div className="grid grid-cols-2 gap-4 justify-items-center">
        {guests.map((guest, index) => (
          <div
            key={index}
            className="badge-card relative w-[300px] h-[180px] bg-white shadow-xl overflow-hidden rounded-sm"
          >
            {/* QR CODE */}
            <div className="absolute top-4 left-4 bg-white p-1 rounded z-10">
              <QRCode value={String(guest.guestId)} size={45} />
            </div>

            {/* TEXT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-16 pt-2 z-20">
              <h1 className="text-2xl font-semibold text-black max-w-[220px] leading-tight">
                {guest.name}
              </h1>

              <p className="text-base font-bold text-black mt-3">
                {guest.company}
              </p>
            </div>

            {/* FOOTER */}
            <div className="absolute bottom-0 left-0 w-full z-0">
              <Image
                src="/badge-footer.png"
                alt="Badge Footer"
                width={300}
                height={60}
                className="w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
