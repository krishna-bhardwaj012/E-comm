import React from 'react';

const SelectionBox = ({ isSelected, dimensions, children, onSelect }) => {
  return (
    <div 
      className={`selection-wrapper ${isSelected ? 'selected' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect && onSelect();
      }}
    >
      {children}
      {isSelected && (
        <>
          <div className="selection-outline">
            <div className="resize-handle top-left"></div>
            <div className="resize-handle top-right"></div>
            <div className="resize-handle bottom-left"></div>
            <div className="resize-handle bottom-right"></div>
            <div className="resize-handle top-center"></div>
            <div className="resize-handle bottom-center"></div>
            <div className="resize-handle left-center"></div>
            <div className="resize-handle right-center"></div>
          </div>
          <div className="dimension-tooltip">
            {dimensions}
          </div>
        </>
      )}
    </div>
  );
};

export default SelectionBox;