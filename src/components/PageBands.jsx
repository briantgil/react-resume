import React from 'react';

// Shared base band so layout/height stays consistent across both components
function BaseBand({ children, bgColor, textColor = '#212529', minHeight = '250px', className = '' }) {
  return (
    <section
      className={`w-100 d-flex align-items-center py-5 ${className}`}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        minHeight,
        transition: 'background-color 0.3s ease',
      }}
    >
      <div className="container">
        {children}
      </div>
    </section>
  );
}

// 1. Light Gray Band
//export function LightBand({ children, bgColor = '#f8f9fa', ...props }) {
export function LightBand({ children, bgColor = '#F8FAFC', ...props }) {  
  return (
    <BaseBand bgColor={bgColor} {...props}>
      {children}
    </BaseBand>
  );
}

// 2. Darker Gray Band
//export function DarkBand({ children, bgColor = '#e9ecef', ...props }) {
export function DarkBand({ children, bgColor = '#EBF1F8', ...props }) {
  return (
    <BaseBand bgColor={bgColor} {...props}>
      {children}
    </BaseBand>
  );
}

