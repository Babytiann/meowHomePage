/**
 * 社交链接组件
 * 苹果风格的按钮设计，提供丝滑的交互体验
 */
import React from 'react';
import { ExternalLinkIcon, MailIcon, CodeIcon, DocumentIcon } from './icons';

const SocialLinks: React.FC = () => {
  const links = [
    {
      name: 'Blog',
      url: 'https://sang.gemdzqq.com',
      icon: <DocumentIcon />,
      description: 'Read my latest thoughts',
      color: 'from-pink-100 to-rose-100'
    },
    {
      name: 'Resume',
      url: 'https://me.gemdzqq.com',
      icon: <ExternalLinkIcon />,
      description: 'View my professional background',
      color: 'from-rose-100 to-pink-100'
    },
    {
      name: 'Email',
      url: 'mailto:meow@gemdzqq.com',
      icon: <MailIcon />,
      description: 'Get in touch with me',
      color: 'from-pink-50 to-rose-50'
    },
    {
      name: 'Github',
      url: 'https://github.com/Babytiann',
      icon: <CodeIcon />,
      description: 'Check out my projects',
      color: 'from-gray-50 to-gray-100'
    }
  ];

  return (
    <section id="contact" className="pt-4 pb-8">
      <div className="text-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
          Let's Connect
        </h2>
        <p className="text-gray-500 text-sm max-w-2xl mx-auto">
          Feel free to reach out through any of these platforms
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
        {links.map((link, index) => (
          <a
            key={link.name}
            href={link.url}
            target={link.name === 'Email' ? '_self' : '_blank'}
            rel={link.name === 'Email' ? '' : 'noopener noreferrer'}
            className="group relative overflow-hidden rounded-2xl bg-white/80 backdrop-blur-xl border border-white/40 p-4 transition-all duration-500 ease-out hover:bg-white/90 hover:scale-[1.02] hover:shadow-xl hover:shadow-black/5 active:scale-[0.98] hover:-translate-y-1"
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            {/* 苹果风格背景渐变 */}
            <div className={`absolute inset-0 bg-gradient-to-br ${link.color} opacity-0 group-hover:opacity-60 transition-all duration-500 ease-out`}></div>
            
            {/* 内容 */}
            <div className="relative z-10 text-center space-y-2">
              <div className="flex justify-center">
                <div className="w-6 h-6 text-gray-600 group-hover:text-gray-700 transition-all duration-300 ease-out group-hover:scale-110">
                  {link.icon}
                </div>
              </div>
              
              <h3 className="text-sm font-semibold text-gray-700 group-hover:text-gray-800 transition-colors duration-300">
                {link.name}
              </h3>
              
              <p className="text-gray-500 text-xs group-hover:text-gray-600 transition-colors duration-300">
                {link.description}
              </p>
              
              <div className="flex justify-center pt-1">
                <ExternalLinkIcon className="w-2 h-2 text-gray-400 group-hover:text-gray-500 transition-colors duration-300" />
              </div>
            </div>

            {/* 苹果风格光效 */}
            <div className="absolute -top-6 -right-6 w-12 h-12 bg-white/20 rounded-full blur-xl group-hover:bg-white/40 transition-all duration-500 ease-out"></div>
            
            {/* 边框光效 */}
            <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-white/60 transition-all duration-500 ease-out"></div>
          </a>
        ))}
      </div>

      {/* 底部装饰 */}
      <div className="text-center mt-6 pt-4 border-t border-pink-100/50">
        <p className="text-gray-400 text-xs">
          © 2024 - Built with ❤️ and React
        </p>
      </div>
    </section>
  );
};

export default SocialLinks;