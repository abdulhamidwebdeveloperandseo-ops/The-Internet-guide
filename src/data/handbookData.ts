export const CHECKOUT_URL = 'https://selar.com/2g5382671n?currency=USD';

export const IMAGES = {
  mainCover: '/assets/aistudio/01-main-cover_9a55f253.jpg',
  twoGuideBundle: '/assets/aistudio/02-two-guide-bundle_46038fdd.jpg',
  parentBenefits: '/assets/aistudio/03-parent-benefits_f1ddcb78.jpg',
  printableResources: '/assets/aistudio/04-printable-resources_801180bd.jpg',
  topicsCovered: '/assets/aistudio/05-topics-covered_358bc390.jpg',
  whoItIsFor: '/assets/aistudio/06-who-it-is-for_84482c34.jpg',
} as const;

export interface ConcernItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const DIGITAL_CONCERNS: ConcernItem[] = [
  {
    id: 'grooming',
    number: '01',
    title: 'Online grooming and manipulation',
    description:
      'Strangers can enter children’s spaces through friendly direct messages, game chats, and shared interests, gradually building misplaced trust.',
  },
  {
    id: 'cyberbullying',
    number: '02',
    title: 'Cyberbullying and harassment',
    description:
      'Peer pressure, group exclusions, and cruel messages follow children home on their screens long after the school day ends.',
  },
  {
    id: 'social-media',
    number: '03',
    title: 'Social media risks',
    description:
      'Algorithmic feeds, viral challenges, and social comparison shape how young people see themselves and what they feel pressured to share.',
  },
  {
    id: 'privacy',
    number: '04',
    title: 'Privacy and personal information exposure',
    description:
      'Casual photos, location tags, school names, and account handles quietly reveal far more personal detail than most families realize.',
  },
  {
    id: 'gaming',
    number: '05',
    title: 'Gaming-related dangers',
    description:
      'Open voice lobbies, unmoderated clan chats, and in-game purchases expose young players to adult language, coercion, and financial traps.',
  },
  {
    id: 'ai-misinformation',
    number: '06',
    title: 'AI-generated misinformation and deepfakes',
    description:
      'Synthetic images, cloned voices, and convincing chatbots make it harder for children to tell genuine people and verified facts apart.',
  },
  {
    id: 'screen-habits',
    number: '07',
    title: 'Unhealthy screen habits',
    description:
      'Endless autoplay loops and late-night notifications quietly crowd out sleep, focus, physical movement, and calm family connection.',
  },
];

export interface LearnItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  iconName:
    | 'eye'
    | 'shield-alert'
    | 'message-circle-warning'
    | 'lock'
    | 'gamepad-2'
    | 'bot'
    | 'clock'
    | 'sliders';
}

export const WHAT_YOU_WILL_LEARN: LearnItem[] = [
  {
    id: 'dangers',
    number: '01',
    title: 'Recognizing online dangers',
    summary: 'Spot hidden risks across browsers, apps, messaging tools, and public forums before problems escalate.',
    iconName: 'eye',
  },
  {
    id: 'grooming',
    number: '02',
    title: 'Identifying grooming and digital manipulation',
    summary: 'Understand the step-by-step patterns predators and manipulators use to isolate young people online.',
    iconName: 'shield-alert',
  },
  {
    id: 'cyberbullying',
    number: '03',
    title: 'Preventing and handling cyberbullying',
    summary: 'Know how to document incidents, respond calmly, and support your child emotionally without taking away trust.',
    iconName: 'message-circle-warning',
  },
  {
    id: 'privacy',
    number: '04',
    title: "Protecting children's privacy",
    summary: 'Lock down location sharing, metadata, public profiles, and personal details across everyday family devices.',
    iconName: 'lock',
  },
  {
    id: 'social-gaming',
    number: '05',
    title: 'Understanding social media and gaming risks',
    summary: 'Evaluate age suitability, voice chat permissions, friend requests, and platform reporting systems.',
    iconName: 'gamepad-2',
  },
  {
    id: 'ai-deepfakes',
    number: '06',
    title: 'Recognizing AI-generated threats and deepfakes',
    summary: 'Teach children how synthetic media, voice clones, and AI misinformation work—and how to verify before trusting.',
    iconName: 'bot',
  },
  {
    id: 'screen-time',
    number: '07',
    title: 'Establishing healthy screen time habits',
    summary: 'Replace daily arguments over devices with predictable routines, device-free zones, and balanced rest.',
    iconName: 'clock',
  },
  {
    id: 'parental-controls',
    number: '08',
    title: 'Using parental controls effectively',
    summary: 'Configure practical content filters, app limits, and approval settings as safeguards alongside open communication.',
    iconName: 'sliders',
  },
];

