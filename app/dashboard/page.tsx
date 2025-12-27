// app/page.tsx
import DeviceCard from "@/components/DeviceCard";

export default function Home() {
  // ข้อมูลสมมติ (Mock Data)
  const devices = [
    { id: "dev_001", name: "💡 ไฟห้องนอน", type: "light", isOn: false },
    { id: "dev_002", name: "🌬️ พัดลม", type: "fan", isOn: true },
    { id: "dev_003", name: "💦 ปั๊มน้ำสวน", type: "pump", isOn: false },
    { id: "dev_004", name: "🔒 ประตูรั้ว", type: "lock", isOn: false },
  ];

  return (
    <main className="min-h-screen bg-black p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-12 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Smart Home Control
            </h1>
            <p className="text-gray-400 mt-2">ควบคุมอุปกรณ์ภายในบ้าน</p>
          </div>
          <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
            + เพิ่มอุปกรณ์
          </button>
        </header>

        {/* Device Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {devices.map((dev) => (
            <DeviceCard 
              key={dev.id}
              id={dev.id}
              name={dev.name}
              type={dev.type}
              isOn={dev.isOn}
            />
          ))}
        </div>
      </div>
    </main>
  );
}