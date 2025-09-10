import React from 'react';
import Hero from './components/Hero';
import Navigation from './components/Navigation';
import SocialLinks from './components/SocialLinks';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-white relative overflow-hidden">
      {/* 修复樱花动画的全局样式 */}
      <style>{`
        @keyframes meteor-1 {
          0% { transform: translateY(-100px) translateX(-50px) rotate(45deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(100vh) translateX(50px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes meteor-2 {
          0% { transform: translateY(-120px) translateX(-60px) rotate(45deg); opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { transform: translateY(100vh) translateX(60px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes meteor-3 {
          0% { transform: translateY(-80px) translateX(-40px) rotate(45deg); opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { transform: translateY(100vh) translateX(40px) rotate(45deg); opacity: 0; }
        }
        
        @keyframes sakuraFall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          25% { transform: translateY(25vh) rotate(90deg) translateX(15px); opacity: 0.9; }
          50% { transform: translateY(50vh) rotate(180deg) translateX(-20px); opacity: 0.8; }
          75% { transform: translateY(75vh) rotate(270deg) translateX(10px); opacity: 0.6; }
          100% { transform: translateY(110vh) rotate(360deg) translateX(-15px); opacity: 0; }
        }
        
        @keyframes sakuraFallSlow {
          0% { transform: translateY(-15px) rotate(0deg); opacity: 1; }
          20% { transform: translateY(20vh) rotate(72deg) translateX(-10px); opacity: 0.9; }
          40% { transform: translateY(40vh) rotate(144deg) translateX(25px); opacity: 0.8; }
          60% { transform: translateY(60vh) rotate(216deg) translateX(-15px); opacity: 0.7; }
          80% { transform: translateY(80vh) rotate(288deg) translateX(20px); opacity: 0.5; }
          100% { transform: translateY(110vh) rotate(360deg) translateX(-10px); opacity: 0; }
        }

        @keyframes sakuraFallLarge {
          0% { transform: translateY(-25px) rotate(0deg) scale(1); opacity: 1; }
          30% { transform: translateY(30vh) rotate(108deg) translateX(30px) scale(1.2); opacity: 0.9; }
          60% { transform: translateY(60vh) rotate(216deg) translateX(-25px) scale(0.8); opacity: 0.7; }
          100% { transform: translateY(110vh) rotate(360deg) translateX(15px) scale(0.6); opacity: 0; }
        }

        @keyframes sakuraFallDense {
          0% { transform: translateY(-10px) rotate(0deg); opacity: 1; }
          50% { transform: translateY(50vh) rotate(180deg) translateX(10px); opacity: 0.8; }
          100% { transform: translateY(105vh) rotate(360deg) translateX(-8px); opacity: 0; }
        }

        @keyframes slideInUp {
          0% { transform: translateY(30px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        
        .animate-meteor-1 { animation: meteor-1 6s linear infinite; }
        .animate-meteor-2 { animation: meteor-2 7s linear infinite; }
        .animate-meteor-3 { animation: meteor-3 5s linear infinite; }
        .animate-sakura-fall { animation: sakuraFall 6s linear infinite; }
        .animate-sakura-fall-slow { animation: sakuraFallSlow 8s linear infinite; }
        .animate-sakura-fall-large { animation: sakuraFallLarge 10s linear infinite; }
        .animate-sakura-fall-dense { animation: sakuraFallDense 5s linear infinite; }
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
          <div className="h-full w-full" style={{
            backgroundImage: `radial-gradient(circle, #ec4899 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        {/* 现有的波纹效果 - 保留 */}
        <div className="absolute top-0 left-0 w-full h-full">
          <svg className="absolute top-10 left-10 w-64 h-64 text-pink-100/40" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.5">
              <animate attributeName="r" values="20;45;20" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="1;0.3;1" dur="3s" repeatCount="indefinite"/>
            </circle>
          </svg>
          
          <svg className="absolute bottom-20 right-16 w-48 h-48 text-rose-100/30" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="0.5">
              <animate attributeName="r" values="15;35;15" dur="4s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.8;0.2;0.8" dur="4s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>

        {/* 流星雨效果 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-1 h-20 bg-gradient-to-b from-pink-300/60 to-transparent rounded-full transform rotate-45 animate-meteor-1"></div>
          <div className="absolute top-0 right-1/3 w-1 h-16 bg-gradient-to-b from-rose-300/50 to-transparent rounded-full transform rotate-45 animate-meteor-2"></div>
          <div className="absolute top-0 left-2/3 w-1 h-24 bg-gradient-to-b from-pink-400/40 to-transparent rounded-full transform rotate-45 animate-meteor-3"></div>
        </div>

        {/* 修复樱花飘落效果 - 第一层 */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={`sakura-1-${i}`}
              className="absolute animate-sakura-fall"
              style={{
                left: `${5 + i * 6}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${6 + i * 1}s`
              }}
            >
              <svg className="w-3 h-3 text-pink-300/70" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>
              </svg>
            </div>
          ))}
        </div>

        {/* 修复樱花飘落效果 - 第二层 */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={`sakura-2-${i}`}
              className="absolute animate-sakura-fall-slow"
              style={{
                left: `${8 + i * 7}%`,
                animationDelay: `${i * 0.8}s`,
                animationDuration: `${8 + i * 1.5}s`
              }}
            >
              <svg className="w-2 h-2 text-rose-300/60" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.8 5.4L19 12l-5.2 1.6L12 19l-1.8-5.4L5 12l5.2-1.6L12 2z"/>
              </svg>
            </div>
          ))}
        </div>

        {/* 修复樱花飘落效果 - 第三层 */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <div
              key={`sakura-3-${i}`}
              className="absolute animate-sakura-fall-large"
              style={{
                left: `${10 + i * 12}%`,
                animationDelay: `${i * 1.2}s`,
                animationDuration: `${10 + i * 2}s`
              }}
            >
              <svg className="w-4 h-4 text-pink-400/50" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3 9L24 12l-9 3L12 24l-3-9L0 12l9-3L12 2z"/>
              </svg>
            </div>
          ))}
        </div>

        {/* 修复樱花飘落效果 - 第四层 */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={`sakura-4-${i}`}
              className="absolute animate-sakura-fall-dense"
              style={{
                left: `${i * 5}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: `${5 + i * 0.8}s`
              }}
            >
              <svg className="w-1.5 h-1.5 text-pink-200/80" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l1.5 4.5L18 12l-4.5 1.5L12 18l-1.5-4.5L6 12l4.5-1.5L12 2z"/>
              </svg>
            </div>
          ))}
        </div>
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