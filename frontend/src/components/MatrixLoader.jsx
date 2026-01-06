import { motion } from "framer-motion";

const MatrixLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64 space-y-8 relative overflow-hidden p-10 border border-cyber-dim bg-cyber-dark/50 rounded-lg">
      {/* Scanning Line Animation */}
      <motion.div 
        className="absolute w-full h-1 bg-cyber-green shadow-[0_0_20px_#00ff41]"
        animate={{ top: ["0%", "100%"], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      />
      
      <div className="flex space-x-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-4 h-4 bg-cyber-green"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
      
      <motion.p 
        className="text-cyber-green tracking-widest text-sm"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        INFILTRATING COMPETITOR SYSTEMS...
      </motion.p>
    </div>
  );
};

export default MatrixLoader;