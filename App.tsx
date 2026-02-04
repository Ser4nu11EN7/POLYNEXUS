import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { WhaleTracker } from './components/WhaleTracker';
import { SentimentRadar } from './components/SentimentRadar';
import { useWallet } from './hooks/useWallet';

export default function App() {
  const [activeTab, setActiveTab] = useState('tracker');
  const wallet = useWallet();

  return (
    <div className="flex h-screen w-full bg-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 circuit-bg pointer-events-none z-0"></div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-gray-100 to-transparent rounded-full blur-[100px] pointer-events-none"></div>

      {/* Main Layout */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative z-10 bg-white/50">
        <Header activeTab={activeTab} wallet={wallet} />
        <div className="flex-1 overflow-y-scroll scrollbar-stable p-4 md:p-8">
            {activeTab === 'tracker' && <WhaleTracker walletAddress={wallet.address} />}
            {activeTab === 'radar' && <SentimentRadar walletAddress={wallet.address} />}
            {activeTab !== 'tracker' && activeTab !== 'radar' && (
                <div className="flex items-center justify-center h-full text-gray-400 font-mono tracking-widest uppercase flex-col gap-4">
                    <div className="w-16 h-16 border border-gray-300 rounded-full flex items-center justify-center border-dashed animate-spin-slow">
                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    </div>
                    <span>模块开发中 // MODULE_UNDER_CONSTRUCTION</span>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
