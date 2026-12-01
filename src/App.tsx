/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { EnergyCalculator } from './components/EnergyCalculator';
import { EnergyChatbot } from './components/EnergyChatbot';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { ImpactProofSection } from './components/ImpactProofSection';
import { Navbar } from './components/Navbar';
import { PillarsSection } from './components/PillarsSection';
import { PledgeSection } from './components/PledgeSection';

export default function App() {
  const [pledgeCount, setPledgeCount] = useState<number>(48214);
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(null);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleAskChatbot = useCallback((prompt: string) => {
    setPendingChatPrompt(prompt);
    setChatOpen(true);
  }, []);

  const handleConsumePendingPrompt = useCallback(() => {
    setPendingChatPrompt(null);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8F5] text-[#14221B]">
      <Navbar onNavigatePledge={() => scrollToSection('ikrar')} />

      <main className="flex-1">
        <HeroSection
          onStartPledge={() => scrollToSection('ikrar')}
          onOpenCalculator={() => scrollToSection('kalkulator')}
          pledgeCount={pledgeCount}
        />

        <PillarsSection onAskChatbot={handleAskChatbot} />

        <EnergyCalculator onConsultChatbot={handleAskChatbot} />

        <ImpactProofSection />

        <PledgeSection
          pledgeCount={pledgeCount}
          onPledgeSubmitted={() => setPledgeCount((prev) => prev + 1)}
        />
      </main>

      <Footer onOpenChatbot={() => setChatOpen(true)} />

      <EnergyChatbot
        isOpen={chatOpen}
        onOpenChange={setChatOpen}
        pendingPrompt={pendingChatPrompt}
        onConsumePendingPrompt={handleConsumePendingPrompt}
      />
    </div>
  );
}
