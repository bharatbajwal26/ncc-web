const NCCLogo = ({ size = 48, className = "" }: { size?: number; className?: string }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Background Circle with NCC Stripes */}
      <circle cx="100" cy="100" r="95" fill="white" stroke="#162B55" strokeWidth="2" />
      
      {/* Tri-color Ring */}
      <path d="M100 5 A95 95 0 0 1 195 100 L100 100 Z" fill="#D4111D" opacity="0.9" /> {/* Red */}
      <path d="M195 100 A95 95 0 0 1 100 195 L100 100 Z" fill="#162B55" /> {/* Navy */}
      <path d="M100 195 A95 95 0 0 1 5 100 L100 100 Z" fill="#8BBEE1" /> {/* Sky */}
      <path d="M5 100 A95 95 0 0 1 100 5 L100 100 Z" fill="#F5B916" opacity="0.2" /> {/* Gold overlay */}

      {/* Inner Shield Shape */}
      <path 
        d="M100 40 L140 60 V100 C140 130 100 155 100 155 C100 155 60 130 60 100 V60 L100 40 Z" 
        fill="#162B55" 
        stroke="#F5B916" 
        strokeWidth="4"
      />
      
      {/* NCC Text */}
      <text 
        x="100" 
        y="105" 
        fill="#F5B916" 
        fontSize="32" 
        fontWeight="900" 
        textAnchor="middle" 
        fontFamily="serif"
      >
        NCC
      </text>
      
      {/* Lotus/Decoration elements simplified */}
      <circle cx="100" cy="135" r="8" fill="#F5B916" />
      <path d="M80 130 Q100 120 120 130" stroke="#F5B916" strokeWidth="2" fill="none" />
    </svg>
  );
};

export default NCCLogo;
