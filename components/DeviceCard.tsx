// components/DeviceCard.tsx
"use client"; 

import { useState } from "react";

interface DeviceProps {
  id: string;
  name: string;
  type: string;
  isOn: boolean;
}

export default function DeviceCard({ id, name, type, isOn }: DeviceProps) {
  // สถานะจำลอง (เดี๋ยวเราจะเชื่อม MQTT ทีหลัง)
  const [status, setStatus] = useState(isOn);

  const toggleSwitch = () => {
    const newStatus = !status;
    setStatus(newStatus);
    console.log(`สั่งงาน ID: ${id} -> ${newStatus ? "เปิด" : "ปิด"}`);
  };

  return (
    <div className={`p-6 rounded-xl border-2 transition-all duration-300 ${
      status 
        ? "bg-blue-900 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
        : "bg-gray-800 border-gray-700"
    }`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">{name}</h3>
          <p className="text-xs text-gray-400 mt-1">ID: {id}</p>
        </div>
        {/* ไฟสถานะ */}
        <div className={`w-4 h-4 rounded-full ${
            status ? "bg-green-400 shadow-[0_0_10px_#4ade80]" : "bg-red-500"
        }`} />
      </div>

      <button
        onClick={toggleSwitch}
        className={`w-full py-3 rounded-lg font-bold transition-all active:scale-95 ${
          status 
            ? "bg-white text-blue-900 hover:bg-gray-100" 
            : "bg-gray-700 text-white hover:bg-gray-600"
        }`}
      >
        {status ? "เปิดใช้งาน (ON)" : "ปิดใช้งาน (OFF)"}
      </button>
    </div>
  );
}