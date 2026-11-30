export interface InfoSection {
  id: string
  title: string
  body: string[]
  tag?: string
}

export const infoSections: InfoSection[] = [
  {
    id: 'about',
    title: 'About the Fair',
    tag: 'Overview',
    body: [
      'The SEC Career Fair is the premier recruiting event for the College of Engineering at Texas A&M University, held each semester at the Legends Event Center in Bryan, TX.',
      'Hundreds of companies and thousands of students connect over two days of recruiting for internships, co-ops, and full-time roles across every engineering discipline.',
    ],
  },
  {
    id: 'registration',
    title: 'Registration',
    tag: 'Before the Fair',
    body: [
      'Students do not need to pre-register to attend, but we strongly recommend completing your profile and uploading a current resume ahead of time.',
      'Bring your student ID for entry. Check-in opens 30 minutes before the fair each day.',
    ],
  },
  {
    id: 'pre-week',
    title: 'Pre-Career Fair Week',
    tag: 'Before the Fair',
    body: [
      'The week before the fair features resume reviews, mock interviews, LinkedIn headshots, and employer info sessions hosted across campus.',
      'Watch for the full schedule of workshops designed to help you walk in prepared and confident.',
    ],
  },
  {
    id: 'company-chat',
    title: 'Company Chat',
    tag: 'Programming',
    body: [
      'Company Chat gives you a lower-pressure setting to meet recruiters in small-group conversations before the main fair floor opens.',
      'Great for first-year students or anyone wanting to practice their introduction.',
    ],
  },
  {
    id: 'welcome-social',
    title: 'Welcome Social',
    tag: 'Programming',
    body: [
      'Kick off the fair at the Welcome Social, an evening networking mixer with food, music, and recruiters in a relaxed atmosphere.',
      'Business-casual attire is welcome for this event.',
    ],
  },
  {
    id: 'virtual-fair',
    title: 'Virtual Career Fair',
    tag: 'Programming',
    body: [
      'Can\u2019t make it in person? The Virtual Career Fair lets you schedule one-on-one video sessions with participating employers.',
      'Virtual sessions run the week after the in-person event.',
    ],
  },
  {
    id: 'dress-code',
    title: 'Dress Code',
    tag: 'Policies',
    body: [
      'Attendees represent Texas A&M University. Recommended attire includes dress pants, dress shoes, and a suit, jacket, or blazer.',
      'You will not be granted entry wearing denim, non-collared shirts (men), sandals, or bright/patterned sneakers. Neutral, closed-toe footwear is required.',
    ],
  },
  {
    id: 'faqs',
    title: 'FAQs',
    tag: 'Help',
    body: [
      'Do I need to bring printed resumes? Yes, bring several printed copies even though many recruiters accept digital submissions.',
      'Which companies will be there? Browse the Companies tab for the live list, booth numbers, and the roles each employer is hiring for.',
      'How long should I plan to stay? Most students spend two to three hours visiting their priority companies.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    tag: 'Help',
    body: [
      'Questions about the fair? Reach the Student Engineers\u2019 Council (SEC) team at careerfair@example.tamu.edu.',
      'Follow @sec_careerfair for announcements, and check this hub for the most up-to-date details.',
    ],
  },
]
