// Shared thread dataset used by peerSupport.js and threadView.js

const THREADS = [
  {
    id: "feeling-overwhelmed-with-exams",
    title: "Feeling overwhelmed with exams",
    category: "School/Studies",
    body: "I’m feeling overwhelmed with exams and have no idea how to manage my time. Any tips for staying calm and productive?",
    postTime: "2 hours ago",
    replies: [
      "Break tasks into 30-minute blocks. It helped me so much.",
      "Try the Pomodoro method and take proper breaks.",
      "Talk to your lecturer if deadlines are unrealistic.",
      "Make a realistic study plan for the next 7 days.",
      "Practice deep breathing before study sessions.",
      "Group study helped me get perspective and motivation.",
      "Prioritise the topics that carry the most marks.",
      "Get sleep. It makes learning stick."
    ]
  },

  {
    id: "cant-focus-during-study-sessions",
    title: "Can't focus during study sessions",
    category: "School/Studies",
    body: "Every time I sit down to study, my mind wanders and I end up scrolling my phone. How do you stay focused?",
    postTime: "5 hours ago",
    replies: [
      "Put your phone in another room and use a timer.",
      "Use apps that block distractions for a set time.",
      "Start with the hardest task first, willpower fades.",
      "Short walks in breaks help reset focus.",
      "Study with a friend (accountability works).",
      "Turn off notifications and put device on Do Not Disturb.",
      "Try studying at a different time of day."
    , "I set tiny goals (25 minutes) and that works for me.",
      "Background music (no lyrics) improves my concentration.",
      "Use active recall rather than passive reading.",
      "Reward yourself after each session.",
      "Change study location occasionally."
    ]
  },

  {
    id: "group-project-stress",
    title: "Group project stress",
    category: "School/Studies",
    body: "I feel like I’m doing all the work while my group mates don’t contribute. It’s making me resent the project. Any advice?",
    postTime: "9 hours ago",
    replies: [
      "Document each person's tasks and share deadlines.",
      "Talk to your team and be honest about workload.",
      "If nothing helps, involve the supervisor early.",
      "Divide tasks into clearly owned items.",
      "Use a shared task app so contributions are visible."
    ]
  },

  {
    id: "feeling-lonely-lately",
    title: "Feeling lonely lately",
    category: "General",
    body: "I just feel like nobody really understands me right now. Anyone else feel like this?",
    postTime: "1 day ago",
    replies: [
      "You're not alone. I've felt that too recently.",
      "Try posting about how you're feeling; people here are kind.",
      "Small steps: message one person and check in.",
      "Consider joining a local group/society with similar interests.",
      "It helped me to volunteer. Met new people that way.",
      "Therapy helped me process the loneliness.",
      "Routine and small social rituals can help.",
      "I found journaling helped me see patterns.",
      "Reach out. You'll be surprised who listens.",
      "Online communities can be supportive while you find in-person connections."
    ]
  },

  {
    id: "finding-motivation-in-daily-life",
    title: "Finding motivation in daily life",
    category: "General",
    body: "Some days I just can’t seem to get out of bed or do anything productive. How do you find motivation?",
    postTime: "3 days ago",
    replies: [
      "Set one tiny task per day to get momentum.",
      "I reward myself for completing even small wins.",
      "Create a morning routine and stick to it.",
      "Sometimes rest is part of recharging. Accept it.",
      "Accountability buddies helped me stay consistent.",
      "List 3 reasons why a task matters to you.",
      "Visualise the benefits of finishing tasks."
    ]
  },

  {
    id: "feeling-anxious-about-the-future",
    title: "Feeling anxious about the future",
    category: "Stress",
    body: "Work, school, and life are piling up. I feel anxious about what comes next. Any coping techniques?",
    postTime: "5 hours ago",
    replies: [
      "Grounding exercises help when the future feels overwhelming.",
      "Break the future into short, manageable steps.",
      "Limit doom-scrolling, it's a big anxiety trigger.",
      "Talk to someone you trust about your worries.",
      "Try a 10-minute breathing exercise daily.",
      "Make a 'next 24 hours' plan to reduce uncertainty.",
      "Focus on what you can control, not outcomes.",
      "Therapy gave me tools to manage future anxiety.",
      "Exercise clears the head better than caffeine.",
      "Write down your worries and identify which are actionable.",
      "Celebrate small wins to combat catastrophising.",
      "Mindfulness helps for me, even 5 minutes.",
      "Prepare for tasks (planning reduces anxiety).",
      "Set boundaries at work/school where possible.",
      "Remember, future worry often imagines worst-case only."
    ]
  },

  {
    id: "managing-panic-attacks",
    title: "Managing panic attacks",
    category: "Stress",
    body: "Sometimes I feel like I can’t breathe and panic sets in. What are your coping strategies for panic attacks?",
    postTime: "1 day ago",
    replies: [
      "Box breathing works well for me (4-4-4-4).",
      "Name 5 things you can see/hear/touch to ground yourself.",
      "Remind yourself the feeling will pass, it's temporary.",
      "Practice breathing exercises when calm so you know them in panic.",
      "Try progressive muscle relaxation.",
      "Cold water on the face helps reset the nervous system.",
      "If persistent, seek professional support.",
      "Having a safety plan with steps to follow helps me.",
      "Slow, controlled exhalations help more than forcing inhale."
    ]
  },

  {
    id: "burnout-at-work",
    title: "Burnout at work",
    category: "Work",
    body: "Deadlines are relentless and I feel exhausted. How do you handle burnout and set boundaries?",
    postTime: "2 hours ago",
    replies: [
      "Set clear boundaries: no emails after a time.",
      "Talk to your manager about workload and priorities.",
      "Take small breaks and use your vacation days.",
      "Delegate tasks where you can.",
      "Reflect on long-term career fit if burnout persists.",
      "Prioritise crucial tasks and postpone the rest."
    ]
  },

  {
    id: "difficult-colleague-interactions",
    title: "Difficult colleague interactions",
    category: "Work",
    body: "My coworker keeps undermining my work. How do you deal with toxic colleagues?",
    postTime: "4 hours ago",
    replies: [
      "Document interactions and keep email trails.",
      "Address behaviour calmly and focus on facts.",
      "Escalate to HR or your manager if it continues.",
      "Set boundaries and clarify expectations.",
      "Seek allies, others might feel the same."
    , "If safe, have a mediated conversation with them."
    ]
  },

  {
    id: "struggling-with-a-breakup",
    title: "Struggling with a breakup",
    category: "Relationships",
    body: "I’ve been heartbroken for weeks. Any advice on moving on and coping day-to-day?",
    postTime: "3 days ago",
    replies: [
      "Give yourself permission to grieve — it’s normal.",
      "Lean on friends and talk about how you feel.",
      "Remove triggers for a while (photos, places).",
      "Therapy helped me to process emotions.",
      "Try new activities to rebuild routine/social life.",
      "Journalling helped me see progress over weeks.",
      "Self-care nights helped me feel better slowly.",
      "Set small goals to get back into a rhythm.",
      "Avoid social comparisons and focus on healing.",
      "Be patient. Healing speed varies for everyone.",
      "Talk to someone who can provide perspective.",
      "Reconnect with hobbies you used to love.",
      "Limit contact for a while if that helps.",
      "Watch for rebound-moving patterns. Take it slow.",
      "Celebrate small steps toward feeling better.",
      "Consider writing a letter you never send to process closure.",
      "Spending time in nature helped me reset.",
      "Avoid numbing with alcohol. It's temporary relief.",
      "Reconnect with simple pleasures (music, walks).",
      "Focus on future possibilities, not just the loss."
    ]
  },

  {
    id: "communication-issues-with-partner",
    title: "Communication issues with partner",
    category: "Relationships",
    body: "We argue over small things and it keeps escalating. How do you communicate better without letting things blow up?",
    postTime: "2 days ago",
    replies: [
      "Use 'I' statements instead of 'you' accusations.",
      "Take a pause if emotions run high and revisit later.",
      "Set a rule: no phones during serious talks.",
      "Try couple's therapy if patterns are stuck.",
      "Practice active listening and repeat what the other says.",
      "Schedule a calm time to discuss ongoing issues.",
      "Agree on a signal when someone needs a break."
    , "Use small steps to change interaction patterns.",
      "Recognise triggers and plan how to respond differently.",
      "Show appreciation often, reduces defensiveness.",
      "When upset, name the feeling rather than blame."
    ]
  }
];

// quick lookup map for convenience
const THREADS_MAP = {};
THREADS.forEach(t => THREADS_MAP[t.id] = t);
