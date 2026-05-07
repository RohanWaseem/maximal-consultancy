import { motion } from "framer-motion";

const ScrollAnimation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }} // Animation sirf ek baar trigger hoga
    >
      <h2>Scroll to reveal me!</h2>
    </motion.div>
  );
};

export default ScrollAnimation;




import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const items = ["First", "Second", "Third", "Fourth", "Fifth"];

const forth = () => {
  const [scrollY, setScrollY] = useState(0);
  const [itemOrder, setItemOrder] = useState(items);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll event listener
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Rotate items on scroll down or up
  useEffect(() => {
    if (scrollY > lastScrollY) {
      // Scroll down: move first item to the end
      const newOrder = [...itemOrder];
      const firstItem = newOrder.shift();
      newOrder.push(firstItem);
      setItemOrder(newOrder);
    } else if (scrollY < lastScrollY) {
      // Scroll up: move last item to the start
      const newOrder = [...itemOrder];
      const lastItem = newOrder.pop();
      newOrder.unshift(lastItem);
      setItemOrder(newOrder);
    }
    setLastScrollY(scrollY);
  }, [scrollY]);

  return (
    <div className="flex gap-10 p-10 justify-center items-center min-h-screen">
      {itemOrder.map((item, index) => (
        <motion.div
          key={index}
          className="w-36 h-36 rounded-lg shadow-lg bg-blue-500 text-white flex items-center justify-center"
          initial={{ opacity: 0, x: scrollY > lastScrollY ? -100 : 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: scrollY > lastScrollY ? 100 : -100 }}
          transition={{ duration: 0.5 }}
        >
          {item}
        </motion.div>
      ))}
    </div>
  );
};

export default forth;

// 🟢 Ab items scroll down karne pe **left to right** aur scroll up karne pe **right to left** move karenge!
// Smooth sliding effect ke sath! 🚀
// Aur tweak chahiye ho toh mujhe bata dijiye! ✌️
