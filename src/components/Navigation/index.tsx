/**
 * 导航组件
 * 苹果风格的胶囊形导航栏，包含液态玻璃滑块效果
 * 支持桌面端鼠标悬浮和移动端长按交互
 */
import React, { useState, useRef, useEffect, useCallback } from "react";

const Navigation: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [pressedItem, setPressedItem] = useState<string | null>(null);
  const [sliderStyle, setSliderStyle] = useState({
    width: 0,
    left: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<{ [key: string]: HTMLAnchorElement | null }>({});
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navItems = [
    { id: "home", label: "Home", href: "#home" },
    { id: "about", label: "About", href: "#about" },
    { id: "contact", label: "Contact", href: "#contact" },
  ];

  const updateSliderPosition = useCallback(() => {
    // 桌面端使用 hoveredItem，移动端使用 pressedItem
    const activeItem = hoveredItem || pressedItem;

    if (activeItem && itemRefs.current[activeItem] && navRef.current) {
      const activeElement = itemRefs.current[activeItem];
      const navElement = navRef.current;

      // 使用requestAnimationFrame确保DOM更新完成
      requestAnimationFrame(() => {
        const navRect = navElement.getBoundingClientRect();
        const itemRect = activeElement.getBoundingClientRect();

        // 更精确的位置计算
        const containerLeft = navRect.left;
        const itemLeft = itemRect.left;
        const itemWidth = itemRect.width;

        // 计算相对于导航容器的位置
        const relativeLeft = itemLeft - containerLeft;

        setSliderStyle({
          width: itemWidth + 16, // 适当的padding
          left: relativeLeft - 8, // 居中对齐
          opacity: 1,
        });
      });
    } else {
      setSliderStyle((prev) => ({
        ...prev,
        opacity: 0,
      }));
    }
  }, [hoveredItem, pressedItem]);

  useEffect(() => {
    updateSliderPosition();
  }, [hoveredItem, pressedItem, updateSliderPosition]);

  // 添加resize监听以确保响应式正确
  useEffect(() => {
    const handleResize = () => {
      if (hoveredItem || pressedItem) {
        updateSliderPosition();
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredItem, pressedItem, updateSliderPosition]);

  // 桌面端鼠标事件
  const handleMouseEnter = (itemId: string) => {
    setHoveredItem(itemId);
  };

  const handleMouseLeave = () => {
    setHoveredItem(null);
  };

  // 移动端触摸事件
  const handleTouchStart = (itemId: string) => {
    // 清除之前的定时器
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }

    // 设置长按定时器（500ms后触发）
    longPressTimer.current = setTimeout(() => {
      setPressedItem(itemId);
      // 添加触觉反馈（如果设备支持）
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
    }, 500);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    // 清除长按定时器
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    // 如果是长按状态，延迟一段时间后隐藏滑块
    if (pressedItem) {
      setTimeout(() => {
        setPressedItem(null);
      }, 800); // 800ms后自动隐藏
    }
  };

  const handleTouchCancel = () => {
    // 触摸被取消时清除定时器和状态
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
    setPressedItem(null);
  };

  // 清理定时器
  useEffect(() => {
    return () => {
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div
        ref={navRef}
        className="relative bg-white/70 backdrop-blur-xl border border-white/30 rounded-full shadow-lg shadow-black/5 pr-3 pl-6 py-2 w-auto max-w-[98vw]"
        onMouseLeave={handleMouseLeave}
      >
        {/* 液态玻璃滑块 - 增强弹性效果 */}
        <div
          className="absolute top-[2px] bottom-[2px] rounded-full pointer-events-none"
          style={{
            width: `${sliderStyle.width}px`,
            left: `${sliderStyle.left}px`,
            opacity: sliderStyle.opacity,
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 50%, rgba(255,255,255,0.5) 100%)",
            boxShadow:
              "inset 0 1px 3px rgba(255,255,255,0.9), inset 0 -1px 3px rgba(0,0,0,0.08), 0 2px 12px rgba(0,0,0,0.12)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(255,255,255,0.5)",
            transform: hoveredItem || pressedItem ? "scale(1)" : "scale(0.95)",
            transition:
              "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.3s ease-out",
          }}
        />

        <div className="relative flex justify-center items-center">
          <div className="flex space-x-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                ref={(el) => (itemRefs.current[item.id] = el)}
                href={item.href}
                className={`relative text-sm font-semibold text-gray-600 hover:text-gray-800 transition-all duration-200 px-2 py-1.5 rounded-full z-10 select-none ${
                  item.id === "contact" ? "pr-5" : ""
                }`}
                onMouseEnter={() => handleMouseEnter(item.id)}
                onTouchStart={() => handleTouchStart(item.id)}
                onTouchEnd={handleTouchEnd}
                onTouchCancel={handleTouchCancel}
                style={{
                  color:
                    hoveredItem === item.id || pressedItem === item.id
                      ? "#1f2937"
                      : undefined,
                  transition: "all 0.2s ease-out",
                  // 防止移动端长按时的默认行为
                  WebkitTouchCallout: "none",
                  WebkitUserSelect: "none",
                }}
              >
                <span
                  className="inline-block transition-transform duration-200"
                  style={{
                    transform:
                      hoveredItem === item.id || pressedItem === item.id
                        ? "scale(1.06)"
                        : "scale(1)",
                    transformOrigin: "center",
                    willChange: "transform",
                  }}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 优化的光效 */}
        <div
          className="absolute pointer-events-none rounded-full"
          style={{
            width: `${sliderStyle.width}px`,
            height: "100%",
            left: `${sliderStyle.left}px`,
            top: 0,
            opacity: sliderStyle.opacity * 0.4,
            background:
              "radial-gradient(ellipse at center, rgba(244,114,182,0.2) 0%, transparent 70%)",
            transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        />

        {/* 移动端长按提示（可选的视觉提示） */}
        {pressedItem && (
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-75 pointer-events-none">
            Long press detected
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
