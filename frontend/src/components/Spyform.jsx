import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Globe } from "lucide-react";

const SpyForm = ({ onSubmit, isLoading }) => {
  const [target, setTarget] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (target) onSubmit({ target_company: target, target_url: url });
  };

  return (
    <motion.form 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onSubmit={handleSubmit}
      className="w-full max-w-2xl bg-cyber-dark/80 backdrop-blur-md border border-cyber-dim p-8 rounded-xl shadow-[0_0_30px_rgba(0,255,65,0.1)]"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs text-cyber-green/70 tracking-widest">TARGET IDENTIFIER</label>
          <div className="relative group">
            <Search className="absolute left-3 top-3 w-5 h-5 text-cyber-green/50 group-hover:text-cyber-green transition-colors" />
            <input 
              type="text" 
              placeholder="e.g. Shopify"
              className="w-full bg-black border border-cyber-dim rounded-md py-3 pl-10 text-white focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.2)] transition-all"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs text-cyber-green/70 tracking-widest">TARGET URL</label>
          <div className="relative group">
            <Globe className="absolute left-3 top-3 w-5 h-5 text-cyber-green/50 group-hover:text-cyber-green transition-colors" />
            <input 
              type="text" 
              placeholder="e.g. https://shopify.com"
              className="w-full bg-black border border-cyber-dim rounded-md py-3 pl-10 text-white focus:border-cyber-green focus:outline-none focus:shadow-[0_0_10px_rgba(0,255,65,0.2)] transition-all"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        disabled={isLoading}
        className={`mt-8 w-full py-4 rounded font-bold tracking-widest border transition-all ${
          isLoading 
            ? "bg-gray-800 border-gray-700 text-gray-500 cursor-not-allowed" 
            : "bg-cyber-green/10 border-cyber-green text-cyber-green hover:bg-cyber-green hover:text-black shadow-[0_0_15px_rgba(0,255,65,0.2)]"
        }`}
      >
        {isLoading ? "PROCESSING..." : "INITIATE SURVEILLANCE"}
      </motion.button>
    </motion.form>
  );
};

export default SpyForm;