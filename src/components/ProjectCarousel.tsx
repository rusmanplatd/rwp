import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "./ui/carousel";
import { Card } from "./ui/card";
import { ZoomIn, Info } from "lucide-react";

interface ProjectCarouselProps {
  images: string[];
  captions?: string[];
}

const ProjectCarousel: React.FC<ProjectCarouselProps> = ({ images, captions = [] }) => {
  const { t } = useTranslation(['projects']);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [showFullscreen, setShowFullscreen] = useState<number | null>(null);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  // Handle fullscreen view
  const openFullscreen = (index: number) => {
    setShowFullscreen(index);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = () => {
    setShowFullscreen(null);
    document.body.style.overflow = '';
  };

  // If no images are provided, show a placeholder
  if (!images || images.length === 0) {
    return (
      <Card className="overflow-hidden">
        <div className="h-80 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <div className="text-gray-500 dark:text-gray-400">{t('noScreenshots')}</div>
        </div>
      </Card>
    );
  }

  return (
    <>
      <div className="relative">
        <Carousel className="w-full" setApi={setApi}>
          <CarouselContent>
            {images.map((image, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="overflow-hidden group">
                    <div className="h-80 bg-gray-100 dark:bg-gray-800 relative">
                      <img
                        src={image}
                        alt={t('screenshotAlt', { number: index + 1 })}
                        className="w-full h-full object-cover object-center"
                        onError={(e) => {
                          // If image fails to load, show placeholder
                          const target = e.target as HTMLImageElement;
                          target.onerror = null;
                          target.style.display = 'none';
                          target.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                          const placeholder = document.createElement('div');
                          placeholder.className = 'text-gray-500 dark:text-gray-400';
                          placeholder.textContent = t('imageNotAvailable');
                          target.parentElement!.appendChild(placeholder);
                        }}
                      />
                      
                      {/* Zoom button */}
                      <button 
                        onClick={() => openFullscreen(index)}
                        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label={t('zoomImage')}
                      >
                        <ZoomIn size={16} />
                      </button>
                      
                      {/* Caption */}
                      {captions && captions[index] && (
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
                          <div className="flex items-start gap-2">
                            <Info size={16} className="mt-1 flex-shrink-0" />
                            <p className="text-sm">{captions[index]}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
        
        {/* Indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: count }).map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-all ${
                index === current - 1 
                  ? "bg-blue-600 w-4" 
                  : "bg-gray-300 dark:bg-gray-600"
              }`}
              onClick={() => api?.scrollTo(index)}
              aria-label={t('goToSlide', { number: index + 1 })}
            />
          ))}
        </div>
        
        {/* Counter */}
        <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-md">
          {current} / {count}
        </div>
      </div>

      {/* Fullscreen view */}
      {showFullscreen !== null && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={closeFullscreen}
        >
          <button 
            className="absolute top-4 right-4 text-white text-2xl"
            aria-label={t('closeFullscreen')}
          >
            &times;
          </button>
          <img 
            src={images[showFullscreen]} 
            alt={t('screenshotAlt', { number: showFullscreen + 1 })}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          {captions && captions[showFullscreen] && (
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-black/70 text-white p-3 rounded max-w-2xl text-center">
              {captions[showFullscreen]}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default ProjectCarousel; 