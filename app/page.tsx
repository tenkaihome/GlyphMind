

"use client";
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Search, MapPin, Globe, Server, Crosshair, LocateFixed, Coffee, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const MapComponent = dynamic(() => import('@/components/MapComponent'), { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center animate-pulse">Loading Map...</div> });

interface IPData { ip: string; city: string; region: string; country_name: string; latitude: number; longitude: number; org: string; asn: string; error?: boolean; reason?: string; }
export default function Home() {
  const [ipData, setIpData] = useState<IPData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const fetchIPInfo = async (ip: string = "") => {
    setLoading(true); setErrorMsg("");
    try {
      const url = ip ? `/api/ip?ip=${ip}` : '/api/ip';
      const response = await fetch(url);
      const data = await response.json();
      if (data.error) { setErrorMsg(data.reason || "Target not found."); setIpData(null); } 
      else { setIpData(data); }
    } catch (err) { setErrorMsg("Network anomaly."); } 
    finally { setLoading(false); }
  };
  useEffect(() => { fetchIPInfo(); }, []);
  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); if (searchQuery.trim()) fetchIPInfo(searchQuery.trim()); else fetchIPInfo(); };

  return (
    <main className="min-h-screen relative overflow-hidden bg-[#100014] text-amber-500 font-serif flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 pointer-events-none bg-[url('https://transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
      {isDonateModalOpen && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
    <div className="bg-slate-900 border border-amber-500/50 rounded-3xl p-6 shadow-2xl relative max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
      <button onClick={() => setIsDonateModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1 rounded-full"><X className="w-5 h-5" /></button>
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 bg-[#ffdd00]/10 rounded-full flex items-center justify-center mb-4"><Coffee className="w-7 h-7 text-[#ffdd00]" /></div>
        <h3 className="text-2xl font-black text-white mb-2">Buy me a coffee</h3>
        <p className="text-sm text-slate-400 mb-6 font-medium">Support the project and keep the geospatial data flowing.</p>
        <div className="p-3 bg-white rounded-2xl mb-6 shadow-[0_0_20px_rgba(255,221,0,0.15)] flex flex-col items-center gap-2">
          <Image unoptimized src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://buymeacoffee.com/trong" alt="Donate" width={200} height={200} className="rounded-xl" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Scan to support</span>
        </div>
        <a href="https://buymeacoffee.com/trong" target="_blank" rel="noreferrer" className="w-full py-4 bg-[#ffdd00] hover:bg-[#ffc800] text-black font-extrabold rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
          buymeacoffee.com/trong <ExternalLink className="w-4 h-4 text-black/80" />
        </a>
      </div>
    </div>
  </div>
)}
      <div className="w-full absolute inset-0 z-0 opacity-40 mix-blend-screen">
        {ipData && ipData.latitude && <MapComponent lat={ipData.latitude} lng={ipData.longitude} mapUrl="dark_all"/>}
      </div>

      <div className="z-10 bg-black/60 backdrop-blur-md border border-amber-500/30 p-10 rounded-full w-[600px] h-[600px] flex flex-col items-center justify-center relative shadow-[0_0_100px_rgba(245,158,11,0.15)] max-w-full">
        <div className="absolute top-0 right-10"><button onClick={()=>setIsDonateModalOpen(true)} className="bg-amber-500/20 p-4 rounded-full text-amber-400 hover:bg-amber-500/40 transition border border-amber-500/30"><Coffee className="w-6 h-6"/></button></div>
        
        <Image src="/logo.png" alt="L" width={80} height={80} className="rounded-full mb-6 shadow-[0_0_30px_rgba(245,158,11,0.8)] border border-amber-400" />
        <h1 className="text-4xl font-black mb-8 tracking-widest text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-700">GLYPHMIND</h1>
        
        {loading ? <p className="animate-pulse">Divining coordinates...</p> : ipData ? (
          <div className="text-center w-full max-w-xs space-y-4">
            <div className="border-b border-amber-500/30 pb-4 mb-4"><p className="text-xs tracking-[0.3em] opacity-60">TARGET</p><p className="text-3xl text-amber-100">{ipData.ip}</p></div>
            <div><p className="text-xs tracking-[0.3em] opacity-60">REALM</p><p className="text-xl">{ipData.city}, {ipData.country_name}</p></div>
            <div><p className="text-xs tracking-[0.3em] opacity-60">SIGIL COORDS</p><p className="text-lg opacity-80">{ipData.latitude}, {ipData.longitude}</p></div>
          </div>
        ) : null}

        <form onSubmit={handleSearch} className="absolute -bottom-8 w-[80%] flex items-center bg-[#100014] border-2 border-amber-500/50 rounded-full overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.4)]">
          <input type="text" className="flex-1 bg-transparent py-4 pl-8 outline-none text-amber-200 text-center text-xl tracking-widest" placeholder="Scry an IP..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} />
          <button type="submit" className="bg-amber-800 hover:bg-amber-600 text-amber-100 py-4 px-8 font-bold tracking-widest transition-colors">SCRY</button>
        </form>
      </div>
    </main>
  );
}