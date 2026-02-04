import { useState, useEffect } from "react";

function Ads() {
    const adImages = [
        "/reklam.png", 
        "/reklam2.png", 
        "/reklam3.png"  
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => 
                prevIndex === adImages.length - 1 ? 0 : prevIndex + 1
            );
        }, 5000);
        return () => clearInterval(interval);
    }, [adImages.length]);

    return (
        <div className="ads-slider-container">
            <div className="ad-slide">
                <img 
                    src={adImages[currentIndex]} 
                    alt={`Advertisement ${currentIndex + 1}`} 
                    className="ad-image"
                />
                <div className="ad-badge">AD</div>
            </div>
        </div>
    );
}

export default Ads;