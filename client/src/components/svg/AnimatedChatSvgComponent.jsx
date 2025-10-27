import { useState } from 'react';
import Lottie from 'lottie-react';
import animationData from '../../../public/assets/jsons/chat.json';

const AnimatedChatSvgComponent = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-24 h-24"
    >
      <Lottie animationData={animationData} autoplay={true} loop={isHovered}/>
    </div>
  );
};

export default AnimatedChatSvgComponent;
