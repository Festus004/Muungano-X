// src/data/assistant.js

export const assistantMeta = {
  name: 'MUUNGANO AI',
  subtitle: 'Msaidizi Wako wa Elimu ya Uraia',
  userName: 'Festo',
};

export const assistantSuggestions = [
  { id: 'explain-union', label: 'Fafanua Muungano 🇹🇿', query: 'Fafanua Muungano wa 1964' },
  { id: 'continue-lesson', label: 'Endelea na somo la leo 📚', query: 'Endelea na somo la leo' },
  { id: 'recommend-mission', label: 'Nipendekezee misheni ijayo 🎯', query: 'Nipendekezee misheni ijayo' },
  { id: 'test-knowledge', label: 'Pima maarifa yangu 🧠', query: 'Pima maarifa yangu' },
  { id: 'constitution-basics', label: 'Misingi ya Katiba 📜', query: 'Niambie kuhusu Misingi ya Katiba' },
  { id: 'citizens-rights', label: 'Haki za Mwananchi 🤝', query: 'Haki za Mwananchi ni zipi?' },
  { id: 'government-structure', label: 'Muundo wa Serikali 🏛️', query: 'Eleza Muundo wa Serikali' },
  { id: 'tanzania-history', label: 'Historia ya Tanzania 👑', query: 'Historia ya Tanzania na Muungano' },
];

export const recentConversations = [
  { id: 'c1', topic: 'Tunu za Muungano', detail: 'Ulizongazia malengo ya muungano na faida zake.', time: 'Masaa 2 yaliyopita' },
  { id: 'c2', topic: 'Pitia Katiba', detail: 'Ulijifunza kuhusu haki na wajibu wa raia.', time: 'Jana' },
  { id: 'c3', topic: 'Njia ya Uongozi', detail: 'Uliangalia sifa za viongozi waasisi wa Muungano.', time: 'Siku 2 zilizopita' },
];

export const followUpSuggestions = [
  'Je, nawezaje kuelimisha wengine kuhusu uraia?',
  'Nini nafasi ya vijana katika kuulinda Muungano?',
  'Katiba inalindaje muundo wa Serikali Mbili?',
  'Nipe chemsha bongo ya haraka ya kihistoria!',
];

export const recommendedMissions = [
  { id: 'd2', title: 'Simulizi za Washindi', subtitle: 'Imarisha uelewa wako wa kihistoria na jamii yako.' },
  { id: 'w1', title: 'Uamsho wa Kizalendo', subtitle: 'Panga mikakati ya kushirikiana na vijana wenzako kiusalama.' },
  { id: 's1', title: 'Uongozi wa Kijamii', subtitle: 'Kuza mbinu zako za uongozi ndani ya Jamhuri ya Muungano.' },
];

export const dailyCivicFact = {
  title: 'Ukweli wa Kiraia wa Leo 💡',
  detail: 'Hati ya Muungano (Articles of Union) ilisainiwa na Mwalimu Julius K. Nyerere na Sheikh Abeid A. Karume mnamo Aprili 22, 1964, na kuridhiwa rasmi Aprili 26, 1964.',
};

export const welcomeCard = {
  title: 'Karibu kwenye MUUNGANO AI',
  subtitle: 'Msaidizi wako wa kidijitali yuko tayari kukusaidia kuchunguza tunu za Muungano, haki za kikatiba, na mifumo ya uraia inayojenga nchi yetu.',
  action: 'Gusa maoni au swali lolote hapa chini ili kuanza mazungumzo yetu ya kwanza.',
};

