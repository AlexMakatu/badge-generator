import Image from "next/image";
import QRCode from "react-qr-code";

const guests = [
  {
    name: "Mervyn Naidoo",
    company: "ACTOM Head Office",
    guestId: "GUEST-001",
  },
  {
    name: "Andries Mthethwa",
    company: "ACTOM Head Office",
    guestId: "GUEST-002",
  },
  {
    name: "Danie Lubbe",
    company: "ACTOM Head Office",
    guestId: "GUEST-003",
  },
  {
    name: "Phillip Dukashe",
    company: "ACTOM Head Office",
    guestId: "GUEST-004",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-200 p-10">
      {/* GRID */}
      <div className="grid grid-cols-2 gap-10 max-w-7xl mx-auto">
        {guests.map((guest) => (
          <div
            key={guest.guestId}
            className="relative w-[400px] h-[250px] bg-white shadow-xl overflow-hidden"
          >
            {/* QR CODE */}
            <div className="absolute top-6 left-6 bg-white p-1 rounded">
              <QRCode value={guest.guestId} size={60} />
            </div>

            {/* TEXT CONTENT */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <h1 className="text-4xl font-semibold text-black">
                {guest.name}
              </h1>

              <p className="text-xl font-bold text-black mt-4">
                {guest.company}
              </p>
            </div>

            {/* FOOTER IMAGE */}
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
