/**
 * 英雄区域组件
 * 展示个人头像、介绍信息，包含文字动画效果
 * 头像居中显示，包含个人基本信息和简介
 */
import React, { useState, useEffect } from 'react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const AnimatedText: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
    return (
      <span className="inline-block">
        {text.split('').map((char, index) => (
          <span
            key={index}
            className={`inline-block ${isVisible ? 'animate-slide-in-up' : 'opacity-0 translate-y-8'}`}
            style={{
              animationDelay: `${delay + index * 0.05}s`,
              animationFillMode: 'both'
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    );
  };

  return (
    <section id="home" className="flex items-center justify-center pt-28 pb-8" style={{ minHeight: '70vh' }}>
      <div className="text-center space-y-6 relative">
        {/* 头像 - 居中显示，添加苹果风格悬浮动画 */}
        <div className="flex justify-center mb-6">
          <div className="relative group cursor-pointer">
            <img
              src="https://cdn-tos-cn.bytedance.net/obj/aipa-tos/e7afb458-2756-4701-a71f-1092cafd1d7f/20250910-161007.jpg"
              alt="Profile Avatar"
              className="w-32 h-32 rounded-full object-cover border-4 border-pink-200 shadow-xl relative z-10 transition-all duration-700 ease-out group-hover:rotate-[360deg] group-hover:shadow-2xl group-hover:shadow-pink-200/50 group-hover:border-pink-300"
            />
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-100/30 to-rose-100/30 transition-all duration-700 ease-out group-hover:from-pink-200/40 group-hover:to-rose-200/40 group-hover:scale-110"></div>
            
            {/* 头像周围的装饰 - 悬浮时也有动画 */}
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-pink-300/40 rounded-full animate-ping transition-all duration-500 group-hover:bg-pink-400/60 group-hover:scale-125"></div>
            <div className="absolute -bottom-1 -left-1 w-6 h-6 bg-rose-300/40 rounded-full animate-pulse transition-all duration-500 group-hover:bg-rose-400/60 group-hover:scale-125"></div>
            
            {/* 悬浮时的额外光效 */}
            <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-300/20 via-rose-300/20 to-pink-300/20 animate-spin" style={{ animationDuration: '3s' }}></div>
            </div>
            
            {/* 悬浮时的脉冲效果 */}
            <div className="absolute inset-0 rounded-full border-2 border-pink-300/0 group-hover:border-pink-300/30 transition-all duration-700 ease-out group-hover:scale-125 group-hover:animate-pulse"></div>
          </div>
        </div>

        {/* 个人信息 - 添加文字动画 */}
        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            <span className="bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
              <AnimatedText text="Hello, I'm Developer" delay={0.2} />
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            <AnimatedText text="Full Stack Developer & UI/UX Designer" delay={0.8} />
          </p>
          
          <p className="text-base text-gray-500 max-w-xl mx-auto">
            <AnimatedText text="Passionate about creating beautiful and functional digital experiences." delay={1.2} />
            <br />
            <AnimatedText text="Always learning, always growing." delay={1.6} />
          </p>
        </div>

        {/* 装饰性元素 */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -z-10">
          <div className="w-60 h-60 bg-pink-100/20 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute top-1/4 right-1/4 transform -translate-x-1/2 -translate-y-1/2 -z-10">
          <div className="w-40 h-40 bg-rose-100/25 rounded-full blur-2xl"></div>
        </div>
        
        {/* 装饰星星 */}
        <div className="absolute top-10 left-10 text-pink-300/60">
          <svg className="w-4 h-4 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
        
        <div className="absolute top-20 right-16 text-rose-300/60">
          <svg className="w-3 h-3 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;