const assistantResponses = [
  {
    keywords: ['union', 'muungano', 'mission', 'misheni'],
    reply:
      '### Muungano wa Tanganyika na Zanzibar (1964)\n\nMuungano wetu ni mfano wa kipekee duniani wa umoja wa dhati. Ulizaliwa rasmi **Aprili 26, 1964** ili kuunganisha nguvu, kulinda usalama wa mataifa yote mawili, na kukuza undugu wa kihistoria kati ya watu wa Bara na Visiwani.\n\nMisingi yake mikuu ni amani, mضikamano, na maendeleo ya pamoja chini ya mfumo wa **Serikali Mbili**.',
  },
  {
    keywords: ['constitution', 'katiba', 'rights', 'haki', 'duties', 'wajibu'],
    reply:
      '### Misingi ya Katiba na Haki Zako\n\nKatiba ndio sheria mama ya Jamhuri ya Muungano wa Tanzania. Inasimamia:\n1. **Haki za Msingi:** Uhuru wa kujieleza, haki ya kuishi, na usawa mbele ya sheria.\n2. **Wajibu wako:** Kulinda mali za umma, kuheshimu sheria, na kuchangia maendeleo kupitia ulipaji kodi kizalendo.',
  },
  {
    keywords: ['citizen', 'mwananchi', 'citizenship', 'uraia'],
    reply:
      '### Uraia na Uzalendo wa Kweli\n\nUraia sio tu kuwa na kitambulisho; ni ushiriki wako hai katika kuijenga Tanzania. Mzalendo wa kweli anajivunia utambulisho wake, anasoma historia yake, anajua haki zake, na anatimiza majukumu yake ya kila siku kwa jamii.',
  },
  {
    keywords: ['government', 'serikali', 'structure', 'muundo'],
    reply:
      '### Muundo wa Serikali Yetu\n\nTanzania inafuata muundo wa **Serikali Mbili**: Serikali ya Jamhuri ya Muungano wa Tanzania (inayoshughulikia mambo ya Muungano na yasi ya Muungano kwa Bara) na Serikali ya Mapinduzi ya Zanzibar (inayoshughulikia mambo yasi ya Muungano kwa Zanzibar).',
  },
  {
    keywords: ['national symbols', 'symbols', 'alama', 'nembo'],
    reply:
      '### Alama za Kitaifa za Fahari\n\nAlama zetu kama **Bendera ya Taifa**, **Nembo ya nchi (Coat of Arms)**, na **Wimbo wa Taifa** zinabeba utambulisho wetu. Rangi ya Kijani (maliasili), Nyeusi (watu), Njano (madini), na Bluu (maji) zinatukumbusha utajiri na umoja wetu kila siku.',
  },
  {
    keywords: ['leadership', 'uongozi', 'viongozi'],
    reply:
      '### Urithi wa Uongozi Bora\n\nUongozi katika elimu ya uraia unamaanisha utumishi, uaminifu, na uadilifu. Waasisi wetu, **Mwalimu Nyerere** na **Sheikh Karume**, walituachia mfano mkuu wa kuweka maslahi ya taifa na wananchi mbele ya maslahi binafsi.',
  },
  {
    keywords: ['history', 'historia', 'tanzania'],
    reply:
      '### Historia Inayoshika Moyo\n\nHistoria ya Tanzania imejaa harakati za ukombozi, amani, na mضikamano. Kujifunza historia yetu kupitia **MUUNGANO X** kunakupa mwanga wa wapi tumetoka ili kulinda tunu zetu kwa ajili ya vizazi vijavyo.',
  },
  {
    keywords: ['voting', 'kura', 'uchaguzi'],
    reply:
      '### Nguvu ya Kura Yako\n\nPiga kura ni haki na wajibu mkubwa wa kidemokrasia. Inakupa sauti ya kuchagua viongozi wanaoakisi vipaumbele vya maendeleo ya jamii yako na kuulinda Muungano wetu kwa uadilifu.',
  }
];

const fallbackReply =
  'Naweza kukusaidia kuchunguza misheni za Muungano, haki za kikatiba, muundo wa serikali, na uongozi bora. Jaribu kuuliza kuhusu: "Misingi ya Katiba", "Historia ya Muungano", au "Haki zangu ni zipi?".';

export function getMockResponse(message) {
  const normalized = message.toLowerCase();
  const match = assistantResponses.find((item) =>
    item.keywords.some((keyword) => normalized.includes(keyword)),
  );

  return match ? match.reply : fallbackReply;
}

export async function fetchAssistantReply(message) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getMockResponse(message));
    }, 950);
  });
}