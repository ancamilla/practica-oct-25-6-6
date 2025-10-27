// LandingView.jsx
import { FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa6';
import FAQPageComponet from '../../components/landing/FAQPageComponet.jsx';
import FirstPageComponent from '../../components/landing/FirstPageComponent.jsx';
import FooterPageComponent from '../../components/landing/FooterPageComponent.jsx';
import SecondPageComponent from '../../components/landing/SecondPageComponent.jsx';
import ThirdPageComponent from '../../components/landing/ThirdPageComponent.jsx';
import { MdOutlineEmail } from 'react-icons/md';

function LandingView() {
  return (
    <div className="flex flex-col max-w-hidden overflow-x-hidden">
      <FirstPageComponent />

      <SecondPageComponent />

      <ThirdPageComponent />
      <div className="w-full py-8 px-14 md:px-0 bg-[#fd6608]">
        <h2 className="text-center text-2xl text-white font-bold pb-8">Nuestras Redes Sociales</h2>
        <div className="w-full h-full justify-center grid grid-cols-2  md:flex md:items-center md:gap-[6rem]">
          <a
            href="https://www.instagram.com/creatimatch.cl"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center md:block"
          >
            <FaInstagram size={30} color="white" className="hidden md:block cursor-pointer" />
            <FaInstagram size={40} color="white" className="block md:hidden cursor-pointer" />
          </a>
          <a href="mailto:creatimatch@gmail.com" className="flex justify-center md:block">
            <MdOutlineEmail size={30} color="white" className="hidden md:block cursor-pointer" />
            <MdOutlineEmail size={40} color="white" className="block md:hidden cursor-pointer" />
          </a>
          <a
            href="https://www.linkedin.com/company/creatimatch-s-p-a/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center md:block  pt-12 md:pt-0"
          >
            <FaLinkedin size={30} color="white" className="hidden md:block cursor-pointer" />
            <FaLinkedin size={40} color="white" className="block md:hidden cursor-pointer" />
          </a>
          <a
            href="https://wa.me/56944718366"
            target="_blank"
            rel="noopener noreferrer"
            className="flex justify-center md:block pt-12 md:pt-0"
          >
            <FaWhatsapp size={30} color="white" className="hidden md:block cursor-pointer" />
            <FaWhatsapp size={40} color="white" className="block md:hidden cursor-pointer" />
          </a>
        </div>
      </div>

      <FAQPageComponet />

      <FooterPageComponent />
    </div>
  );
}

export default LandingView;
