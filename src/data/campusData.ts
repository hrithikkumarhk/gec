export interface ClubMember {
  name: string;
  branch: string;
  domain: string;
}

export type ClubCategory = 'All' | 'Tech' | 'Culture' | 'Sports & Social' | 'Career';

export interface ClubItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<ClubCategory, 'All'>;
  activeMembers: number;
  initial: string;
  avatarBg: string;
  coverVariant:
    | 'sic'
    | 'code'
    | 'tap'
    | 'sports'
    | 'eco'
    | 'literary'
    | 'udaan'
    | 'rang'
    | 'ecell'
    | 'aacs';
  members: ClubMember[];
}

export interface EventItem {
  id: string;
  category: string;
  title: string;
  date: string;
  dateKey: string;
  time: string;
  location: string;
  description: string;
  variant: 'sic' | 'aacs';
}

export interface NewsItem {
  id: string;
  author: string;
  timeAgo: string;
  title: string;
  summary: string;
  comments: number;
  variant: 'sic' | 'code' | 'admin';
}

export interface ApplicationItem {
  id: string;
  title: string;
  track: string;
  daysLeft: string;
  progress: number;
  statusText: string;
  submitted: boolean;
  icon: 'science' | 'code' | 'literary';
}

export const CLUB_CATEGORIES: ClubCategory[] = [
  'All',
  'Tech',
  'Culture',
  'Sports & Social',
  'Career',
];

export const CLUBS: ClubItem[] = [
  {
    id: 'sic',
    name: 'SIC',
    subtitle: 'Science & Innovation Club',
    category: 'Tech',
    activeMembers: 30,
    initial: 'S',
    avatarBg: '#365f9e',
    coverVariant: 'sic',
    members: [
      { name: 'Aarav Kumar', branch: 'Computer Science', domain: 'Artificial Intelligence' },
      { name: 'Riya Sharma', branch: 'Electronics', domain: 'Robotics' },
      { name: 'Aditya Singh', branch: 'Mechanical', domain: 'Innovation' },
    ],
  },
  {
    id: 'code-hack',
    name: 'Code Hack',
    subtitle: 'Programming & Dev Society',
    category: 'Tech',
    activeMembers: 150,
    initial: 'C',
    avatarBg: '#465c9c',
    coverVariant: 'code',
    members: [
      { name: 'Rahul Verma', branch: 'Computer Science', domain: 'Competitive Programming' },
      { name: 'Priya Gupta', branch: 'Information Technology', domain: 'Web Development' },
      { name: 'Karan Raj', branch: 'Computer Science', domain: 'App Development' },
    ],
  },
  {
    id: 'tap-cell',
    name: 'TAP Cell',
    subtitle: 'Training & Placement Cell',
    category: 'Career',
    activeMembers: 100,
    initial: 'T',
    avatarBg: '#a67b48',
    coverVariant: 'tap',
    members: [
      { name: 'Ankit Kumar', branch: 'Computer Science', domain: 'Technology' },
      { name: 'Sneha Singh', branch: 'Electronics', domain: 'Innovation' },
      { name: 'Vishal Kumar', branch: 'Mechanical', domain: 'Career Development' },
    ],
  },
  {
    id: 'sports-club',
    name: 'Sports club',
    subtitle: 'Athletics & Campus Teams',
    category: 'Sports & Social',
    activeMembers: 30,
    initial: 'S',
    avatarBg: '#508f7d',
    coverVariant: 'sports',
    members: [
      { name: 'Rohit Kumar', branch: 'Mechanical', domain: 'Cricket' },
      { name: 'Neha Kumari', branch: 'Electronics', domain: 'Badminton' },
      { name: 'Aman Singh', branch: 'Civil Engineering', domain: 'Football' },
    ],
  },
  {
    id: 'eco-club',
    name: 'ECO Club',
    subtitle: 'Sustainability & Green Campus',
    category: 'Sports & Social',
    activeMembers: 30,
    initial: 'E',
    avatarBg: '#52916b',
    coverVariant: 'eco',
    members: [
      { name: 'Aman Gupta', branch: 'Civil Engineering', domain: 'Environment' },
      { name: 'Pooja Kumari', branch: 'Computer Science', domain: 'Sustainability' },
      { name: 'Ravi Kumar', branch: 'Electrical', domain: 'Green Energy' },
    ],
  },
  {
    id: 'literary-club',
    name: 'Literary Club',
    subtitle: 'Debate, Poetry & Writing',
    category: 'Culture',
    activeMembers: 30,
    initial: 'L',
    avatarBg: '#9a6c9c',
    coverVariant: 'literary',
    members: [
      { name: 'Vivek Singh', branch: 'Computer Science', domain: 'Creative Writing' },
      { name: 'Anjali Sharma', branch: 'Mechanical', domain: 'Poetry' },
      { name: 'Rahul Raj', branch: 'Civil Engineering', domain: 'Public Speaking' },
    ],
  },
  {
    id: 'udaan-bharat',
    name: 'Udaan Bharat',
    subtitle: 'Social Service & Outreach',
    category: 'Sports & Social',
    activeMembers: 30,
    initial: 'U',
    avatarBg: '#bd8052',
    coverVariant: 'udaan',
    members: [
      { name: 'Sahil Kumar', branch: 'Electrical', domain: 'Social Service' },
      { name: 'Kavya Singh', branch: 'Computer Science', domain: 'Community Development' },
      { name: 'Deepak Kumar', branch: 'Mechanical', domain: 'Leadership' },
    ],
  },
  {
    id: 'rangshrijan',
    name: 'Rangshrijan',
    subtitle: 'Music, Dance & Theatre',
    category: 'Culture',
    activeMembers: 31,
    initial: 'R',
    avatarBg: '#b66a8b',
    coverVariant: 'rang',
    members: [
      { name: 'Nisha Verma', branch: 'Electronics', domain: 'Dance' },
      { name: 'Aman Raj', branch: 'Civil Engineering', domain: 'Music' },
      { name: 'Simran Kumari', branch: 'Computer Science', domain: 'Drama' },
    ],
  },
  {
    id: 'e-cell',
    name: 'E-Cell',
    subtitle: 'Entrepreneurship Cell',
    category: 'Career',
    activeMembers: 31,
    initial: 'E',
    avatarBg: '#497d91',
    coverVariant: 'ecell',
    members: [
      { name: 'Ananya Singh', branch: 'Management', domain: 'Entrepreneurship' },
      { name: 'Vikash Kumar', branch: 'Computer Science', domain: 'Startup Innovation' },
      { name: 'Rohan Gupta', branch: 'Mechanical', domain: 'Business Development' },
    ],
  },
  {
    id: 'aacs',
    name: 'AACS',
    subtitle: 'Art & Cultural Society',
    category: 'Culture',
    activeMembers: 31,
    initial: 'A',
    avatarBg: '#a58a52',
    coverVariant: 'aacs',
    members: [
      { name: 'Rohan Kumar', branch: 'Mechanical', domain: 'Art and Culture' },
      { name: 'Priya Singh', branch: 'Electronics', domain: 'Photography' },
      { name: 'Sakshi Verma', branch: 'Computer Science', domain: 'Performing Arts' },
    ],
  },
];

