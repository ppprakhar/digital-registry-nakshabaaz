import React from 'react';

interface CardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
}

export function Card({ children, title, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
      {title && (
        <h2 className="text-xl font-semibold text-gray-800 hindi-text mb-4">
          {title}
        </h2>
      )}
      {children}
    </div>
  );
}
