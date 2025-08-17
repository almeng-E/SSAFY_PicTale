import React from 'react';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className = '' }) => {
  return (
    <footer className={`w-full bg-global-4 border-t border-global-2 px-4 py-3 sm:px-6 sm:py-4 mt-auto ${className}`}>
      <div className="max-w-[1440px] mx-auto">
        <p className="text-sm text-global-2 text-center">
          © 2025 PicTale. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;