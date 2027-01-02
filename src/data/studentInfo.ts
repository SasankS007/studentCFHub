/**
 * Student Info content for the Spring 2027 SEC Career Fair.
 *
 * Sections are built from typed blocks so copy can be edited here without
 * touching JSX. Text fields support **bold** and [label](href) inline markup.
 */

export type FactIcon =
  | 'calendar'
  | 'clock'
  | 'pin'
  | 'shirt'
  | 'clipboard'
  | 'tag'
  | 'users'
  | 'bus'
  | 'camera'

export interface InfoImage {
  src: string
  alt: string
  caption?: string
  /** Opens in a click-to-enlarge overlay. */
  zoom?: boolean
  /** How the image fills a fixed-ratio frame. Defaults to cover. */
  fit?: 'cover' | 'contain'
}

export interface InfoLink {
  label: string
  /** External destination. */
  href?: string
  /** Route inside the hub. */
  to?: string
  /** Another section of this page. */
  section?: string
}

export interface AgendaGroup {
  title: string
  subtitle?: string
  items: { when: string; title: string; detail?: string }[]
}

export type InfoBlock =
  | { kind: 'text'; text: string }
  | { kind: 'list'; title?: string; items: string[]; tone?: 'do' | 'dont' }
  | {
      kind: 'schedule'
      rows: { date: string; event: string; time: string; location: string }[]
    }
  | { kind: 'agenda'; groups: AgendaGroup[] }
  | { kind: 'facts'; items: { label: string; value: string; icon?: FactIcon }[] }
  | { kind: 'gallery'; images: InfoImage[]; columns?: 2 | 3 | 4 }
  | { kind: 'cards'; cards: { title: string; image?: InfoImage; items: string[] }[] }
  | { kind: 'steps'; steps: { title: string; body: string }[] }
  | { kind: 'callout'; text: string }
  | { kind: 'faq'; items: { q: string; a: string }[] }
  | { kind: 'links'; title?: string; links: InfoLink[] }

export interface InfoSection {
  id: string
  title: string
  group: string
  /** One-line summary shown under the section title. */
  summary?: string
  blocks: InfoBlock[]
}

/** Order of the groups in the section rail. */
export const infoGroups = [
  'Plan ahead',
  'Before the fair',
  'Fair day',
  'Virtual fair',
  'Prepare & get help',
]

/** Top-of-page facts, shown above the section rail. */
export const fairFacts: { label: string; value: string; icon: FactIcon }[] = [
  { label: 'Fair days', value: 'Wed–Thu, Feb 3–4, 9 AM – 5 PM', icon: 'calendar' },
  { label: 'Location', value: 'Legends Event Center, Bryan', icon: 'pin' },
  { label: 'Getting there', value: 'Free shuttle from Zachry, every 7–10 min', icon: 'bus' },
  { label: 'Virtual fair', value: 'Fri, Feb 5 on HireAggies', icon: 'clipboard' },
]

