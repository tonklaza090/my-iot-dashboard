// app/page.tsx (หน้า Login)
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter(); // ตัวช่วยเปลี่ยนหน้า
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // เช็ค Login แบบง่ายๆ (Mock Up) ก่อนต่อ Database จริง
    if (username === "admin" && password === "1234") {
      // ถ้าถูก ให้ส่งไปหน้า dashboard
      router.push("/dashboard");
    } else {
      alert("รหัสผ่านผิดครับ! (ลองใช้ admin / 1234)");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      {/* กล่อง Login */}
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-800">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome Home</h1>
          <p className="text-gray-400">เข้าสู่ระบบควบคุมบ้านอัจฉริยะ</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          {/* ช่อง Username */}
          <div>
            <label className="text-sm font-medium text-gray-400 block mb-2">Username</label>
            <input
              type="text"
              required
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* ช่อง Password */}
          <div>
            <label className="text-sm font-medium text-gray-400 block mb-2">Password</label>
            <input
              type="password"
              required
              className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* ปุ่ม Login */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-lg transition-all transform active:scale-95 shadow-lg"
          >
            เข้าสู่ระบบ
          </button>
        </form>

        <p className="text-center text-gray-500 text-xs mt-6">
          Powered by Next.js & HiveMQ
        </p>
      </div>
    </div>
  );
}