export interface PracticalResource {
  id: string;
  title: string;
  format: string;
  purpose: string;
  previewHeading: string;
  previewItems: string[];
  previewFooterNote: string;
}

export const PRACTICAL_RESOURCES: PracticalResource[] = [
  {
    id: 'safety-checklist',
    title: "Children's Internet Safety Checklist",
    format: 'Printable Audit Sheet',
    purpose: 'A step-by-step household check for privacy settings, passwords, and safe browsing defaults.',
    previewHeading: 'Device & Account Readiness Check',
    previewItems: [
      'Disable public location tagging on photos and social profiles',
      'Require approval before downloading new apps or games',
      'Set strong, unique passphrases and enable two-factor sign-in',
      'Review friend lists and direct message permissions together',
    ],
    previewFooterNote: 'Complete once per device · Review every school term',
  },
  {
    id: 'rules-agreement',
    title: 'Family Digital Rules Agreement',
    format: 'Shared Family Pledge',
    purpose: 'Clear expectations signed together by parents and children so boundaries feel fair and transparent.',
    previewHeading: 'Our Household Digital Standards',
    previewItems: [
      'Devices stay charging outside bedrooms overnight',
      'We never share home addresses, school names, or passwords online',
      'If something online feels confusing or uncomfortable, we tell a parent immediately',
      'Meals and family gatherings remain screen-free spaces',
    ],
    previewFooterNote: 'Includes parent & child signature lines + review date',
  },
  {
    id: 'screen-tracker',
    title: 'Weekly Screen Time Tracker',
    format: '7-Day Habit Log',
    purpose: 'Track study, creative, and leisure screen time calmly across Monday through Sunday.',
    previewHeading: 'Weekly Balance Overview (Mon – Sun)',
    previewItems: [
      'Schoolwork & learning applications logged separately from entertainment',
      'Evening wind-down cut-off recorded 60 minutes before bedtime',
      'Daily offline reading, outdoor play, and family time checkboxes',
      'Sunday evening reflection prompt for parent and child',
    ],
    previewFooterNote: 'Structured daily grid · Ages 7–17 adaptable',
  },
  {
    id: 'social-checklist',
    title: 'Social Media Safety Checklist',
    format: 'Platform Audit Guide',
    purpose: 'Verify privacy, comment controls, and follower permissions before or during social app use.',
    previewHeading: 'Profile & Feed Protection Review',
    previewItems: [
      'Switch account visibility from Public to Private / Friends Only',
      'Restrict direct messages and story replies to known contacts',
      'Turn off algorithmic contact syncing and nearby-user discovery',
      'Walk through the block, mute, and report tools together',
    ],
    previewFooterNote: 'Covers major short-video, messaging, and photo platforms',
  },
  {
    id: 'gaming-checklist',
    title: 'Gaming Safety Checklist',
    format: 'Console & Mobile Guide',
    purpose: 'Configure voice chat, friend requests, and spending controls on consoles, PCs, and mobile games.',
    previewHeading: 'Multiplayer & Purchase Safeguards',
    previewItems: [
      'Set voice and text chat to Friends Only or Disable for younger players',
      'Require a parent PIN for all in-game currency and store purchases',
      'Confirm game age ratings and multiplayer lobby visibility',
      'Establish a clear rule against moving conversations off-platform',
    ],
    previewFooterNote: 'Applicable to consoles, tablets, and desktop gaming',
  },
  {
    id: 'cyberbullying-record',
    title: 'Cyberbullying Incident Record',
    format: 'Structured Documentation Log',
    purpose: 'Capture dates, platforms, usernames, and screenshots methodically if harassment occurs.',
    previewHeading: 'Incident Log & Evidence Sheet',
    previewItems: [
      'Date, time, and platform or game where the incident occurred',
      'Exact usernames, profile links, and witnesses involved',
      'Saved screenshots and unedited message transcripts checklist',
      'Actions taken: blocked account, platform report ID, school contact',
    ],
    previewFooterNote: 'Designed for calm documentation with schools or platforms',
  },
  {
    id: 'conversation-guide',
    title: 'Parent-Child Conversation Guide',
    format: 'Age-Adapted Discussion Prompts',
    purpose: 'Open non-judgmental conversations about online friendships, AI content, and peer pressure.',
    previewHeading: 'Guided Questions by Age Group (7–17)',
    previewItems: [
      'Ages 7–10: "Which videos or games made you laugh—or felt weird—this week?"',
      'Ages 11–13: "How do you decide if a friend request or link is genuinely safe?"',
      'Ages 14–17: "What happens when someone edits a photo or uses AI to mislead people?"',
      'Listening cues that keep children talking instead of hiding mistakes',
    ],
    previewFooterNote: 'Calm, blame-free prompts for car rides and dinner tables',
  },
  {
    id: 'emergency-checklist',
    title: 'Emergency Online Incident Response Checklist',
    format: 'Immediate Action Protocol',
    purpose: 'Clear, calm first steps when a child encounters explicit contact, scams, or compromised accounts.',
    previewHeading: 'First 60 Minutes Action Sequence',
    previewItems: [
      'Step 1: Reassure your child immediately—focus on safety, not blame',
      'Step 2: Preserve evidence with screenshots before deleting or blocking',
      'Step 3: Secure compromised passwords and revoke active sessions',
      'Step 4: Block, report to the platform, and escalate to authorities if needed',
    ],
    previewFooterNote: 'Keep accessible for immediate calm reference',
  },
];

