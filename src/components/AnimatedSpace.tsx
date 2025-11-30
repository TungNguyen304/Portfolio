"use client";

export default function AnimatedSpace() {
  return (
    <>
      <div className="fixed inset-0 z-0 overflow-hidden">
        {/* Deep space background */}
        <div className="absolute inset-0 bg-animated-space" />
        
        {/* Nebula layers */}
        <div className="absolute inset-0 nebula nebula-1" />
        <div className="absolute inset-0 nebula nebula-2" />
        <div className="absolute inset-0 nebula nebula-3" />
        
        {/* Stars */}
        <div className="absolute inset-0 stars stars-1" />
        <div className="absolute inset-0 stars stars-2" />
        <div className="absolute inset-0 stars stars-3" />
        
        {/* Twinkling stars */}
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: Math.random() * 2 + 0.5 + 'px',
                height: Math.random() * 2 + 0.5 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                opacity: Math.random() * 0.7 + 0.3,
                animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite`,
                animationDelay: Math.random() * 2 + 's',
              }}
            />
          ))}
        </div>
      </div>
    </>
  );
}
