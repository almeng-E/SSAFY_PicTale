import React from 'react';

interface HeaderProps {
  title?: string;
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ 
  title = "PicTale Management", 
  className = '' 
}) => {
  return (
    <header className={`w-full bg-global-4 border-b border-global-2 px-4 py-3 sm:px-6 sm:py-4 ${className}`}>
      <div className="max-w-[1440px] mx-auto">
        <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-global-1">
          {title}
        </h1>
      </div>
    </header>
  );
};

export default Header;