export interface ProgrammePillar {
  id: string;
  weekLabel: string;
  title: string;
  description: string;
  days: number[];
}

export const PROGRAMME_PILLARS: ProgrammePillar[] = [
  {
    id: 'risks',
    weekLabel: 'Days 1–6',
    title: 'Understanding online risks',
    description:
      'Map the apps, games, and digital spaces your child uses daily and spot common warning signs calmly.',
    days: [1, 2, 3, 4, 5, 6],
  },
  {
    id: 'privacy',
    weekLabel: 'Days 7–12',
    title: 'Protecting personal information',
    description:
      'Walk through account privacy settings, strong passphrases, location controls, and safe sharing habits.',
    days: [7, 8, 9, 10, 11, 12],
  },
  {
    id: 'habits',
    weekLabel: 'Days 13–18',
    title: 'Building healthy digital habits',
    description:
      'Set predictable screen boundaries, sleep-friendly evening charging rules, and balanced offline routines.',
    days: [13, 14, 15, 16, 17, 18],
  },
  {
    id: 'communication',
    weekLabel: 'Days 19–24',
    title: 'Improving parent-child communication',
    description:
      'Practice low-pressure check-ins so your child comes to you early whenever something online feels wrong.',
    days: [19, 20, 21, 22, 23, 24],
  },
  {
    id: 'responsibility',
    weekLabel: 'Days 25–30',
    title: 'Developing long-term digital responsibility',
    description:
      'Build critical thinking around AI media, online kindness, and independent judgement for ages 7–17.',
    days: [25, 26, 27, 28, 29, 30],
  },
];

export interface DailyActivity {
  day: number;
  pillarId: string;
  pillarTitle: string;
  task: string;
  duration: string;
}

