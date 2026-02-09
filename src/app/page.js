'use client';

import React, { useState } from 'react';

const ValentineCard = () => {
  const [noBtnPos, setNoBtnPos] = useState({ top: '0px', left: 'auto', right: '0px' });
  const [showPopup, setShowPopup] = useState(false);

  const moveButton = () => {
    // We restrict the movement within a small area similar to your original CSS
    const randomX = Math.floor(Math.random() * 150);
    const randomY = Math.floor(Math.random() * 50);
    
    setNoBtnPos({
      top: `${randomY}px`,
      left: `${randomX}px`,
      right: 'auto'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ff758c] to-[#ff7eb3] flex items-center justify-center p-4 font-sans">
      {/* Main Card */}
      <div className="bg-white p-8 rounded-[22px] text-center w-full max-w-[380px] shadow-2xl">
        <h1 className="text-2xl font-bold text-[#ff4d6d] mb-7 leading-tight">
          Will you be my Valentine? 💘
        </h1>

        <div className="relative h-[70px] flex items-start justify-center">
          <button
            onClick={() => setShowPopup(true)}
            className="z-10 bg-[#ff4d6d] text-white px-7 py-3.5 rounded-full text-lg transition-transform hover:scale-105 active:scale-95"
          >
            Yes 💖
          </button>

          <button
            onMouseEnter={moveButton}
            onClick={moveButton}
            onTouchStart={(e) => { e.preventDefault(); moveButton(); }}
            style={{ 
              position: 'absolute', 
              top: noBtnPos.top, 
              left: noBtnPos.left, 
              right: noBtnPos.right 
            }}
            className="bg-[#f1f1f1] text-gray-700 px-7 py-3.5 rounded-full text-lg transition-all duration-200"
          >
            No 😭
          </button>
        </div>
      </div>

      {/* Popup Modal */}
      {showPopup && (
        <div 
          className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-in fade-in duration-300"
          onClick={() => setShowPopup(false)}
        >
          <div 
            className="bg-white p-7 rounded-[22px] text-center w-full max-w-[360px] animate-in zoom-in-90 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold">Congrats! 💕</h2>
            <p className="text-gray-600">You are officially my Valentine 😘</p>
            
            <div className="mt-4 overflow-hidden rounded-xl">
              <img 
                src="/valentine/valentine.webp" 
                alt="valentine" 
                className="w-full h-auto object-cover"
              />
            </div>
            
            <p className="mt-4 text-xs text-gray-400 font-medium">
              (tap anywhere to close)
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ValentineCard;