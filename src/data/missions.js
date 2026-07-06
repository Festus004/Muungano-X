export const missionCategories = [
  {
    id: 'daily',
    title: 'Daily missions',
    subtitle: 'Short tasks for consistent learning momentum.',
  },
  {
    id: 'weekly',
    title: 'Weekly challenges',
    subtitle: 'Bigger goals with premium reward boosts.',
  },
  {
    id: 'skills',
    title: 'Skills tracks',
    subtitle: 'Deep-dive journeys for mastery and impact.',
  },
];

export const dailyMissions = [
  {
    id: 'd1',
    title: 'Community Intro',
    description: 'Attend the local meet-up and log your first community step.',
    xp: 25,
    duration: '15 min',
    difficulty: 'Easy',
    progress: 0.75,
    status: 'active',
    badge: 'Starter',
    meta: { unlock: 'Complete intro module' },
  },
  {
    id: 'd2',
    title: 'Impact story',
    description: 'Share a short story about a neighborhood improvement idea.',
    xp: 30,
    duration: '12 min',
    difficulty: 'Easy',
    progress: 0.4,
    status: 'active',
    badge: 'Story',
  },
  {
    id: 'd3',
    title: 'Network growth',
    description: 'Invite a new member and review local support resources.',
    xp: 20,
    duration: '10 min',
    difficulty: 'Easy',
    progress: 0.0,
    status: 'locked',
    badge: 'Growth',
    meta: { unlock: 'Complete 2 daily missions' },
  },
];

export const weeklyChallenges = [
  {
    id: 'w1',
    title: 'Neighborhood activation',
    description: 'Organize a mini-event for your block and document the outcomes.',
    xp: 90,
    duration: '2 hrs',
    difficulty: 'Medium',
    progress: 0.35,
    status: 'active',
    badge: 'Challenge',
    meta: { unlock: 'Finish daily focus mission' },
  },
  {
    id: 'w2',
    title: 'Learning sprint',
    description: 'Complete the interactive skills module and earn extra XP.',
    xp: 80,
    duration: '1 hr',
    difficulty: 'Medium',
    progress: 0.0,
    status: 'locked',
    badge: 'Sprint',
    meta: { unlock: 'Reach 70% weekly progress' },
  },
];

export const skillMissions = [
  {
    id: 's1',
    title: 'Community leadership',
    description: 'Complete the leadership track and submit your strategy plan.',
    xp: 120,
    duration: '3 hrs',
    difficulty: 'Hard',
    progress: 0.45,
    status: 'active',
    badge: 'Leadership',
  },
  {
    id: 's2',
    title: 'Sustainable design',
    description: 'Build a prototype idea for an eco-friendly community solution.',
    xp: 110,
    duration: '2.5 hrs',
    difficulty: 'Hard',
    progress: 0.0,
    status: 'locked',
    badge: 'Design',
    meta: { unlock: 'Complete leadership mission' },
  },
];

export const missionOverview = {
  earnedXP: 840,
  completedMissions: 7,
  totalMissions: 12,
  currentStreak: 4,
  progress: 0.63,
  status: 'Your journey is on track — stay focused and unlock more.',
  goalLabel: 'Complete 5 more missions to reach the next tier.',
};

