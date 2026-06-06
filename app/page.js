"use client";
//import react 
import React, { useRef, useEffect } from "react";
//arroe down icon component to indicate the scrolling
const ArrowDownIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <polyline points="19 12 12 19 5 12"></polyline>
  </svg>
);

//sports car icon
const SportsCar = React.forwardRef((props, ref) => (
<svg
    ref={ref}
    {...props}
    viewBox="0 0 320 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: "drop-shadow(-10px 15px 15px rgba(0,0,0,0.6))" }}
  >
    
    <path 

      className="flame"
      d="M15 45 L -25 50 L 15 55 Z" 
      fill="#fb923c" 
    />
    <path 
      className="flame flame-delayed"
      d="M15 85 L -25 90 L 15 95 Z" 
      fill="#fb923c" 
    />

    
    <rect x="40" y="5" width="55" height="25" rx="6" fill="#111"  />
    <rect x="40" y="110" width="55" height="25" rx="6" fill="#111" />
    <rect x="230" y="5" width="55" height="25" rx="6" fill="#111" />
    <rect x="230" y="110" width="55" height="25" rx="6" fill="#111" />

    
    <path
      d="M20 40 C 20 20, 60 15, 110 20 L 210 20 C 270 15, 300 40, 300 70 C 300 100, 270 125, 210 120 L 110 120 C 60 125, 20 120, 20 100 Z"
      fill="#fa7328"
    />

    <path d="M280 45 C 290 45, 300 50, 300 70 C 300 90, 290 95, 280 95 Z" fill="#111" />
    <path d="M30 40 C 40 40, 50 60, 50 70 C 50 80, 40 100, 30 100 Z" fill="#111" />

   
    <path
      d="M110 35 C 140 30, 180 30, 200 40 C 215 50, 215 90, 200 100 C 180 110, 140 110, 110 105 C 85 100, 85 40, 110 35 Z"
      fill="#1a1a1a"
    />

    
    <path
      d="M130 45 C 150 42, 170 42, 180 50 C 185 60, 185 80, 180 90 C 170 98, 150 98, 130 95 C 120 90, 120 50, 130 45 Z"
      fill="#fa7328"
    />
    
    
    <path d="M275 30 C 285 35, 290 40, 295 45 L 260 45 Z" fill="#fef08a" />
    <path d="M275 110 C 285 105, 290 100, 295 95 L 260 95 Z" fill="#fef08a" />

  
    <rect x="20" y="42" width="6" height="18" rx="2" fill="#ef4444" />
    <rect x="20" y="80" width="6" height="18" rx="2" fill="#ef4444" />
  </svg>
));

const STAT_BOXES = [
  { id: "box1", value: "58%", text: "Increase in pick up point use", bg: "bg-[#def54f]", textCol: "text-[#111]", pos: "top-[8%] left-[5%] md:top-[12%] md:left-[10%]" },
  { id: "box2", value: "27%", text: "Increase in pick up point use", bg: "bg-[#333333]", textCol: "text-white", pos: "top-[8%] right-[5%] md:top-[12%] md:right-[12%]" },
  { id: "box3", value: "23%", text: "Decreased in customer calls", bg: "bg-[#6ac9ff]", textCol: "text-[#111]", pos: "bottom-[8%] left-[5%] md:bottom-[12%] md:left-[15%]" },
  { id: "box4", value: "40%", text: "Decreased in customer calls", bg: "bg-[#fa7328]", textCol: "text-[#111]", pos: "bottom-[8%] right-[5%] md:bottom-[12%] md:right-[20%]" },
];

export default function App() {
  const containerRef = useRef(null);
  const carRef = useRef(null);
  const trailRef = useRef(null);
  const indicatorRef = useRef(null);
  const boxRefs = useRef([]);

  
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (containerRef.current && carRef.current && trailRef.current) {
            const rect = containerRef.current.getBoundingClientRect();
            
            const maxScroll = rect.height - window.innerHeight;
            let progress = -rect.top / maxScroll;
            progress = Math.max(0, Math.min(1, progress)); 
            
            const carX = -20 + (progress * 140); 
            const trailW = Math.max(0, progress * 130); 
            
            
            carRef.current.style.transform = `translate(${carX}vw, calc(-50% + 10px))`;
            trailRef.current.style.width = `${trailW}vw`;


            const triggerPoints = [0.15, 0.35, 0.55, 0.75]; 
            boxRefs.current.forEach((box, i) => {
              if (box) {
                if (progress > triggerPoints[i]) {
                  box.classList.add('opacity-100', 'translate-y-0');
                  box.classList.remove('opacity-0', 'translate-y-[60px]');
                } else {
                  box.classList.add('opacity-0', 'translate-y-[60px]');
                  box.classList.remove('opacity-100', 'translate-y-0');
                }
              }
            });

            if (indicatorRef.current) {
              indicatorRef.current.style.opacity = Math.max(0, 1 - (progress * 20));
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
     
      <style>{`
        @keyframes flicker {
          0%, 100% { transform: scaleX(0.6); opacity: 0.4; }
          50% { transform: scaleX(1.2); opacity: 1; }
        }
        .flame {
          transform-origin: left center;
          animation: flicker 0.1s infinite ease-in-out;
        }
        .flame-delayed {
          animation-delay: 0.05s;
        }
        @keyframes scaleYIn {
          from { transform: scaleY(0.9); opacity: 0; }
          to { transform: scaleY(1); opacity: 1; }
        }
        .road-animate {
          animation: scaleYIn 1s ease-out forwards;
        }
      `}</style>

      <main ref={containerRef} className="relative w-full h-[300vh] bg-[#e5e7eb] font-sans">
       
        <div className="sticky top-0 w-full h-screen overflow-hidden flex flex-col justify-center">
          
          
          {STAT_BOXES.map((stat, i) => (
            <div
              key={stat.id}
              ref={(el) => (boxRefs.current[i] = el)}
              className={`absolute ${stat.pos} ${stat.bg} ${stat.textCol} p-4 md:p-6 rounded-2xl shadow-2xl z-20 w-40 md:w-64 transition-all duration-700 ease-out opacity-0 translate-y-[60px] hover:-translate-y-2`}
            >
              <h3 className="text-3xl md:text-5xl font-black mb-1 md:mb-2">{stat.value}</h3>
              <p className="text-xs md:text-sm font-medium leading-tight opacity-90">
                {stat.text}
              </p>
            </div>
          ))}

          
          <div className="road-animate relative w-full h-[180px] md:h-[250px] bg-[#1e1e1e] flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden">
            
            
            <div
              ref={trailRef}
              className="absolute left-0 top-0 h-full bg-[#45db7d] z-10 overflow-hidden"
              style={{ width: "0vw", willChange: "width" }}
            >
              
               <div className="absolute top-1/2 -translate-y-1/2 left-[5vw] md:left-[10vw] text-4xl sm:text-6xl md:text-8xl font-black tracking-[0.15em] md:tracking-[0.25em] text-[#111] pointer-events-none whitespace-nowrap leading-none">
                 WELCOME ITZFIZZ
               </div>
            </div>

            
            <div
              ref={carRef}
              className="absolute left-0 top-1/2 z-30 w-[160px] md:w-[260px]"
              style={{ transform: "translate(-20vw, calc(-50% + 10px))", willChange: "transform" }}
            >
              <SportsCar className="w-full h-auto" />
            </div>
          </div>

          
          <div 
            ref={indicatorRef}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 font-bold tracking-widest text-sm z-20 transition-opacity duration-200"
          >
            <span className="mb-2">SCROLL</span>
            <ArrowDownIcon className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </main>
    </>
  );
}