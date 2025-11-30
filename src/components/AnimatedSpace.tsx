"use client";

export default function AnimatedSpace() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Deep space background */}
      <div className="absolute inset-0 bg-animated-space" />
      
      {/* Nebula layers */}
      <div className="absolute inset-0 nebula nebula-1" />
      <div className="absolute inset-0 nebula nebula-2" />
      <div className="absolute inset-0 nebula nebula-3" />
      
      {/* Star fields - pure CSS based */}
      <div className="absolute inset-0 stars stars-1" />
      <div className="absolute inset-0 stars stars-2" />
      <div className="absolute inset-0 stars stars-3" />
      
      {/* Twinkling stars grid */}
      <div className="absolute inset-0 star-grid">
        {[...Array(80)].map((_, i) => (
          <div
            key={`star-${i}`}
            className="star-point"
            style={{
              '--star-index': i,
            } as React.CSSProperties & { '--star-index': number }}
          />
        ))}
      </div>
    </div>
  );
}