export const infoSections: InfoSection[] = [
  {
    id: 'dates-times',
    title: 'Dates & Times',
    group: 'Plan ahead',
    summary: 'Every fair week event, from Pre-Career Fair Week through the virtual fair.',
    blocks: [
      {
        kind: 'text',
        text: 'Bring your A&M ID, dress professionally, and plan which of the 300+ companies you want to meet.',
      },
      {
        kind: 'schedule',
        rows: [
          {
            date: 'Jan 19 – Jan 29',
            event: 'Pre-Career Fair Week',
            time: 'Varies',
            location: 'On-campus (varies)',
          },
          {
            date: 'Tuesday, Feb 2',
            event: 'Company Chat',
            time: '11:30 AM – 6:00 PM',
            location: 'Zachry Engineering Education Complex',
          },
          {
            date: 'Tuesday, Feb 2',
            event: 'Welcome Social',
            time: '7:30 PM – 9:30 PM',
            location: 'Clayton W. Williams, Jr. Alumni Center',
          },
          {
            date: 'Wednesday, Feb 3',
            event: 'In-Person Career Fair, Day 1',
            time: '9:00 AM – 5:00 PM',
            location: 'Legends Event Center',
          },
          {
            date: 'Thursday, Feb 4',
            event: 'In-Person Career Fair, Day 2',
            time: '9:00 AM – 5:00 PM',
            location: 'Legends Event Center',
          },
          {
            date: 'Friday, Feb 5',
            event: 'Virtual Career Fair',
            time: '9:00 AM – 5:00 PM',
            location: 'HireAggies (12twenty)',
          },
        ],
      },
    ],
  },
  {
    id: 'registration',
    title: 'Registration & Attendance',
    group: 'Plan ahead',
    summary: 'Who can attend, what to bring, and what counts as proof of enrollment.',
    blocks: [
      {
        kind: 'text',
        text: 'All current and former Texas A&M University System students are eligible and welcome to attend the Spring 2027 SEC Career Fair.',
      },
      {
        kind: 'text',
        text: 'Current and former Texas A&M University students **do not need to pre-register** for the in-person career fair.',
      },
      {
        kind: 'cards',
        cards: [
          {
            title: 'Current Students',
            image: { src: '/info/current-students.png', alt: 'Texas A&M University logo' },
            items: [
              'No pre-registration for the in-person fair (Feb 3–4).',
              'Present your A&M student ID at the door.',
              'Business casual is required; business professional is recommended.',
              'For the virtual fair (Feb 5), RSVP on HireAggies.',
            ],
          },
          {
            title: 'Former Students (Alumni)',
            image: { src: '/info/alumni.png', alt: 'Illustration of an Aggie Ring' },
            items: [
              '**In person:** bring proof of prior enrollment — a past student ID, your Aggie Ring, or similar.',
              '**Virtual:** you will need a free @aggienetwork.com email to RSVP on HireAggies.',
            ],
          },
          {
            title: 'Sister Institutions',
            image: {
              src: '/info/sister-institutions.png',
              alt: 'Map of Texas A&M University System campuses across Texas',
            },
            items: [
              'Students from TAMUCC, TAMU Galveston, and other TAMU System campuses are welcome at the in-person fair with a valid student ID.',
              'For virtual fair access, email [careerfair@sec.tamu.edu](mailto:careerfair@sec.tamu.edu) for help with HireAggies registration.',
            ],
          },
        ],
      },
      {
        kind: 'callout',
        text: 'Students must act respectfully and uphold the Aggie Core Values; anyone who disrupts the fair may be removed and not readmitted.',
      },
    ],
  },
  {
    id: 'pre-career-fair-week',
    title: 'Pre-Career Fair Week',
    group: 'Before the fair',
    summary: 'Two weeks of tabling and workshops hosted by the Student Engineers’ Council.',
    blocks: [
      {
        kind: 'text',
        text: 'Hosted by the Student Engineers’ Council from January 19th to February 1st to get you ready for the fair. SEC members table throughout the week to answer questions.',
      },
      {
        kind: 'callout',
        text: '**Free food at every event, no registration required, and the dress code is casual.**',
      },
      {
        kind: 'agenda',
        groups: [
          {
            title: 'Week 1: Tabling',
            subtitle: 'January 19 – January 22',
            items: [
              {
                when: 'Tue, Jan 19, 9 AM – 12 PM',
                title: 'Donut Day',
                detail:
                  'ConocoPhillips Atrium (Zachry). Free donuts on the first day of school. Bring your fair questions!',
              },
              {
                when: 'Wed, Jan 20, 11 AM – 1 PM',
                title: 'Conchas & Cocoa',
                detail: 'Enjoy a sweet treat in the ConocoPhillips Atrium and learn about the fair!',
              },
              {
                when: 'Thu, Jan 21, 9 AM – 12 PM',
                title: 'Tabling',
                detail:
                  'ConocoPhillips Atrium (Zachry). Ask questions and pick up resources for the week.',
              },
              {
                when: 'Fri, Jan 22, 9 AM – 12 PM',
                title: 'Tabling',
                detail:
                  'ConocoPhillips Atrium (Zachry). Ask questions and pick up resources for the week.',
              },
            ],
          },
          {
            title: 'Week 2: Workshops',
            subtitle: 'January 25 – January 29',
            items: [
              {
                when: 'Mon, Jan 25, 5:30 – 6:30 PM',
                title: 'Resume Workshop',
                detail:
                  'ZACH 297-299 (Chevron Rooms). The do’s and don’ts of an effective resume. Food is provided!',
              },
              {
                when: 'Tue, Jan 26, 5:30 – 6:30 PM',
                title: 'Elevator Pitch Workshop',
                detail:
                  'ZACH 297-299 (Chevron Rooms). Deliver a confident pitch and make a lasting impression. Food is provided!',
              },
              {
                when: 'Wed, Jan 27, 5:30 – 6:30 PM',
                title: 'LinkedIn Workshop',
                detail:
                  'ZACH 297-299 (Chevron Rooms). Build a profile that stands out to recruiters. Food is provided!',
              },
              {
                when: 'Thu, Jan 28, 5:30 – 6:30 PM',
                title: 'Student Panel',
                detail:
                  'RICH 101. Hear how other students prepare and make the most of fair day! Food is provided!',
              },
              {
                when: 'Fri, Jan 29, 9 AM – 12 PM',
                title: 'Career Fair Office Hours',
                detail: 'ConocoPhillips Atrium. Drop in for last-minute questions or resources.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'company-chat',
    title: 'Company Chat',
    group: 'Before the fair',
    summary: 'Meet recruiters in a smaller setting the day before the fair.',
    blocks: [
      {
        kind: 'text',
        text: 'Network with top engineering companies in a smaller, more personal setting before the Career Fair. Visit company tables at your own pace and ask about career advice, company culture, and opportunities with light refreshments. Resumes are recommended!',
      },
      {
        kind: 'facts',
        items: [
          { label: 'Date', value: 'Tuesday, February 2', icon: 'calendar' },
          { label: 'Time', value: '11:30 AM – 6:00 PM', icon: 'clock' },
          {
            label: 'Location',
            value: 'ConocoPhillips Atrium & Virginia Brown Atrium',
            icon: 'pin',
          },
          { label: 'Dress', value: 'Casual', icon: 'shirt' },
          { label: 'Registration', value: 'Not required', icon: 'clipboard' },
        ],
      },
      {
        kind: 'gallery',
        columns: 3,
        images: [
          { src: '/info/company-chat-1.jpg', alt: 'Students talking with recruiters at a Company Chat table' },
          { src: '/info/company-chat-2.jpg', alt: 'Students lined up at company tables in the atrium' },
          { src: '/info/company-chat-3.jpg', alt: 'A recruiter handing information to a student' },
        ],
      },
    ],
  },
  {
    id: 'welcome-social',
    title: 'Welcome Social',
    group: 'Before the fair',
    summary: 'An evening mixer with recruiters — no resumes, no lines.',
    blocks: [
      {
        kind: 'text',
        text: 'A reception-style evening to meet recruiters from prominent companies in your discipline. Leave your backpack and resume at home and come ready to learn about industries and opportunities!',
      },
      {
        kind: 'text',
        text: '**This isn’t a career fair:** skip the lines and keep conversations free-flowing. Paid parking is available at University Center Garage (near Koldus), Gene Stallings Garage, and West Campus Garage.',
      },
      {
        kind: 'facts',
        items: [
          { label: 'Date', value: 'Tuesday, February 2', icon: 'calendar' },
          { label: 'Time', value: '7:30 PM – 9:30 PM', icon: 'clock' },
          { label: 'Location', value: 'Clayton W. Williams, Jr. Alumni Center', icon: 'pin' },
          { label: 'Dress', value: 'Business casual', icon: 'shirt' },
        ],
      },
      {
        kind: 'gallery',
        columns: 3,
        images: [
          { src: '/info/welcome-social-1.jpg', alt: 'Students seated around tables talking at the Welcome Social' },
          { src: '/info/welcome-social-2.jpg', alt: 'A speaker presenting on stage at the Welcome Social' },
          { src: '/info/welcome-social-3.jpg', alt: 'A full banquet room of students and recruiters' },
        ],
      },
    ],
  },
  {
    id: 'itinerary',
    title: 'Fair Itinerary',
    group: 'Fair day',
    summary: 'Hour-by-hour plan for both in-person days and the virtual fair.',
    blocks: [
      {
        kind: 'text',
        text: 'Company Chat and the Welcome Social take place before the fair on Tuesday, February 2.',
      },
      {
        kind: 'agenda',
        groups: [
          {
            title: 'In-Person Fair, Day 1',
            subtitle: 'Wednesday, February 3 at Legends Event Center',
            items: [
              { when: '8:00 AM – 6:00 PM', title: 'Free shuttle from Zachry' },
              { when: '9:00 AM – 5:00 PM', title: 'Exhibition' },
            ],
          },
          {
            title: 'In-Person Fair, Day 2',
            subtitle: 'Thursday, February 4 at Legends Event Center',
            items: [
              { when: '8:00 AM – 6:00 PM', title: 'Free shuttle from Zachry' },
              { when: '9:00 AM – 5:00 PM', title: 'Exhibition' },
            ],
          },
          {
            title: 'Virtual Fair',
            subtitle: 'Friday, February 5 on HireAggies',
            items: [{ when: '9:00 AM – 5:00 PM', title: 'Virtual Career Fair' }],
          },
        ],
      },
    ],
  },
  {
    id: 'dress-code',
    title: 'Dress Code',
    group: 'Fair day',
    summary: 'What to wear, and the footwear that will get you turned away.',
    blocks: [
      {
        kind: 'text',
        text: '**Business casual is required for entry, and business professional is recommended.** Attendees represent Texas A&M as a whole; students who do not follow these guidelines will not be admitted to the in-person fair.',
      },
      {
        kind: 'gallery',
        columns: 2,
        images: [
          {
            src: '/info/dress-code.png',
            alt: 'SEC dress code graphic listing recommended attire and what is not allowed',
            caption: 'Dress code',
            zoom: true,
          },
          {
            src: '/info/prohibited-footwear.png',
            alt: 'Graphic showing prohibited sandals, bright sneakers, and patterned sneakers',
            caption: 'Prohibited footwear',
            zoom: true,
          },
          {
            src: '/info/recommended-footwear.png',
            alt: 'Graphic showing recommended dress shoes for men and women',
            caption: 'Recommended footwear',
            zoom: true,
          },
          {
            src: '/info/allowed-footwear.png',
            alt: 'Graphic showing allowed cowboy boots, ankle boots, and neutral sneakers',
            caption: 'Allowed, though not recommended',
            zoom: true,
          },
        ],
      },
      {
        kind: 'list',
        title: 'Attire',
        tone: 'do',
        items: [
          'Dress pants',
          'Dress shoes',
          'Suit, jacket, or blazer',
          'Collared shirt',
        ],
      },
      {
        kind: 'list',
        title: 'Not allowed',
        tone: 'dont',
        items: [
          'Denim',
          'Non-collared shirts (men only)',
          'Sandals, both open- and closed-toe',
          'Bright sneakers — anything not neutral-colored',
          'Patterned sneakers',
        ],
      },
      {
        kind: 'list',
        title: 'Recommended footwear',
        items: [
          'Men: neutral dress shoes (black or brown)',
          'Women: closed-toe dress shoes',
        ],
      },
      {
        kind: 'list',
        title: 'Allowed, though not recommended',
        items: [
          'Closed-toe, neutral cowboy boots',
          'Closed-toe, neutral ankle boots (e.g. Doc Martens)',
          'Non-patterned sneakers in white, black, gray, tan, or brown',
        ],
      },
      {
        kind: 'callout',
        text: 'Don’t own a pair? Students without professional attire may borrow a suit from the Texas A&M Career Closet or its pop-up before the fair.',
      },
      { kind: 'links', links: [{ label: 'Career Closet details', section: 'career-closet' }] },
    ],
  },
  {
    id: 'career-closet',
    title: 'Career Closet',
    group: 'Fair day',
    summary: 'Borrow professional attire for free, no appointment needed.',
    blocks: [
      {
        kind: 'text',
        text: 'Need a suit for the fair? The Texas A&M Career Closet lends professional attire to current Texas A&M students, with suits for men and women (skirt or pant options). It’s run by student volunteers, and no appointment is needed.',
      },
      {
        kind: 'text',
        text: 'Before the fair, the Career Closet sets up a **pop-up in the ConocoPhillips Atrium**, steps from the engineering buildings, so you can find an outfit without a trip to the MSC.',
      },
      {
        kind: 'facts',
        items: [
          { label: 'Fair pop-up dates', value: 'TBD', icon: 'calendar' },
          { label: 'Pop-up hours', value: 'TBD', icon: 'clock' },
          { label: 'Pop-up location', value: 'TBD', icon: 'pin' },
          {
            label: 'Year-round location',
            value: 'MSC L428, Mondays & Thursdays, 10 AM – 4 PM',
            icon: 'pin',
          },
          { label: 'Cost', value: 'Free to borrow, $5 dry cleaning', icon: 'tag' },
          { label: 'Who can borrow', value: 'Current Texas A&M students', icon: 'users' },
        ],
      },
      {
        kind: 'text',
        text: 'Suits are donated, so some sizes may be limited. Arrive early for the best selection.',
      },
      {
        kind: 'steps',
        steps: [
          {
            title: 'Drop in',
            body: 'No reservation needed. Help is first come, first served, and the closet fits no more than two people at a time.',
          },
          {
            title: 'Try on and check out',
            body: '**Women:** skirts and blazers in sizes 2–22W, pants 2–18. **Men:** pants 30x30–38x32, jackets 36S–52L.',
          },
          {
            title: 'Wear it for one week',
            body: 'Checkout lasts one week, including dry cleaning. Need longer? Email [operations.tamucareercloset@gmail.com](mailto:operations.tamucareercloset@gmail.com) before checkout with the subject “Extended Check-Out: (Name)”, your UIN, and the reason.',
          },
          {
            title: 'Clean and return',
            body: 'Take the suit to Park Cleaners (314 George Bush Dr.) with the $5 voucher you get at checkout, then return it with the receipt to MSC L428 during open hours.',
          },
        ],
      },
      {
        kind: 'callout',
        text: '**Good to know:** you’re responsible for up to $100 if a suit is lost or badly damaged, and not returning it can place holds on your HireAggies and Student Business Services accounts. The closet is volunteer-run and generally open during the fall and spring semesters; check its website for current dates.',
      },
      {
        kind: 'links',
        links: [
          { label: 'Career Closet website' },
          { label: 'Career Closet FAQs' },
          {
            label: 'Email the Career Closet',
            href: 'mailto:operations.tamucareercloset@gmail.com',
          },
        ],
      },
    ],
  },
  {
    id: 'shuttle-parking',
    title: 'Shuttle & Parking',
    group: 'Fair day',
    summary: 'Getting to Legends Event Center from campus.',
    blocks: [
      {
        kind: 'text',
        text: 'Legends Event Center is off campus in Bryan. **The free shuttle is the fastest option.** Rideshare is not recommended because of surge pricing during fair hours.',
      },
      {
        kind: 'cards',
        cards: [
          {
            title: 'Free bus shuttle (recommended)',
            image: {
              src: '/info/shuttle-map.jpg',
              alt: 'Campus map showing the shuttle drop-off and pick-up points near Zachry and Wisenbaker',
              zoom: true,
            },
            items: [
              'Charter buses run continuously between Wisenbaker Engineering Building (Zachry) and Legends Event Center on both in-person days.',
              'Every 7–10 minutes.',
              '8:00 AM – 6:00 PM, Feb 3–4.',
            ],
          },
          {
            title: 'Student parking',
            image: {
              src: '/info/parking-map.jpg',
              alt: 'Aerial map of parking lots around Legends Event Center',
              zoom: true,
              fit: 'contain',
            },
            items: [
              'About 1,000–1,200 spaces at and near Legends Event Center.',
              'Staff will direct you to open lots: Legends Event Center, D-Bat, TopGolf, Travis Fields, and Schulman’s Movie Bowl Grille.',
              'Some D-Bat and TopGolf spots are reserved. Shuttles also run from lots farther from the venue.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'company-search',
    title: 'Company Search',
    group: 'Fair day',
    summary: 'Find who is attending and review recruiting details.',
    blocks: [
      {
        kind: 'text',
        text: 'Look up employers, majors recruited, class years, and position types without leaving the hub. Booth numbers and job posting links will be added when they are available.',
      },
      {
        kind: 'links',
        links: [
          { label: 'Browse companies', to: '/companies' },
          { label: 'Open the booth map', to: '/map' },
          { label: 'Build a target list', to: '/lists' },
        ],
      },
    ],
  },
  {
    id: 'headshots',
    title: 'Professional Headshots',
    group: 'Fair day',
    summary: 'Free headshots taken on the fair floor.',
    blocks: [
      {
        kind: 'text',
        text: 'Complimentary professional headshots are taken during the fair at Legends Event Center (West End). Photos are available to download about 10 days after the fair.',
      },
      { kind: 'links', links: [{ label: 'Open the headshot gallery' }] },
    ],
  },
  {
    id: 'virtual-fair',
    title: 'Virtual Career Fair',
    group: 'Virtual fair',
    summary: 'Friday sessions on HireAggies, from anywhere.',
    blocks: [
      {
        kind: 'text',
        text: 'Meet leading employers from anywhere: live sessions, one-on-one recruiter chats, and on-the-spot interviews, hosted on HireAggies (12twenty).',
      },
      {
        kind: 'facts',
        items: [
          { label: 'When', value: 'Friday, February 5, 9 AM – 5 PM CST', icon: 'calendar' },
          { label: 'Where', value: 'HireAggies', icon: 'pin' },
          { label: 'RSVP', value: 'TBD', icon: 'clipboard' },
        ],
      },
      {
        kind: 'callout',
        text: 'The Career Center (209 Koldus) offers interview rooms during the fair, with on-site desktops or space for a personal device. Rooms are limited, so reservations are recommended.',
      },
      {
        kind: 'links',
        links: [
          { label: 'Watch the platform tutorial' },
          { label: 'Reserve a Career Center interview room' },
        ],
      },
    ],
  },
  {
    id: 'preparation',
    title: 'Preparation Materials',
    group: 'Prepare & get help',
    summary: 'Videos and guides to work through before fair day.',
    blocks: [
      {
        kind: 'text',
        text: 'Start with the prep video, then attend a Pre-Career Fair Week workshop.',
      },
      {
        kind: 'links',
        title: 'Watch',
        links: [
          { label: 'Career fair prep video' },
          { label: 'HireAggies tip videos on YouTube' },
        ],
      },
      { kind: 'links', title: 'Career Center', links: [{ label: 'Career Center website' }] },
      {
        kind: 'links',
        title: 'In this hub',
        links: [
          { label: 'Dress code', section: 'dress-code' },
          { label: 'Pre-Career Fair Week', section: 'pre-career-fair-week' },
          { label: 'Match my resume', to: '/resume' },
        ],
      },
    ],
  },
  {
    id: 'faqs',
    title: 'FAQs',
    group: 'Prepare & get help',
    summary: 'Quick answers to what students ask most.',
    blocks: [
      {
        kind: 'faq',
        items: [
          {
            q: 'Do I need to register before the in-person fair?',
            a: 'No. Current and former Texas A&M students do not need to pre-register for the in-person fair on February 3–4. The virtual fair on February 5 does require an RSVP on HireAggies.',
          },
          {
            q: 'What do I need to bring?',
            a: 'Your A&M student ID for entry, several printed copies of your resume, and a plan for which companies you want to meet. Alumni should bring proof of prior enrollment.',
          },
          {
            q: 'Can I wear sneakers?',
            a: 'Only non-patterned sneakers in white, black, gray, tan, or brown, and they are allowed rather than recommended. Bright or patterned sneakers and all sandals will be denied entry.',
          },
          {
            q: 'I don’t own professional attire. What are my options?',
            a: 'Borrow a suit for free from the Texas A&M Career Closet, or visit its pop-up in the ConocoPhillips Atrium before the fair. You pay only $5 for dry cleaning.',
          },
          {
            q: 'How should I get to Legends Event Center?',
            a: 'Take the free shuttle from Wisenbaker Engineering Building, which runs every 7–10 minutes from 8 AM to 6 PM on both fair days. Parking is available on site, but rideshare is not recommended because of surge pricing.',
          },
          {
            q: 'Where do I find which companies are attending?',
            a: 'Open the Companies tab in this hub for the company list and recruiting details. Use the Booth Map for the floor plan. Booth numbers and job posting links will be added when they are available.',
          },
        ],
      },
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    group: 'Prepare & get help',
    summary: 'Reach the Student Engineers’ Council career fair team.',
    blocks: [
      {
        kind: 'text',
        text: 'Questions about the fair, HireAggies registration, or accommodations? Email the Student Engineers’ Council career fair team at [careerfair@sec.tamu.edu](mailto:careerfair@sec.tamu.edu).',
      },
      {
        kind: 'links',
        links: [
          { label: 'Email the SEC career fair team', href: 'mailto:careerfair@sec.tamu.edu' },
          {
            label: 'Email the Career Closet',
            href: 'mailto:operations.tamucareercloset@gmail.com',
          },
        ],
      },
    ],
  },
]