export const THIRTY_DAY_ACTIVITIES: DailyActivity[] = [
  { day: 1, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'List every connected device and app your child uses at home.', duration: '15 min' },
  { day: 2, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'Watch or play one of your child’s favourite channels or games together.', duration: '20 min' },
  { day: 3, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'Review how friend requests, follows, and direct messages work on each app.', duration: '15 min' },
  { day: 4, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'Discuss the difference between real-life friends and online acquaintances.', duration: '10 min' },
  { day: 5, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'Explain common gaming chat pressures, scams, and gift-link traps.', duration: '15 min' },
  { day: 6, pillarId: 'risks', pillarTitle: 'Understanding online risks', task: 'Spot warning signs of manipulation and secret-keeping requests.', duration: '15 min' },

  { day: 7, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Audit location services and turn off geotagging on camera and social apps.', duration: '15 min' },
  { day: 8, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Switch social and gaming profiles to private or friends-only visibility.', duration: '15 min' },
  { day: 9, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Upgrade weak passwords into memorable family-approved passphrases.', duration: '20 min' },
  { day: 10, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Enable two-factor verification on primary email and platform accounts.', duration: '15 min' },
  { day: 11, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Check photos for uniforms, street signs, or school badges before posting.', duration: '10 min' },
  { day: 12, pillarId: 'privacy', pillarTitle: 'Protecting personal information', task: 'Review app permissions for microphone, camera, and contact lists.', duration: '15 min' },

  { day: 13, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Establish a central overnight charging station outside bedrooms.', duration: '10 min' },
  { day: 14, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Turn off autoplay and non-essential push notifications on shared tablets.', duration: '15 min' },
  { day: 15, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Introduce screen-free family meals and homework focus blocks.', duration: '15 min' },
  { day: 16, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Set up parental control downtime schedules aligned with school nights.', duration: '20 min' },
  { day: 17, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Start using the Weekly Screen Time Tracker together without guilt.', duration: '10 min' },
  { day: 18, pillarId: 'habits', pillarTitle: 'Building healthy digital habits', task: 'Plan one offline weekend activity chosen by your child.', duration: '15 min' },

  { day: 19, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Hold a calm table chat using the Parent-Child Conversation Guide.', duration: '20 min' },
  { day: 20, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Agree on the "no panic" promise when a child reports an online mistake.', duration: '10 min' },
  { day: 21, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Walk through how to block, mute, and screenshot cyberbullying calmly.', duration: '15 min' },
  { day: 22, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Sign the Family Digital Rules Agreement together and display it clearly.', duration: '20 min' },
  { day: 23, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Check in on peer pressure in group chats and how to step back politely.', duration: '15 min' },
  { day: 24, pillarId: 'communication', pillarTitle: 'Improving parent-child communication', task: 'Practice what to say if someone asks for personal photos or private chats.', duration: '15 min' },

  { day: 25, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Explore examples of AI-generated images and misinformation together.', duration: '20 min' },
  { day: 26, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Practice the three-question fact-check before sharing viral posts.', duration: '15 min' },
  { day: 27, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Discuss digital footprints and how comments last beyond the moment.', duration: '15 min' },
  { day: 28, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Review purchase approvals and why "free" offers often have hidden costs.', duration: '15 min' },
  { day: 29, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Bookmark the Emergency Online Incident Response Checklist for quick access.', duration: '10 min' },
  { day: 30, pillarId: 'responsibility', pillarTitle: 'Developing long-term digital responsibility', task: 'Celebrate 30 days and set a simple monthly family digital check-in.', duration: '20 min' },
];

export interface AudienceCard {
  id: string;
  title: string;
  description: string;
  focus: string;
}

export const WHO_IS_THIS_FOR: AudienceCard[] = [
  {
    id: 'parents-guardians',
    title: 'Parents and guardians',
    description:
      'Mothers, fathers, and legal guardians who want clear, practical guidance without needing a technical or cybersecurity background.',
    focus: 'Everyday household protection',
  },
  {
    id: 'caregivers-families',
    title: 'Caregivers and families',
    description:
      'Grandparents, older siblings, aunts, uncles, and trusted caregivers looking after children who use phones, tablets, or gaming consoles.',
    focus: 'Consistent rules across homes',
  },
  {
    id: 'child-wellbeing',
    title: "Anyone responsible for children's digital well-being",
    description:
      'Educators, mentors, and youth leaders supporting young people aged 7–17 as they build safer habits and lasting confidence online.',
    focus: 'Structured guidance for ages 7–17',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'receive',
    question: 'What exactly will I receive?',
    answer:
      'You will receive two digital guides covering internet safety research, practical parenting guidance and strategies for protecting children online.',
  },
  {
    id: 'age-group',
    question: 'What age group is this for?',
    answer: 'The handbook focuses on children aged 7–17.',
  },
  {
    id: 'physical',
    question: 'Is this a physical book?',
    answer: 'No. This is a downloadable digital product.',
  },
  {
    id: 'phone',
    question: 'Can I read it on my phone?',
    answer: 'Yes. The PDF guides can be accessed on compatible phones, tablets and computers.',
  },
  {
    id: 'technical',
    question: 'Do I need technical knowledge?',
    answer: 'No. The material is designed for parents without professional cybersecurity knowledge.',
  },
];
