import { useState } from "react";
import axios from "axios";
import { ShieldCheck } from "lucide-react";
import SpyForm from "./components/SpyForm";
import Dashboard from "./components/Dashboard";
import MatrixLoader from "./components/MatrixLoader";

// Ensure this matches your FastAPI URL
const API_URL = "http://localhost:8000/run-spy";

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const handleSpyRun = async (formData) => {
    setLoading(true);
    setError("");
    setData(null);

    try {
      const response = await axios.post(API_URL, formData);
      setData(response.data);
    } catch (err) {
      console.error(err);
      setError("CONNECTION FAILED: Target refused connection or backend is offline.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-10 relative">
      {/* Background Grid Effect */}
      <div className="fixed inset-0 z-[-1] opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#003b00 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
      </div>

      <header className="w-full max-w-6xl flex justify-between items-end border-b border-cyber-dim pb-6 mb-12">
        <div>
          <h1 className="text-5xl font-bold tracking-tighter text-white">SPY<span className="text-cyber-green">AGENT</span></h1>
          <p className="text-sm text-cyber-green/60 mt-2 tracking-[0.2em]">INTELLIGENCE GATHERING FRAMEWORK v2.0</p>
        </div>
        <ShieldCheck className="w-10 h-10 text-cyber-green opacity-80" />
      </header>

      {/* Main Content Area */}
      {!data && !loading && (
        <div className="flex flex-col items-center justify-center flex-1 w-full">
           <SpyForm onSubmit={handleSpyRun} isLoading={loading} />
           {error && (
             <div className="mt-8 p-4 border border-red-900 bg-red-900/20 text-red-500 rounded">
               {error}
             </div>
           )}
        </div>
      )}

      {loading && (
        <div className="w-full max-w-2xl mt-20">
          <MatrixLoader />
        </div>
      )}

      {data && !loading && (
        <>
          <Dashboard data={data} />
          <button 
            onClick={() => setData(null)}
            className="mt-12 text-cyber-green/50 hover:text-cyber-green underline text-sm tracking-widest"
          >
            START NEW OPERATION
          </button>
        </>
      )}
    </div>
  );
}

export default App;