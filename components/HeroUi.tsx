import { CaretLeft, CaretRight } from "phosphor-react";

interface Slide {
  title?: string;
  subtitle: string;
  description: string;
  image: string;
  badge?: string;
}

// interface CarouselCardProps extends Slide {
//   index: number;
//   isActive: boolean;
// }

export const CarouselCard = ({ title, subtitle, description, image, badge} :Slide ) => (
  <div 
    className={` w-3xl transition-all duration-500
    }`}
  >
    <div className="relative rounded-2xl overflow-hidden  w-[675px] h-[350px] md:h-[300px] lg:h-[360px] shadow-2xl">
      <div className="absolute inset-0">
        <div className="absolute inset-0">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/20 to-transparent"></div>
      </div>
      
      <div className="relative  h-full flex flex-col justify-between p-1 md:p-2 lg:p-3 ">
        <div>
          {badge && (
            <span className="inline-block px-3 py-1 text-xs font-medium text-white/90  rounded-full m-4 ">
              {badge}
            </span>
          )}
          
          <div className=" mt-18 grid grid-cols-1 space-y-24">
          <h2 className="text-6xl md:text-4xl lg:text-7xl font-bold text-white mb-4 text-center leading-tight">
            {title}
          </h2>
          
         <div className=" flex justify-between px-5"> 
                <div className=" col-span-1">
                    
                    <h3 className="text-md md:text-lg lg:text-2xl font-semibold text-white/90 mb-1">
                    {subtitle}
                </h3>
                
                <p className="text-sm md:text-md text-white/80 max-w-md leading-relaxed">
                    {description}
                </p>
                </div>
       
        
        <div className="flex justify-between items-end col-span-2">
          <button className="bg-white text-black px-5 py-3 rounded-full font-semibold hover:bg-white/90 transition-colors duration-300 text-xs md:text-sm">
            Try {title}
          </button>
         </div>

           </div>

           </div>
        </div>
      </div>
      
    </div>
  </div>
);

interface DotIndicatorProps {
  total: number;
  current: number;
  onClick: (index: number) => void;
}

export const DotIndicator = ({
  total,
  current,
  onClick,
}: DotIndicatorProps) => (
  <div className="flex justify-center space-x-2">
    {Array.from({ length: total }).map((_, index) => (
      <button
        key={index}
        onClick={() => onClick(index)}
        className={`w-2 h-2 rounded-full transition-all duration-300 ${
          current === index
            ? "bg-gray-900 dark:bg-white scale-125"
            : "bg-gray-400 dark:bg-white/30 hover:bg-gray-500 dark:hover:bg-white/50"
        }`}
        aria-label={`Go to slide ${index + 1}`}
      />
    ))}
  </div>
);

interface NavButtonProps {
  direction: "prev" | "next";
  onClick: () => void;
  className?: string;
}

export const NavButton = ({
  direction,
  onClick,
  className,
}: NavButtonProps) => (
  <button
    onClick={onClick}
    className={`z-20 bg-gray-200 dark:bg-white/10 backdrop-blur-sm hover:bg-gray-300 dark:hover:bg-white/20 text-gray-800 dark:text-white p-2 rounded-full transition-all duration-300 group ${className ?? ""}`}
    aria-label={`${direction === "prev" ? "Previous" : "Next"} slide`}
  >
    {direction === "prev" ? (
      <CaretLeft className="group-hover:scale-110 transition-transform" />
    ) : (
      <CaretRight className="group-hover:scale-110 transition-transform" />
    )}
  </button>
);