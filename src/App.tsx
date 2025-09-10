import React from "react";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import SocialLinks from "./components/SocialLinks";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-white relative overflow-hidden">
      {/* 全局动画样式 */}
      <style>{`
        @keyframes slideInUp {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        .animate-slide-in-up { animation: slideInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>

      {/* 背景装饰元素 */}
      <div className="absolute inset-0 -z-10">
        {/* 现有的浮动装饰圆圈 - 保留 */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-pink-200/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-rose-200/30 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-pink-100/25 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-rose-100/35 rounded-full blur-xl"></div>

        {/* 现有的网格图案 - 保留 */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `radial-gradient(circle, #ec4899 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        {/* 现有的波纹效果 - 保留 */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg
            className="absolute top-10 left-10 w-64 h-64 text-pink-100/40"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <animate
                attributeName="r"
                values="20;45;20"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="1;0.3;1"
                dur="3s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>

          <svg
            className="absolute bottom-20 right-16 w-48 h-48 text-rose-100/30"
            viewBox="0 0 100 100"
          >
            <circle
              cx="50"
              cy="50"
              r="30"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
            >
              <animate
                attributeName="r"
                values="15;35;15"
                dur="4s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.8;0.2;0.8"
                dur="4s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </div>

        {/* 已移除流星雨与樱花效果 */}
      </div>

      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <Hero />
        <SocialLinks />
      </main>
    </div>
  );
};

export default App;
