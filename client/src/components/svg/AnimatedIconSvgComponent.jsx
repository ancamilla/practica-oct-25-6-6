import { useState } from 'react';
import Lottie from 'lottie-react';

import chatAnimation from '../../../public/assets/jsons/chat.json';
import Firecracker from '../../../public/assets/jsons/Firecracker.json';
import reviewAnimation from '../../../public/assets/jsons/review.json';
import workAnimation from '../../../public/assets/jsons/WorkEthic.json';
import checklist from '../../../public/assets/jsons/checklist.json';

const AnimatedIconSvgComponent = ({ icon = 'chat', loop = false, large = false }) => {
  const animations = {
    chat: chatAnimation,
    review: reviewAnimation,
    work: workAnimation,
    firework: Firecracker,
    checklist: checklist
  };

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${large ? 'w-32 h-32' : ' w-24 h-24'}`}
    >
      <Lottie animationData={animations[icon]} autoplay={true} loop={isHovered || loop} />
    </div>
  );
};

export default AnimatedIconSvgComponent;
