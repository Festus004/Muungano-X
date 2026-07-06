// config/AI-Tutor.jsx
import React, { createContext, useContext } from 'react';

// 1. Kutengeneza Context ya AI Tutor
const AITutorContext = createContext();

// 2. Data na Mipangilio Mikuu ya Maarifa (Knowledge Base & Rules)
export const AI_TUTOR_CONFIG = {
  name: "Muungano X Copilot",
  engine: "Gemma Engine Live",
  version: "2.0.0",
  author: "Festo Erick",
  
  // Maelekezo makuu ya jinsi AI inavyotakiwa kujibu (System Instructions)
  systemPrompt: "Wewe ni AI maalum unayeitwa Muungano X Copilot. Jibu maswali ya viongozi na historia ya Tanzania moja kwa moja kwa maandishi, kisha weka mapendekezo ya video chini yake.",

  // Kanzi ya maarifa ya haraka (Local Database) kwa ajili ya majibu ya papo kwa papo
  knowledgeBase: {
    currentLeaders: {
      president: {
        name: "Mheshimiwa Dkt. Samia Suluhu Hassan",
        title: "Rais wa Jamhuri ya Muungano wa Tanzania",
        details: "Alishika nafasi hiyo tanzu tarehe 19 Machi, 2021. Ni Rais wa awamu ya sita (6) na Rais wa kwanza mwanamke nchini Tanzania."
      },
      vicePresident: {
        name: "Mheshimiwa Dkt. Philip Isdor Mpango",
        title: "Makamu wa Rais wa Jamhuri ya Muungano wa Tanzania"
      },
      primeMinister: {
        name: "Mheshimiwa Kassim Majaliwa Majaliwa",
        title: "Waziri Mkuu wa Jamhuri ya Muungano wa Tanzania"
      },
      zanzibarPresident: {
        name: "Mheshimiwa Dkt. Hussein Ali Mwinyi",
        title: "Rais wa Serikali ya Mapinduzi ya Zanzibar (SMZ)"
      }
    },
    historicalEvents: {
      muungano: {
        date: "26 Aprili, 1964",
        founders: "Hayati Mwalimu Julius K. Nyerere na Sheikh Abeid Amani Karume",
        summary: "Muungano thabiti uliounganisha nchi mbili zilizokuwa huru (Tanganyika na Zanzibar) kuwa taifa moja lenye amani."
      },
      uhuruTanganyika: {
        date: "9 Desemba, 1961",
        leader: "Mwalimu Julius Kambarage Nyerere",
        summary: "Siku Tanganyika ilipopata uhuru wake kutoka kwa utawala wa kikoloni wa Waingereza."
      },
      mapinduziZanzibar: {
        date: "12 Januari, 1964",
        leader: "Sheikh Abeid Amani Karume",
        summary: "Mapinduzi Matukufu ya kuondoa utawala wa Sultani visiwani Zanzibar."
      }
    }
  },

  // Orodha rasmi ya video zilizopo Shorts.jsx ambazo AI inaziruhusu kupendekezwa
  availableShorts: [
    { id: "v1", title: "Historia ya Muungano 1964", duration: "4:32" },
    { id: "v2", title: "Uchambuzi wa Hati za Muungano", duration: "6:14" },
    { id: "v3", title: "Umuhimu wa Muungano kwa Vijana", duration: "5:10" }
  ]
};

// 3. Provider Component inayofunganya mradi wako
export function AITutorProvider({ children }) {
  return (
    <AITutorContext.Provider value={AI_TUTOR_CONFIG}>
      {children}
    </AITutorContext.Provider>
  );
}

// 4. Custom Hook kwa ajili ya kutumia kodi hii kwa urahisi popote kwenye kurasa zako
export function useAITutor() {
  const context = useContext(AITutorContext);
  if (!context) {
    // Kama haijafungwa kwenye Provider, inarudisha tu ile config ya kawaida bila kufeli
    return AI_TUTOR_CONFIG;
  }
  return context;
}