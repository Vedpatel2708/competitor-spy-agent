import { motion } from "framer-motion";
import { AlertTriangle, TrendingUp, DollarSign, Megaphone } from "lucide-react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const Dashboard = ({ data }) => {
  if (!data) return null;

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full max-w-6xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
    >
      {/* Executive Summary - Full Width */}
      <motion.div variants={item} className="md:col-span-3 bg-cyber-dark/80 border border-cyber-green/30 p-6 rounded-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-2 h-full bg-cyber-green"></div>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <AlertTriangle className="text-yellow-500" /> EXECUTIVE SUMMARY
        </h2>
        <p className="text-gray-300 leading-relaxed text-lg">{data.executive_summary}</p>
      </motion.div>

      {/* Feature Analysis */}
      <motion.div variants={item} className="bg-black/50 border border-cyber-dim p-6 rounded-lg hover:border-cyber-green/50 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-cyber-green font-bold flex items-center gap-2"><TrendingUp size={18}/> FEATURES</h3>
          <span className="text-3xl font-bold">{data.feature_analysis?.score || 0}</span>
        </div>
        <p className="text-sm text-gray-400 mb-4 h-20 overflow-y-auto custom-scrollbar">
          {data.feature_analysis?.details}
        </p>
      </motion.div>

      {/* Pricing Analysis */}
      <motion.div variants={item} className="bg-black/50 border border-cyber-dim p-6 rounded-lg hover:border-cyber-green/50 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-cyber-green font-bold flex items-center gap-2"><DollarSign size={18}/> PRICING</h3>
          <span className="text-3xl font-bold">{data.pricing_analysis?.score || 0}</span>
        </div>
        <p className="text-sm text-gray-400 mb-4 h-20 overflow-y-auto custom-scrollbar">
          {data.pricing_analysis?.details}
        </p>
      </motion.div>

      {/* Marketing Analysis */}
      <motion.div variants={item} className="bg-black/50 border border-cyber-dim p-6 rounded-lg hover:border-cyber-green/50 transition-colors">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-cyber-green font-bold flex items-center gap-2"><Megaphone size={18}/> BRAND</h3>
          <span className="text-3xl font-bold">{data.marketing_analysis?.score || 0}</span>
        </div>
        <p className="text-sm text-gray-400 mb-4 h-20 overflow-y-auto custom-scrollbar">
          {data.marketing_analysis?.details}
        </p>
      </motion.div>

      {/* Recommendations - Full Width */}
      <motion.div variants={item} className="md:col-span-3 mt-6">
        <h3 className="text-xl font-bold mb-4 text-cyber-green tracking-widest">TACTICAL RECOMMENDATIONS</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.recommendations?.map((rec, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(0, 255, 65, 0.05)" }}
              className="p-4 border border-cyber-dim rounded flex items-start gap-3 bg-cyber-dark/30"
            >
              <span className="text-cyber-green font-bold">0{index + 1}</span>
              <p className="text-gray-300 text-sm">{rec}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

    </motion.div>
  );
};

export default Dashboard;