export const lessonContent = {
  d1: {
    video: {
      title: 'Union building essentials',
      duration: '4:20',
      thumbnail: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop',
    },
    story: {
      title: 'Union origins',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1200&auto=format&fit=crop',
      paragraphs: [
        'The Union began as a promise to elevate local voices across regions. Its founders envisioned collaboration, mutual support, and knowledge sharing for every member.',
        'Today, the Union brings communities together through shared challenges and measurable impact. Every mission helps strengthen local networks and grow collective confidence.',
      ],
      progress: 42,
    },
    takeaways: [
      { title: 'Community first', summary: 'Successful missions begin with listening to local needs and building trust.' },
      { title: 'Shared goals', summary: 'Align your effort with the broader Union mission to unlock deeper rewards.' },
    ],
    didYouKnow: [
      { title: 'Rapid growth', detail: 'The Union has supported over 120 neighborhood projects in its first year.' },
      { title: 'Learning loop', detail: 'Every mission adds community data that shapes future educational paths.' },
    ],
    reflection: 'How can your next mission connect your personal skill with a shared community need?',
  },
  d2: {
    video: {
      title: 'Capturing impact stories',
      duration: '3:10',
      thumbnail: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop',
    },
    story: {
      title: 'Story power',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop',
      paragraphs: [
        'Stories are the heartbeat of community work. They help others understand the change you are creating and inspire new ideas.',
        'A well-crafted story can unlock resources, invite participation, and honor the people behind every achievement.',
      ],
      progress: 58,
    },
    takeaways: [
      { title: 'Your voice matters', summary: 'Share outcomes clearly and with emotion to build stronger support.' },
      { title: 'Small actions count', summary: 'Even brief stories create momentum in the Union community.' },
    ],
    didYouKnow: [
      { title: 'Story network', detail: 'Mission stories are shared across 5 regional chapters for broader impact.' },
      { title: 'Daily boost', detail: 'Story submissions increase mission rewards by 10% for everyone.' },
    ],
    reflection: 'What detail from your experience will make your story most memorable?',
  },
  w1: {
    video: {
      title: 'Activating your neighborhood',
      duration: '5:00',
      thumbnail: 'https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop',
    },
    story: {
      title: 'Collective impact',
      image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=1200&auto=format&fit=crop',
      paragraphs: [
        'Activation means turning plans into local momentum. It starts with a few dedicated people and grows by making every participant feel essential.',
        'The Union elevates these activities through shared tools, example playbooks, and reflection questions after each event.',
      ],
      progress: 24,
    },
    takeaways: [
      { title: 'Start small', summary: 'A focused event can deliver more value than an overambitious plan.' },
      { title: 'Invite broadly', summary: 'Diverse participation builds stronger buy-in and shared ownership.' },
    ],
    didYouKnow: [
      { title: 'Community reach', detail: 'Activation missions often triple local volunteer involvement within one month.' },
      { title: 'Toolkits', detail: 'The Union provides planning guides for every mission type.' },
    ],
    reflection: 'What first step will make your activation feel welcoming to neighbors?',
  },
};

export const miniChallenges = {
  d1: {
    title: 'Order the union milestones',
    prompt: 'Arrange these events in the order they occurred in the Union’s founding story.',
    options: ['First meeting, Charter signed, First campaign', 'Charter signed, First campaign, First meeting', 'First campaign, First meeting, Charter signed'],
    answerIndex: 0,
    xpReward: 10,
  },
  d2: {
    title: 'True or false',
    prompt: 'The Union’s stories are only shared within a single region.',
    options: ['True', 'False'],
    answerIndex: 1,
    xpReward: 10,
  },
  w1: {
    title: 'Match the mission outcome',
    prompt: 'Which outcome matches a successful neighborhood activation?',
    options: ['Increased attendance, reduced safety, lost trust', 'New partnerships, energized members, stronger local ties', 'Fewer activities, lower morale, less connection'],
    answerIndex: 1,
    xpReward: 10,
  },
};

