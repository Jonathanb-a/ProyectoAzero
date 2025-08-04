import { motion, useScroll, useTransform } from "framer-motion";

const WhiteScrollComponent = ({ text }) => {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 1000], [0, -1500]);

  const elements = () => Array.from({ length: 60 }, () => text);

  return (
    <div className="w-full h-auto overflow-hidden">
      <div className="w-max min-w-full h-[75px] sm:h-[65px] md:h-[75px]">
        <div className="w-full h-full bg-white border-y border-[#e5e5e5] px-6 py-2 sm:py-1 md:py-2">
          <motion.div
            style={{ x, transform: "translateY(6px)" }}
            className="flex items-center gap-16 sm:gap-10 whitespace-nowrap w-max"
          >
            {elements().map((item, index) => (
              <div key={index} className="flex items-center gap-6 sm:gap-4">
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Group2_fzmvbe.png"
                  className="w-12 h-12 sm:w-8 sm:h-8"
                  alt="globe"
                />
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Vector2_e5sgbq.png"
                  className="w-12 h-12 sm:w-8 sm:h-8"
                  alt="asterisk"
                />
                <div className="h-[70px] w-[240px] sm:h-[52px] sm:w-[150px] flex items-center justify-center">
                  <span className="text-[#0B132B] text-[64px] sm:text-[32px] font-bold uppercase font-orbitron">
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhiteScrollComponent;
