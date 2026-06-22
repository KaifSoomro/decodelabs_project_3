import React from 'react';

const GlassCard = ({ children, className = '', hoverEffect = false, style = {}, ...props }) => {
  const baseClass = 'glass-panel';
  const hoverClass = hoverEffect ? 'glass-panel-hover' : '';
  
  return (
    <div 
      className={`${baseClass} ${hoverClass} ${className}`} 
      style={style}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;