export const knowledgeChallenges = {
  d1: {
    questions: [
      {
        type: 'multiple',
        prompt: 'What is the first step in creating a strong community mission?',
        options: ['Identify local needs', 'Design a logo', 'Choose a color palette', 'Hire a consultant'],
        answerIndex: 0,
        xp: 12,
        explanation: 'Great missions begin with understanding the real needs of the community.',
      },
      {
        type: 'trueFalse',
        prompt: 'A successful mission focuses on people before processes.',
        options: ['True', 'False'],
        answerIndex: 0,
        xp: 10,
        explanation: 'True, community impact grows when people are prioritized first.',
      },
      {
        type: 'match',
        prompt: 'Match the mission outcome with the right result.',
        options: ['Shared trust', 'Lower engagement', 'Weak connections', 'Lost momentum'],
        answerIndex: 0,
        xp: 14,
        explanation: 'Shared trust is the positive outcome of a thoughtful community mission.',
      },
      {
        type: 'order',
        prompt: 'Put these launch steps in the correct order.',
        options: ['Share the plan', 'Gather feedback', 'Celebrate the launch'],
        answerOrder: [1, 0, 2],
        xp: 18,
        explanation: 'Gather feedback first, then share the plan, and celebrate afterward.',
      },
      {
        type: 'multiple',
        prompt: 'What does XP represent in the mission flow?',
        options: ['Progress and rewards', 'Design complexity', 'Technical debt', 'Deadline pressure'],
        answerIndex: 0,
        xp: 16,
        explanation: 'XP signals progress, momentum, and the value of completing missions.',
      },
    ],
  },
  d2: {
    questions: [
      {
        type: 'multiple',
        prompt: 'A strong impact story should be:',
        options: ['Clear and human', 'Long and technical', 'Secretive', 'Unrelated'],
        answerIndex: 0,
        xp: 12,
        explanation: 'Impact stories work best when they are clear, personal, and relatable.',
      },
      {
        type: 'trueFalse',
        prompt: 'Sharing stories helps the Union build more support.',
        options: ['True', 'False'],
        answerIndex: 0,
        xp: 10,
        explanation: 'True, stories inspire others and attract support for your work.',
      },
      {
        type: 'match',
        prompt: 'Match the fact to the benefit of a strong story.',
        options: ['Inspires action', 'Creates confusion', 'Slows progress', 'Hides outcomes'],
        answerIndex: 0,
        xp: 14,
        explanation: 'Good stories inspire action and help others join the mission.',
      },
      {
        type: 'order',
        prompt: 'Order the story-building steps correctly.',
        options: ['Gather feedback', 'Draft the story', 'Share with the team'],
        answerOrder: [1, 0, 2],
        xp: 18,
        explanation: 'Draft the story, gather feedback, then share it with the team.',
      },
      {
        type: 'multiple',
        prompt: 'What makes a story memorable?',
        options: ['Real people', 'Complex charts', 'Long paragraphs', 'Hidden meaning'],
        answerIndex: 0,
        xp: 16,
        explanation: 'Real people and clear impact make stories memorable.',
      },
    ],
  },
  w1: {
    questions: [
      {
        type: 'multiple',
        prompt: 'What is the most important part of activation?',
        options: ['Engaging neighbors', 'Buying gifts', 'Fancy design', 'Private meetings'],
        answerIndex: 0,
        xp: 12,
        explanation: 'Activation succeeds when it engages neighbors and builds momentum.',
      },
      {
        type: 'trueFalse',
        prompt: 'A good activation mission makes every participant feel essential.',
        options: ['True', 'False'],
        answerIndex: 0,
        xp: 10,
        explanation: 'True, participants are more motivated when they feel essential.',
      },
      {
        type: 'match',
        prompt: 'Match the activation benefit with the result.',
        options: ['Stronger ties', 'Less involvement', 'Fewer ideas', 'Lower trust'],
        answerIndex: 0,
        xp: 14,
        explanation: 'Stronger ties come from successful activation work.',
      },
      {
        type: 'order',
        prompt: 'Arrange the activation sequence.',
        options: ['Invite neighbors', 'Plan details', 'Reflect afterward'],
        answerOrder: [1, 0, 2],
        xp: 18,
        explanation: 'Plan first, invite attendees, then reflect on the results.',
      },
      {
        type: 'multiple',
        prompt: 'Why should activation include diverse members?',
        options: ['Builds stronger support', 'Slows the process', 'Creates confusion', 'Lessens impact'],
        answerIndex: 0,
        xp: 16,
        explanation: 'Diverse participation builds more durable support and better ideas.',
      },
    ],
  },
  s1: {
    questions: [
      {
        type: 'multiple',
        prompt: 'A strong leader in the Union is:',
        options: ['Accountable', 'Isolated', 'Indifferent', 'Silent'],
        answerIndex: 0,
        xp: 12,
        explanation: 'Accountability is a key trait of strong community leadership.',
      },
      {
        type: 'trueFalse',
        prompt: 'Leadership is only about giving orders.',
        options: ['True', 'False'],
        answerIndex: 1,
        xp: 10,
        explanation: 'Leadership is about support, collaboration, and shared direction.',
      },
      {
        type: 'match',
        prompt: 'Match the leadership value to its effect.',
        options: ['Builds trust', 'Creates distance', 'Hides goals', 'Avoids responsibility'],
        answerIndex: 0,
        xp: 14,
        explanation: 'Good leadership builds trust within the community.',
      },
      {
        type: 'order',
        prompt: 'Arrange the leadership preparation steps.',
        options: ['Listen to members', 'Share the plan', 'Lead the team'],
        answerOrder: [0, 1, 2],
        xp: 18,
        explanation: 'Listening first, sharing the plan, then leading the team is the strongest path.',
      },
      {
        type: 'multiple',
        prompt: 'What is a sign of an effective mission leader?',
        options: ['Clear communication', 'Avoiding decisions', 'Working alone', 'Ignoring feedback'],
        answerIndex: 0,
        xp: 16,
        explanation: 'Clear communication keeps everyone aligned and motivated.',
      },
    ],
  },
};
