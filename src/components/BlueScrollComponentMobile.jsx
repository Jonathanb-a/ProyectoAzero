import { motion, useScroll, useTransform } from "framer-motion";

const BlueScrollComponentMobile = ({ text }) => {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 1000], [0, -1500]);

  const elements = () => Array.from({ length: 60 }, () => text);

  return (
    <div className="w-full h-auto overflow-hidden md:hidden">
      <div className="w-max min-w-full h-[48px]">
        <div className="w-full h-full bg-[#0B132B] border-y border-[#1c2c4d] px-4 py-[2px]">
          <motion.div
            style={{ x, transform: "translateY(4px)" }}
            className="flex items-center gap-6 whitespace-nowrap w-max"
          >
            {elements().map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Group_c84cug.png"
                  className="w-6 h-6"
                  alt="globe"
                />
                <img
                  src="https://res.cloudinary.com/dr15aiey9/image/upload/v1751487808/Vector_niee2j.png"
                  className="w-6 h-6"
                  alt="asterisk"
                />
                <div className="h-[40px] w-[120px] flex items-center justify-center">
                  <span className="text-white text-[20px] font-bold uppercase font-orbitron">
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

export default BlueScrollComponentMobile;
