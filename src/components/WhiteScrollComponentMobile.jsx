import { motion, useScroll, useTransform } from "framer-motion";

const WhiteScrollComponentMobile = ({ text }) => {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 1000], [0, -1500]);

  const elements = () => Array.from({ length: 60 }, () => text);

  return (
    <div className="w-full h-auto overflow-hidden sm:hidden">
      <div className="w-max min-w-full h-[48px]">
        <div className="w-full h-full bg-white border-y border-[#e5e5e5] px-6 py-[2px]">
          <motion.div
            style={{ x, transform: "translateY(6px)" }}
            className="flex items-center gap-6 whitespace-nowrap w-max"
          >
            {elements().map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Group2_fzmvbe.png"
                  className="w-6 h-6"
                  alt="globe"
                />
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Vector2_e5sgbq.png"
                  className="w-6 h-6"
                  alt="asterisk"
                />
                <div className="h-[40px] w-[120px] flex items-center justify-center">
                  <span className="text-[#0B132B] text-[20px] font-bold uppercase font-orbitron">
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

export default WhiteScrollComponentMobile;