export const INITIAL_EVENTS: EventItem[] = [
  {
    id: 'chronos',
    category: 'SIC',
    title: 'CHRONOS',
    date: 'Dec 11, 2026',
    dateKey: '2026-12-11',
    time: '9:00 AM',
    location: 'At Campus',
    description:
      'Flagship science & innovation showcase hosted by SIC featuring hardware prototypes, AI demos, and student design sprints.',
    variant: 'sic',
  },
  {
    id: 'dance-singing',
    category: 'AACS',
    title: 'Dance and Singing',
    date: 'Dec 18, 2026',
    dateKey: '2026-12-18',
    time: '2:30 PM',
    location: 'Sports Complex',
    description:
      'Annual inter-branch performing arts evening by AACS celebrating solo vocals, acoustic bands, and contemporary choreography.',
    variant: 'aacs',
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-sic',
    author: 'SIC',
    timeAgo: 'Today',
    title: 'Innovation activities are coming!',
    summary: 'Bring your ideas and join us for an exciting session of science and innovation.',
    comments: 4,
    variant: 'sic',
  },
  {
    id: 'news-code',
    author: 'Code Hack',
    timeAgo: 'Yesterday',
    title: 'Hackathon registration open',
    summary: 'Join the coding community and showcase your programming skills.',
    comments: 2,
    variant: 'code',
  },
  {
    id: 'news-admin',
    author: 'College Admin',
    timeAgo: '2 days ago',
    title: 'Campus festival announcement',
    summary: 'Registrations are open. Participate and enjoy campus activities.',
    comments: 8,
    variant: 'admin',
  },
];

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: 'app-sic',
    title: 'SIC Innovation Team',
    track: 'Science & Innovation',
    daysLeft: '3 days left',
    progress: 65,
    statusText: 'Application in progress',
    submitted: false,
    icon: 'science',
  },
  {
    id: 'app-code',
    title: 'Code Hack Team',
    track: 'Web Development Team',
    daysLeft: '7 days left',
    progress: 35,
    statusText: 'Draft saved',
    submitted: false,
    icon: 'code',
  },
  {
    id: 'app-literary',
    title: 'Literary Club',
    track: 'Events & Outreach',
    daysLeft: '10 days left',
    progress: 100,
    statusText: 'Submitted',
    submitted: true,
    icon: 'literary',
  },
];

export const INTEREST_OPTIONS = [
  'Technology',
  'Music',
  'Sports',
  'Theatre',
  'Photography',
  'Volunteering',
];

export const CALENDAR_MARKERS: Record<string, { type: 'event' | 'deadline'; label: string }> = {
  '2026-12-11': { type: 'event', label: 'CHRONOS · SIC' },
  '2026-12-16': { type: 'event', label: 'Campus Meetup' },
  '2026-12-18': { type: 'event', label: 'Dance and Singing · AACS' },
  '2026-12-21': { type: 'deadline', label: 'Club Application Deadline' },
};
