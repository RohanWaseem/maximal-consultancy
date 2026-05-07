



import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import img1 from "../assets/call.png";
 import img2 from "../assets/call.png";
 import img3 from "../assets/call.png";
 import img4 from "../assets/call.png";
 import img5 from "../assets/bakkery1.avif";

const items = [img1, img2, img3, img4, img5];

const forth = () => {
  const [itemOrder, setItemOrder] = useState(items);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Scroll listener without debounce
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY) {
        // Scroll down: move first item to the end
        const newOrder = [...itemOrder];
        const firstItem = newOrder.shift();
        newOrder.push(firstItem);
        setItemOrder(newOrder);
      } else if (currentScrollY < lastScrollY) {
        // Scroll up: move last item to the start
        const newOrder = [...itemOrder];
        const lastItem = newOrder.pop();
        newOrder.unshift(lastItem);
        setItemOrder(newOrder);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY, itemOrder]);

  return (
    <div className="flex gap-10  justify-center items-center min-h-screen relative bottom-50 ">
      {itemOrder.map((item, index) => (
        <motion.img
          key={index}
          src={item}
          alt={`Image ${index + 1}`}
          className="w-36 h-36 rounded-lg shadow-lg"
          initial={{ opacity: 0, x: lastScrollY > window.scrollY ? -100 : 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 2 }} // Faster transition
        />
      ))}
    </div>
  );
};

export default forth;

