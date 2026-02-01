import { MapPin, Mail } from 'lucide-react';

const TopHeader = () => {
  return (
    <div className="sticky top-0 z-50 px-6 py-2 md:py-4 bg-[#0a472e] text-white text-xs md:text-sm font-nunito">
      <div className="md:max-w-9/10 mx-auto flex flex-col md:flex-row md:justify-between gap-2 md:gap-0">
        <div className="flex flex-wrap justify-center md:justify-start items-center gap-2">
          <div className="flex items-center gap-2">
            <MapPin size={18} color={'#80B500'} />
            <span>254 Lillian, Holbrook</span>
          </div>
          <span className="opacity-60 hidden md:block">|</span>
          <div className="flex items-center gap-2">
            <Mail size={18} color={'#80B500'} />
            <span>info@santizex-site.com</span>
          </div>
        </div>

        <div className="flex justify-center md:justify-start items-center gap-4">
          <div className="flex items-center gap-2">
            <a href="#facebook">facebook</a>
            <span>-</span>
            <a href="#facebook">behance</a>
            <span>-</span>
            <a href="#facebook">interest</a>
          </div>
          <div className="flex items-center gap-2">
            <span className="opacity-60">|</span>
            <img src="language.png" />
            <a href="#language" className="text-white">
              EN
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader
