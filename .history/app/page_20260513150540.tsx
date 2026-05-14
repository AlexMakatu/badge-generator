export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="w-[400px] h-[250px] bg-white shadow-xl mx-auto p-6 relative">
        
        <div className="absolute top-4 left-4">
          QR HERE
        </div>

        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-4xl font-semibold">
            Mervyn Naidoo
          </h1>

          <p className="text-xl font-bold mt-4">
            ACTOM Head Office
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-16 bg-blue-700">
        </div>

      </div>
    </main>
  );
}