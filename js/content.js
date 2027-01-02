/* ==========================================================================
   AIM COLLEGE OF EDUCATION FOR WOMEN - WEBSITE CONTENT
   ==========================================================================
   This is the only file you need to edit to change the website's words,
   photos, menu, dates, phone numbers, links and documents.

   HOW TO EDIT
   1. Change only the text between the "quote marks". Keep the commas.
   2. To use your own photo, copy it into assets/images/ and replace
          src: pic(1073)
      with
          src: "assets/images/my-photo.jpg"
      and update the alt text to describe the new photo.
   3. To add a faculty member, event, circular or gallery photo, copy a whole
      { ... } block, paste it below and change the details.
   4. Items marked  confirm: true  show a small pink tag on the website.
      When the college has checked the detail, change it to  confirm: false.
   5. "To be confirmed" tags are hidden by  showConfirmTags: false  below.
      "Sample" tags and pink notes are controlled by  showSampleNotes.
      Do this only after ALL details have been checked.

   MUST BE CONFIRMED BY THE COLLEGE BEFORE LAUNCH
   - WhatsApp: check that the mobile number set below is on WhatsApp
   - Office hours and social media links
   - Names, photos and qualifications of the chairman, management and staff
   - Facilities and committees actually available
   - Admission dates, fees, documents, events, academic calendar and circulars
   ========================================================================== */

/* Placeholder photo helper: pic(24) = photo number 24 on picsum.photos */
const pic = (id) => `https://picsum.photos/id/${id}/1200/800`;

const SITE = {

  /* ---------------------------------------------------------------- SETTINGS */
  settings: {
    showConfirmTags: false,  // true = show the "To be confirmed" tags again
    showSampleNotes: true,   // false = hide the "Sample" tags and pink notes
    confirmLabel: "To be confirmed",
    sampleLabel: "Sample",
    /* Faculty & Staff: false = hidden from the menu, footer and home page.
       Change to true when the names and qualifications are ready. */
    showFaculty: false,
    /* Opening logo animation:
       "first"  = once, when a visitor first opens the website
       "always" = on every page, every time
       "off"    = no animation */
    openingLogo: "first",
    heroSeconds: 7,          // time each homepage banner stays on screen
    applyLink: "admission.html#enquiry",
    applyLabel: "Apply Now"
  },

  /* ------------------------------------------------------ COLLEGE AND LOGO */
  college: {
    name: "AIM College of Education for Women",
    nameLine1: "AIM College of Education",
    nameLine2: "for Women, Bidar",
    logo: "assets/logo/logo.png",             // header, footer and About page
    logoFull: "assets/logo/logo-full.png",    // large version, for search engines and print
    course: "Bachelor of Education (B.Ed.)",
    footerText: "A women's teacher education college in Bidar, Karnataka, offering the two-year Bachelor of Education programme. Affiliated to Karnataka State Akkamahadevi Women's University, Vijayapura."
  },

  /* --------------------------------------------------------------- CONTACT */
  contact: {
    address: "H. No. 1-1-149 (Old), 1-1-171 (New), Rao Taleem, Bidar 585401, Karnataka, India",
    addressShort: "Rao Taleem, Bidar, Karnataka",
    addressConfirm: false,
    phone: "08482 220471",            // main number, used in the top bar and Call buttons
    phoneLink: "+918482220471",
    phoneConfirm: false,
    phones: [                         // full list, shown in the footer and contact section
      { label: "Office", number: "08482 220471", link: "+918482220471" },
      { label: "Mobile", number: "99023 94112",  link: "+919902394112" },
      { label: "Mobile", number: "94481 23937",  link: "+919448123937" }
    ],
    email: "aimbed9@gmail.com",
    emailConfirm: false,
    website: "www.aimbidar.in",
    websiteLink: "https://www.aimbidar.in/",
    hours: "Monday to Saturday, 10:00 am to 4:30 pm",
    hoursConfirm: true,
    mapEmbed: "https://www.google.com/maps?q=Rao+Taleem,+Bidar,+Karnataka+585401&output=embed",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Rao+Taleem%2C+Bidar%2C+Karnataka+585401"
  },

  /* WhatsApp button, bottom right of every page.
     number: country code and mobile number, digits only, e.g. "919876543210".
     Until a number is added, the button shows a "to be added" message. */
  whatsapp: {
    show: true,
    number: "919902394112",
    label: "WhatsApp us",
    message: "Hello, I would like to know more about B.Ed. admission at AIM College of Education for Women, Bidar.",
    pending: "The college's WhatsApp number will be added soon. Until then, please call the office."
  },

  /* Visitor counter in the footer. Real visits only: each browser is counted
     once a day. The numbers are kept by a free service (abacus.jasoncameron.dev).
     Change "site" to a new name to start again from zero. */
  visitors: {
    show: true,
    site: "aim-college-bidar",
    todayLabel: "Visitors today",
    totalLabel: "Total visitors",
    previewNote: "Counting starts when the website is online."
  },

  /* Replace each link with the college's own page. Delete any you do not use. */
  social: [
    { name: "Facebook",  icon: "facebook",  url: "https://www.facebook.com/" },
    { name: "Instagram", icon: "instagram", url: "https://www.instagram.com/" },
    { name: "YouTube",   icon: "youtube",   url: "https://www.youtube.com/" }
  ],

  /* ------------------------------------------------------------ NAVIGATION */
  navigation: [
    { label: "Home", url: "index.html" },
    { label: "About", children: [
      { label: "About College",       url: "about.html" },
      { label: "Management",          url: "management.html" },
      { label: "Vision & Mission",    url: "vision-mission.html" },
      { label: "Chairman's Message", url: "chairman-message.html" }
    ]},
    { label: "Admission", url: "admission.html" },
    { label: "Faculty & Staff", url: "faculty.html" },
    { label: "Academics", children: [
      { label: "Academic Activities",         url: "academics.html" },
      { label: "Infrastructure & Facilities", url: "facilities.html" }
    ]},
    { label: "Gallery", url: "gallery.html" },
    { label: "News", children: [
      { label: "News & Events", url: "events.html" },
      { label: "Circulars",     url: "circulars.html" }
    ]},
    { label: "Contact Us", url: "contact.html" }
  ],

  footer: {
    quickLinks: [
      { label: "About College",       url: "about.html" },
      { label: "Admission",           url: "admission.html" },
      { label: "Faculty & Staff",     url: "faculty.html" },
      { label: "Academic Activities", url: "academics.html" },
      { label: "Facilities",          url: "facilities.html" }
    ],
    moreLinks: [
      { label: "News & Events", url: "events.html" },
      { label: "Circulars",     url: "circulars.html" },
      { label: "Gallery",       url: "gallery.html" },
      { label: "Contact Us",    url: "contact.html" },
      { label: "NCTE website",  url: "https://ncte.gov.in/" }
    ],
    copyright: "AIM College of Education for Women, Bidar. All rights reserved."
  },

  /* ---------------------------------- SHORT HEADINGS, LINKS AND BUTTON TEXT */
  labels: {
    phone: "Phone",
    email: "Email",
    website: "Website",
    readMore: "Read more",
    close: "Close",
    eventContact: "Ask the college office",
    aboutMore: "Read more about the college",
    chairmanHeading: "Chairman's message",
    chairmanMore: "Read the full message",
    programmeMore: "See the full programme",
    facultyMore: "Meet all faculty and staff",
    facilitiesMore: "See all facilities",
    eventsMore: "See all news and events",
    galleryMore: "Open the full gallery",
    callOffice: "Call the office",
    visitHeading: "Visit or call us",
    messageLink: "Send us a message",
    glance: "College at a glance",
    courseDetails: "Course details",
    officeHeading: "College office",
    writeHeading: "Write to us",
    upcoming: "Coming up",
    past: "Past events",
    download: "Download PDF",
    circularsLink: "Download circulars",
    directions: "Get directions",
    photoPending: "Photo to be added",
    quickLinks: "Quick links",
    moreLinks: "More",
    contact: "Contact",
    chairmanNote: "Sample message. The chairman should review and approve the final wording."
  },

  /* ---------------------------------------- PAGE TITLES, SEO AND BANNERS
     "title" and "description" are also written in the <head> of each .html
     file so that search engines and WhatsApp previews can read them. If you
     change them here, change them there too. */
  pages: {
    home: {
      title: "AIM College of Education for Women, Bidar | B.Ed. College in Karnataka",
      description: "AIM College of Education for Women in Rao Taleem, Bidar offers a two-year, NCTE-approved B.Ed. affiliated to Karnataka State Akkamahadevi Women's University."
    },
    about: {
      title: "About the College | AIM College of Education for Women, Bidar",
      description: "AIM College of Education for Women, Bidar: established 2006-2007, managed by the Al Aziz Welfare and Charitable Trust. Our story, affiliation and college codes.",
      heading: "About the college",
      lead: "A women's college in Bidar with one purpose: preparing graduates to teach well.",
      image: { src: pic(24), alt: "An open book resting on a wooden table" }
    },
    management: {
      title: "Management | AIM College of Education for Women, Bidar",
      description: "Management and committees of AIM College of Education for Women, Bidar, and how the college is governed for its students and staff.",
      heading: "Management",
      lead: "The people and committees responsible for how the college is run.",
      image: { src: pic(201), alt: "Reading glasses and a closed laptop on a wooden desk" }
    },
    vision: {
      title: "Vision and Mission | AIM College of Education for Women, Bidar",
      description: "The vision, mission and values that guide teacher education at AIM College of Education for Women, Bidar, Karnataka.",
      heading: "Vision and mission",
      lead: "What we are working towards, and how we go about it each day.",
      image: { src: pic(17), alt: "A straight path through a green meadow towards trees" }
    },
    chairman: {
      title: "Chairman's Message | AIM College of Education for Women, Bidar",
      description: "A welcome message from the Chairman of AIM College of Education for Women, Bidar, to future B.Ed. students and their families.",
      heading: "Chairman's message",
      lead: "A word of welcome to our students and their families.",
      image: { src: pic(403), alt: "Close view of the keys of an old typewriter" }
    },
    admission: {
      title: "B.Ed. Admission: Eligibility, Procedure and Documents | AIM College, Bidar",
      description: "B.Ed. admission at AIM College of Education for Women, Bidar: eligibility, step-by-step procedure, required documents and an online enquiry form.",
      heading: "B.Ed. admission",
      lead: "Who can apply, how it works, what to bring, and how to reach us with a question.",
      image: { src: pic(180), alt: "A notebook and pen beside an open laptop" }
    },
    faculty: {
      title: "Faculty and Staff | AIM College of Education for Women, Bidar",
      description: "Meet the teaching and support staff of AIM College of Education for Women, Bidar, and the subject areas they guide in the B.Ed. programme.",
      heading: "Faculty and staff",
      lead: "The teacher educators and support staff who work with our students.",
      image: { src: pic(534), alt: "A leather notebook, a ruler and a marker on a desk" }
    },
    academics: {
      title: "Academic Activities, Internship and Calendar | AIM College, Bidar",
      description: "B.Ed. academic life at AIM College, Bidar: course structure, teaching practice, 20-week school internship, workshops, seminars and academic calendar.",
      heading: "Academic activities",
      lead: "Two years of theory, practice in real classrooms, and time to reflect on both.",
      image: { src: pic(1073), alt: "Rows of open books covering a wall" }
    },
    facilities: {
      title: "Infrastructure and Facilities | AIM College of Education for Women, Bidar",
      description: "Classrooms, library, ICT resource centre, laboratories and student spaces at AIM College of Education for Women, Bidar.",
      heading: "Infrastructure and facilities",
      lead: "The rooms and resources that support two years of learning to teach.",
      image: { src: pic(192), alt: "People seated at long tables in a hall with tall windows" }
    },
    gallery: {
      title: "Photo Gallery | AIM College of Education for Women, Bidar",
      description: "Photos of the campus, classrooms, library, activities and events at AIM College of Education for Women, Bidar.",
      heading: "Photo gallery",
      lead: "Campus, classrooms and college events in pictures.",
      image: { src: pic(454), alt: "A woman holding a camera on a neck strap" }
    },
    events: {
      title: "News and Events | AIM College of Education for Women, Bidar",
      description: "College news, observance days, workshops and upcoming events at AIM College of Education for Women, Bidar.",
      heading: "News and events",
      lead: "What is coming up at the college, and what has taken place.",
      image: { src: pic(357), alt: "Close view of the face of an alarm clock" }
    },
    circulars: {
      title: "Circulars and Notices | AIM College of Education for Women, Bidar",
      description: "Download circulars and notices from AIM College of Education for Women, Bidar: admissions, academic calendar, internship and examinations.",
      heading: "Circulars",
      lead: "Notices for students and applicants, as PDF downloads.",
      image: { src: pic(119), alt: "Books, a closed laptop and a desk calendar on a white desk" }
    },
    contact: {
      title: "Contact Us | AIM College of Education for Women, Rao Taleem, Bidar",
      description: "Address, phone, email, office hours and map for AIM College of Education for Women, Rao Taleem, Bidar, Karnataka 585401.",
      heading: "Contact us",
      lead: "Call, write or visit the college office in Rao Taleem, Bidar.",
      image: { src: pic(445), alt: "A desk with a laptop beside a bright window" }
    }
  },

  /* ----------------------------------------------------------- HERO SLIDES */
  heroSlides: [
    {
      heading: "Become the teacher a classroom remembers",
      text: "A two-year B.Ed. for women graduates, in the heart of Bidar.",
      image: { src: pic(1073), alt: "Rows of open books covering a wall" },
      primary:   { label: "Apply Now", url: "admission.html#enquiry" },
      secondary: { label: "See the programme", url: "academics.html" }
    },
    {
      heading: "Learn to teach by teaching",
      text: "Twenty weeks in real schools, with a mentor beside you, before you lead a class of your own.",
      image: { src: pic(534), alt: "A leather notebook, a ruler and a marker on a desk" },
      primary:   { label: "How internship works", url: "academics.html#internship" },
      secondary: { label: "Visit the college", url: "contact.html" }
    },
    {
      heading: "A city of learning since the 1400s",
      text: "Mahmud Gawan built his great madrasa in Bidar more than five centuries ago. We teach teachers in the same city.",
      image: { src: pic(24), alt: "An open book resting on a wooden table" },
      primary:   { label: "About the college", url: "about.html" },
      secondary: { label: "Check eligibility", url: "admission.html#eligibility" }
    }
  ],

  /* -------------------------------------------------------- NEWS TICKER */
  ticker: {
    label: "Latest news",
    items: [
      { text: "Enquiries are open for the next B.Ed. batch", url: "admission.html#enquiry" },
      { text: "50 approved seats in the two-year B.Ed. programme", url: "admission.html" },
      { text: "CET Cell code 32027, KEA college code Z256", url: "admission.html#codes" },
      { text: "International Women's Day programme on 8 March", url: "events.html" },
      { text: "Academic calendar is available to download", url: "circulars.html" }
    ]
  },

  /* ---------------------------------------------------- ANIMATED STATISTICS */
  stats: [
    { value: 50,  suffix: "",  label: "approved B.Ed. seats" },
    { value: 2,   suffix: "",  label: "years, full time" },
    { value: 20,  suffix: "",  label: "weeks of school internship" },
    { value: 200, suffix: "",  label: "working days a year, at least" }
  ],

  /* ----------------------------------------------------------------- ABOUT */
  about: {
    heading: "A college for women who want to teach",
    image: { src: pic(367), alt: "Hands holding an e-reader outdoors" },
    intro: [
      "AIM College of Education for Women is a teacher education college in Rao Taleem, Bidar. We offer one programme, the two-year Bachelor of Education, and give it our full attention.",
      "Our students are women graduates from different subjects, towns and languages. Here they study how children learn, plan and teach lessons, and spend extended time in schools before they qualify."
    ],
    highlights: [
      { icon: "graduation-cap", title: "B.Ed. programme",  text: "Bachelor of Education for women graduates" },
      { icon: "calendar-days",  title: "Two years",        text: "Full-time study with school internship" },
      { icon: "badge-check",    title: "50 seats",        text: "Approved intake, NCTE" }
    ],
    historyHeading: "Our story",
    historyConfirm: false,
    history: [
      "Bidar has long been a place of study. In the 1470s the Bahmani minister Mahmud Gawan founded a madrasa here whose library and scholars drew students from far beyond the Deccan. Its tall arches still stand in the old city.",
      "AIM College of Education for Women continues that respect for learning in a modern form. It was established in 2006-2007 and is managed by the Al Aziz Welfare and Charitable Trust.",
      "The college is affiliated to Karnataka State Akkamahadevi Women's University, Vijayapura. It is approved by the National Council for Teacher Education (NCTE) and recognised by the Government of Karnataka."
    ],
    facts: [
      { label: "College",               value: "AIM College of Education for Women" },
      { label: "Location",              value: "Rao Taleem, Bidar, Karnataka" },
      { label: "Programme",             value: "Bachelor of Education (B.Ed.)" },
      { label: "Duration",              value: "Two years, full time" },
      { label: "Approved intake",       value: "50 seats (NCTE)" },
      { label: "Established",           value: "2006-2007" },
      { label: "Managed by",            value: "Al Aziz Welfare and Charitable Trust" },
      { label: "Affiliated to",         value: "Karnataka State Akkamahadevi Women's University, Vijayapura" },
      { label: "Approved by",           value: "National Council for Teacher Education (NCTE)" },
      { label: "Recognised by",         value: "Government of Karnataka" }
    ],
    objectivesHeading: "What we want every student to leave with",
    objectivesLead: "The objectives of teacher education, as we apply them in the B.Ed. programme.",
    objectives: [
      { title: "An understanding of learners",   text: "How children and adolescents grow, think and learn, and how home and community shape them." },
      { title: "Command of subject and method",  text: "Sound knowledge of a school subject and several good ways of teaching it." },
      { title: "Confidence in the classroom",    text: "Practice in planning, explaining, questioning, managing a class and assessing fairly." },
      { title: "Commitment to inclusion",        text: "The skill to teach children of every ability, language, gender and background together." },
      { title: "Ease with technology",           text: "Sensible use of digital tools for teaching, preparation and record keeping." },
      { title: "The habit of reflection",        text: "Looking honestly at one's own lessons and improving them, year after year." }
    ]
  },

  /* ------------------------------------ RECOGNITION AND COLLEGE CODES */
  recognition: {
    heading: "Affiliation and approval",
    lead: "Established in 2006-2007 and managed by the Al Aziz Welfare and Charitable Trust.",
    approvals: [
      { icon: "graduation-cap", title: "Affiliated to", text: "Karnataka State Akkamahadevi Women's University, Vijayapura" },
      { icon: "badge-check",    title: "Approved by",   text: "National Council for Teacher Education (NCTE)" },
      { icon: "scale",          title: "Recognised by", text: "Government of Karnataka" }
    ],
    codesHeading: "College codes",
    codesLead: "Please copy the code exactly when a form asks for it.",
    codesMore: "See all college codes",
    codes: [
      { label: "CET Cell code",      value: "32027" },
      { label: "KEA college code",   value: "Z256" },
      { label: "NCTE code",          value: "APSO8852" },
      { label: "College exam code",  value: "2327" },
      { label: "UUCMS college code", value: "P05GBF0043" },
      { label: "AISHE code",         value: "C-8667" }
    ]
  },

  /* ---------------------------------------------------- VISION AND MISSION */
  vision: {
    confirm: true,
    heading: "Our vision",
    text: "To be a college where women become thoughtful, skilled and humane teachers, and through them to strengthen every school and community they serve."
  },
  mission: {
    confirm: true,
    heading: "Our mission",
    text: "To offer sound, practical and affordable teacher education to women of Bidar and the region.",
    points: [
      "Join theory with regular practice in school classrooms",
      "Encourage reading, reflection and research on teaching",
      "Prepare teachers to include every child, in any language",
      "Build confidence, leadership and professional ethics",
      "Work closely with local schools and the community"
    ]
  },
  values: {
    heading: "The values we teach by",
    items: [
      { icon: "scale",        title: "Integrity",   text: "We are honest in our work, our assessment and our dealings." },
      { icon: "heart-handshake", title: "Respect", text: "Every student, teacher and child is treated with dignity." },
      { icon: "sprout",       title: "Growth",      text: "Good teachers keep learning. So do good colleges." },
      { icon: "users-round",  title: "Service",     text: "Teaching is work done for others, and we prepare for it that way." }
    ]
  },

  /* -------------------------------------------------------------- CHAIRMAN
     Add the chairman's name, photo and approved message here.
     When they are final, change  confirm: true  to  confirm: false. */
  chairman: {
    confirm: true,
    name: "Chairman's name",
    designation: "Chairman, Al Aziz Welfare and Charitable Trust",
    photo: { src: "", alt: "" },   // e.g. { src: "assets/images/chairman.jpg", alt: "Portrait of the chairman" }
    quote: "When a woman becomes a teacher, a whole generation learns with her.",
    excerpt: "Our trust runs this college for the women of Bidar and the region who want to teach. We warmly welcome you and your family to it.",
    message: [
      "Dear students and parents,",
      "On behalf of the Al Aziz Welfare and Charitable Trust, I welcome you to AIM College of Education for Women, Bidar.",
      "The college was established in 2006-2007. Its purpose is simple: to prepare women graduates to become capable, confident and caring teachers.",
      "A good teacher shapes far more than examination results. She gives children curiosity, discipline and self-respect, and her influence stays with their families for years. That is why we see teacher education as a service to society.",
      "As a trust, our responsibility is to give students a safe and respectful place to study, and to support the staff who guide them. We ask our students to bring sincerity, regular attendance and a willingness to learn from every classroom they enter.",
      "I invite you to visit our college in Rao Taleem, meet our staff and take the first step towards a meaningful career."
    ],
    signOff: "With best wishes,"
  },

  /* ------------------------------------------------------------ MANAGEMENT */
  management: {
    heading: "Who guides the college",
    intro: "The college is run by the Al Aziz Welfare and Charitable Trust. Its managing body appoints staff, approves budgets and oversees academic standards. The principal leads the college day to day.",
    members: [
      { name: "Name to be added", role: "Chairman",        text: "Chairs the managing body and guides its long-term direction.", confirm: true },
      { name: "Name to be added", role: "Secretary",        text: "Coordinates administration, recognition and compliance work.", confirm: true },
      { name: "Name to be added", role: "Treasurer",        text: "Oversees budgets, accounts and annual audit.", confirm: true },
      { name: "Name to be added", role: "Member",           text: "Contributes educational and community experience.", confirm: true }
    ],
    committeesHeading: "College committees",
    committeesNote: "Suggested list. The college should confirm which committees are in place and add the members' names.",
    committees: [
      { icon: "shield-check",   title: "Anti-ragging committee",       text: "Prevents ragging and responds to any complaint." },
      { icon: "scale",          title: "Internal complaints committee", text: "Receives and looks into complaints of harassment." },
      { icon: "message-square", title: "Grievance redressal",          text: "Hears academic and administrative concerns from students." },
      { icon: "library",        title: "Library committee",            text: "Selects books and journals and reviews library use." },
      { icon: "drama",          title: "Cultural committee",           text: "Plans celebrations, competitions and observance days." },
      { icon: "briefcase",      title: "Placement guidance",           text: "Shares school vacancies and helps students prepare." }
    ]
  },

  /* ------------------------------------------------------------ WHY CHOOSE */
  whyChoose: {
    heading: "Why choose AIM College",
    lead: "Six reasons our students give their two years to this college.",
    items: [
      { icon: "users-round",    title: "A college for women",         text: "Study, speak up and lead in a setting built around women students." },
      { icon: "badge-check",    title: "Approved intake",             text: "50 NCTE-approved seats in the two-year B.Ed. programme." },
      { icon: "school",         title: "Practice in real schools",    text: "Observation, lesson practice and a long internship in classrooms." },
      { icon: "hand-heart",     title: "Personal guidance",           text: "Teacher educators who review your lessons with you, one by one." },
      { icon: "map-pin",        title: "In the city",                 text: "Rao Taleem is within Bidar, easy to reach from town and nearby taluks." },
      { icon: "languages",      title: "Many languages, one class",   text: "Preparation for the multilingual classrooms of the Bidar region." }
    ]
  },

  /* ---------------------------------------------------------------- COURSE */
  course: {
    heading: "The B.Ed. programme",
    lead: "The programme follows the national framework for the two-year B.Ed. and brings three kinds of learning together.",
    overview: "The Bachelor of Education prepares graduates to teach in upper primary, secondary and senior secondary classes. It is a full-time, two-year programme.",
    strands: [
      { icon: "brain",     title: "Perspectives in education",       text: "Childhood and growing up, learning and teaching, education in Indian society, gender, inclusion and assessment." },
      { icon: "book-open", title: "Curriculum and pedagogy",         text: "Your school subjects and how to teach them: languages, mathematics, sciences and social sciences." },
      { icon: "school",    title: "Engagement with the field",       text: "Observation, teaching practice, internship, community work and activities that build professional skill." }
    ],
    years: [
      { title: "First year",  points: ["Foundations of education and learning", "Introduction to teaching your subjects", "Micro-teaching and simulated lessons", "Four weeks of school observation and practice"] },
      { title: "Second year", points: ["Sixteen weeks of school internship", "Assessment, inclusion and school management", "Action research or a classroom project", "Portfolio, viva and final examinations"] }
    ],
    yearsNote: "The exact papers and semester plan are set by Karnataka State Akkamahadevi Women's University, Vijayapura. The college should confirm the current syllabus.",
    facts: [
      { label: "Award",           value: "Bachelor of Education (B.Ed.)" },
      { label: "Duration",        value: "Two academic years, full time" },
      { label: "Maximum period",  value: "Three years from the date of admission" },
      { label: "Approved intake", value: "50 seats" },
      { label: "Working days",    value: "At least 200 a year, not counting admission and examinations" },
      { label: "Attendance",      value: "At least 80% for course work and 90% for internship" },
      { label: "Medium",          value: "Add medium of instruction", confirm: true },
      { label: "Fees",            value: "Add approved fee structure", confirm: true }
    ],
    capacitiesHeading: "Building professional skill",
    capacities: [
      { icon: "book-marked", title: "Reading and reflecting on texts", text: "Reading different kinds of writing closely and responding to it." },
      { icon: "palette",     title: "Drama and art in education",      text: "Using the arts to make lessons memorable." },
      { icon: "monitor",     title: "Understanding ICT",               text: "Choosing and using digital tools with judgement." },
      { icon: "sparkles",    title: "Understanding the self",          text: "Self-awareness, communication, yoga and well-being." }
    ]
  },

  /* ------------------------------------------------------------- ADMISSION */
  admission: {
    eligibilityHeading: "Who can apply",
    eligibility: [
      "Women candidates only",
      "At least 50% marks in a bachelor's degree or a master's degree in sciences, social sciences or humanities",
      "Or at least 55% marks in a bachelor's degree in engineering or technology with specialisation in science and mathematics",
      "Or an equivalent qualification",
      "Reservation and relaxation for SC, ST, OBC, PWD and other categories as per government rules"
    ],
    eligibilityNote: "Based on NCTE norms for the B.Ed. programme. State and university rules can change, so please check the current year's notification with the college office.",
    procedureHeading: "How admission works",
    procedureConfirm: true,
    procedure: [
      { title: "Send an enquiry",        text: "Use the form on this page, or call or visit the college office with your questions." },
      { title: "Check your eligibility", text: "Bring your degree marks cards. The office will check them against the current rules." },
      { title: "Submit your application",text: "Fill in the application for government-quota or management-quota seats before the notified last date." },
      { title: "Document verification",  text: "Bring originals and photocopies. Allotted candidates follow the state's counselling schedule." },
      { title: "Confirm your seat",      text: "Pay the approved fee, collect your receipt and complete the admission form." },
      { title: "Attend orientation",     text: "Meet your teachers, collect the timetable and begin the first year." }
    ],
    documentsHeading: "Documents to bring",
    documentsNote: "Originals for verification, plus two sets of self-attested photocopies. The college should confirm the final list.",
    documents: [
      "SSLC or 10th standard marks card",
      "PUC or 12th standard marks card",
      "Degree marks cards for all years or semesters",
      "Degree or provisional certificate",
      "Postgraduate marks cards, if any",
      "Transfer certificate",
      "Migration certificate, if from another university",
      "Caste and income certificate, if applicable",
      "Study or domicile certificate, if applicable",
      "Aadhaar card copy",
      "Recent passport-size photographs"
    ],
    enquiryHeading: "Admission enquiry",
    enquiryText: "Tell us a little about yourself and what you would like to know.",
    ctaHeading: "Thinking about a B.Ed.?",
    ctaText: "Send us your question, or come and see the college. We are happy to talk it through with you and your family."
  },

  /* ----------------------------------------------------------------- FORMS */
  forms: {
    /* >>> TO RECEIVE BOTH FORMS BY EMAIL: PASTE YOUR KEY HERE <<<
       1. Open https://web3forms.com and create a free Access Key using the
          Gmail address that should receive the forms.
       2. The key arrives in that mailbox. Paste it between the quote marks.
       "contact" may stay empty: it then uses the enquiry key too. For a
       different mailbox, create a second key with that address.
       Until a key is added, visitors can send by email or WhatsApp instead. */
    accessKey: {
      enquiry: "",      // Admission enquiry form
      contact: ""       // Contact Us form
    },
    /* Address used by the "Send by email" button */
    sendTo: {
      enquiry: "aimbed9@gmail.com",
      contact: "aimbed9@gmail.com"
    },
    emailSubject: {
      enquiry: "New B.Ed. admission enquiry from the website",
      contact: "New message from the website contact form"
    },

    qualifications: ["B.A.", "B.Sc.", "B.Com.", "B.B.A. or B.C.A.", "B.E. or B.Tech.", "Master's degree", "Final-year degree student", "Other"],
    /* rule can be: name, phone, email, percent, message, or left out */
    enquiryFields: [
      { id: "e-name",  label: "Full name", required: true, rule: "name", auto: "name" },
      { id: "e-phone", label: "Mobile number", required: true, rule: "phone", type: "tel", mode: "tel", auto: "tel" },
      { id: "e-email", label: "Email", rule: "email", type: "email", auto: "email" },
      { id: "e-qual",  label: "Highest qualification", required: true, type: "select", options: "qualifications" },
      { id: "e-marks", label: "Degree marks (%)", rule: "percent", mode: "decimal" },
      { id: "e-town",  label: "Town or taluk", auto: "address-level2" },
      { id: "e-msg",   label: "Your question", type: "textarea", wide: true }
    ],
    contactFields: [
      { id: "c-name",    label: "Full name", required: true, rule: "name", auto: "name" },
      { id: "c-phone",   label: "Mobile number", rule: "phone", type: "tel", mode: "tel", auto: "tel" },
      { id: "c-email",   label: "Email", required: true, rule: "email", type: "email", auto: "email" },
      { id: "c-subject", label: "Subject", required: true },
      { id: "c-msg",     label: "Message", required: true, rule: "message", type: "textarea", wide: true }
    ],
    enquiryButton: "Send enquiry",
    contactButton: "Send message",
    sending: "Sending...",
    successHeading: "Thank you. Your message has been sent.",
    successText: "The college office will read it and reply to you. For anything urgent, please call.",
    failHeading: "Your message could not be sent",
    failText: "Your answers are still in the form. Please try again, or send them another way:",
    chooseHeading: "Almost done. Choose how to send it",
    chooseText: "Your details are ready. Tap a button, then press Send:",
    previewHeading: "Your form is filled in correctly",
    previewText: "Nothing has been sent, because forms only work when the website is online.",
    byEmail: "Send by email",
    byWhatsapp: "Send on WhatsApp",
    privacy: "Your details are used only to answer your message. Online sending uses Web3Forms."
  },

  /* --------------------------------------------------------------- FACULTY
     Add names, photos and qualifications only from college records.
     photo: "" shows an icon. Use photo: "assets/images/name.jpg" for a photo. */
  faculty: {
    heading: "Our teacher educators",
    lead: "Every student is guided by staff for the foundations of education and for her own school subjects.",
    note: "Names, photos and qualifications will be published once the college has confirmed them.",
    teaching: [
      { name: "Name to be added", role: "Principal",           area: "Educational leadership",      icon: "graduation-cap", qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Assistant Professor", area: "Perspectives in education",   icon: "brain",          qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Assistant Professor", area: "Pedagogy of languages",       icon: "languages",      qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Assistant Professor", area: "Pedagogy of mathematics",     icon: "sigma",          qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Assistant Professor", area: "Pedagogy of sciences",        icon: "flask-conical",  qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Assistant Professor", area: "Pedagogy of social sciences", icon: "globe",          qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Instructor",          area: "Health and physical education", icon: "dumbbell",     qualification: "Qualification to be added", photo: "", confirm: true },
      { name: "Name to be added", role: "Instructor",          area: "Fine and performing arts",    icon: "palette",        qualification: "Qualification to be added", photo: "", confirm: true }
    ],
    supportHeading: "Library, laboratory and office staff",
    support: [
      { name: "Name to be added", role: "Librarian",            confirm: true },
      { name: "Name to be added", role: "Laboratory assistant", confirm: true },
      { name: "Name to be added", role: "Office superintendent", confirm: true },
      { name: "Name to be added", role: "Accounts assistant",   confirm: true }
    ]
  },

  /* ------------------------------------------------------------- ACADEMICS */
  academics: {
    internshipHeading: "Teaching practice and internship",
    internshipLead: "Students move into the classroom in stages, with feedback at each one.",
    internship: [
      { title: "Observe",        text: "Visit schools, watch experienced teachers and keep an observation record." },
      { title: "Micro-teach",    text: "Practise one skill at a time, such as questioning, in short lessons to classmates." },
      { title: "Practise",       text: "Teach full lessons in partner schools, watched and discussed by a teacher educator." },
      { title: "Intern",         text: "Join a school for an extended period, taking classes and sharing in school life." },
      { title: "Reflect",        text: "Bring back lesson plans, a reflective journal and a portfolio for review." }
    ],
    internshipFacts: [
      { value: "4 weeks",  label: "of school engagement in the first year" },
      { value: "16 weeks", label: "of internship in the second year" },
      { value: "90%",      label: "minimum attendance during internship" }
    ],
    internshipNote: "Partner schools: the college should add the names of its practice schools here.",
    activitiesHeading: "Workshops, seminars and activities",
    activitiesNote: "Typical activities. The college should keep those it runs and add its own.",
    activities: [
      { icon: "presentation",  title: "Teaching aids workshop",     text: "Making charts, models and low-cost materials for lessons." },
      { icon: "notebook-pen",  title: "Lesson planning clinic",     text: "Writing, sharing and improving lesson plans together." },
      { icon: "mic",           title: "Student seminars",           text: "Each student presents a topic and leads the discussion." },
      { icon: "monitor",       title: "Digital classroom sessions", text: "Slides, video and free tools for school subjects." },
      { icon: "handshake",     title: "Community engagement",       text: "Visits, surveys and awareness work in the neighbourhood." },
      { icon: "drama",         title: "Cultural and literary days", text: "Debate, essay, art, music and drama." },
      { icon: "bus",           title: "Educational visits",         text: "Trips to schools, special schools and heritage sites in Bidar." },
      { icon: "target",        title: "TET preparation guidance",   text: "Support for candidates planning to take teacher eligibility tests." }
    ],
    calendarHeading: "Academic calendar",
    calendarNote: "Sample plan. Replace it with the calendar issued by Karnataka State Akkamahadevi Women's University.",
    calendar: [
      { month: "August",             first: "Admissions and orientation",               second: "Second-year classes begin" },
      { month: "September",          first: "Teachers' Day and start of course work",    second: "Internship preparation" },
      { month: "October to November",first: "Micro-teaching practice",                  second: "School internship, part one" },
      { month: "December",           first: "Internal assessment",                      second: "School internship, part two" },
      { month: "January",            first: "Semester examinations",                    second: "Internship review and examinations" },
      { month: "February to March",  first: "School observation and practice lessons",   second: "Action research and seminars" },
      { month: "April",              first: "Workshops and cultural events",            second: "Portfolio submission" },
      { month: "May to June",        first: "Revision and semester examinations",       second: "Viva and final examinations" }
    ]
  },

  /* ------------------------------------------------------------ FACILITIES */
  facilities: {
    heading: "Spaces to study, practise and prepare",
    lead: "Rooms and resources that a B.Ed. student uses every week.",
    note: "Sample descriptions and placeholder photos. The college should confirm each facility and add its own pictures.",
    items: [
      { icon: "library",       title: "Library and reading room",   text: "Textbooks, reference works, journals and a quiet place to read.",           image: { src: pic(24),  alt: "An open book on a wooden table" } },
      { icon: "presentation",  title: "Classrooms",                 text: "Rooms arranged for lectures, group work and practice lessons.",            image: { src: pic(192), alt: "People seated at long tables in a hall with tall windows" } },
      { icon: "monitor",       title: "ICT resource centre",        text: "Computers, projector and internet for lesson preparation.",                image: { src: pic(60),  alt: "A desktop computer, tablet and notebook on a dark desk" } },
      { icon: "flask-conical", title: "Science and maths resources", text: "Apparatus and models for demonstrating school-level concepts.",           image: { src: pic(534), alt: "A leather notebook, a ruler and a marker on a desk" } },
      { icon: "brain",         title: "Psychology laboratory",      text: "Tests and materials for understanding learners.",                          image: { src: pic(201), alt: "Reading glasses on a closed laptop" } },
      { icon: "languages",     title: "Language practice",          text: "Listening, speaking and reading practice for future language teachers.",   image: { src: pic(367), alt: "Hands holding an e-reader" } },
      { icon: "palette",       title: "Art and craft room",         text: "Space to design teaching aids and explore the arts.",                      image: { src: pic(454), alt: "A woman holding a camera" } },
      { icon: "coffee",        title: "Students' common room",      text: "A place to rest and talk between classes.",                                image: { src: pic(42),  alt: "Cups on a long wooden table by a window" } }
    ],
    supportHeading: "Also on campus",
    support: ["Multipurpose hall", "Seminar room", "Physical education equipment", "Drinking water", "Separate washrooms", "First-aid support", "Notice boards and circulars", "Office help desk"]
  },

  /* ------------------------------------------------------- NEWS AND EVENTS
     date format: "YYYY-MM-DD". Upcoming or past is worked out automatically.
     text    = short summary on the card
     details = full story in the "Read more" popup, one "paragraph" per line
     time and venue are optional */
  events: {
    heading: "News and events",
    items: [
      { date: "2027-03-08", category: "Observance", title: "International Women's Day",              text: "Talks by women educators, student presentations and an open discussion on women in teaching.",
        time: "10:30 am", venue: "College hall",
        details: [
          "The programme opens with a welcome by the student council and a talk by women educators from the region about their own journeys into teaching.",
          "Students will then present short papers and posters on women who changed education in India. The day closes with an open discussion on the opportunities and challenges women teachers meet today.",
          "All students and staff are invited. Families are welcome."
        ],
        image: { src: pic(769), alt: "Pink and blue dusk sky above dark hills" }, confirm: true },
      { date: "2027-02-21", category: "Observance", title: "International Mother Language Day",      text: "Readings and songs in the languages our students speak at home, and a session on teaching multilingual classes.",
        time: "11:00 am", venue: "Seminar room",
        details: [
          "Students will read poems, stories and proverbs in the languages they speak at home, and explain what each one means to them.",
          "A short session follows on teaching in a multilingual classroom: how a child's first language can help her learn a second, and simple ways to welcome every language in a lesson.",
          "Students who wish to take part may give their names to the cultural committee."
        ],
        image: { src: pic(1073), alt: "Rows of open books covering a wall" }, confirm: true },
      { date: "2027-02-10", category: "Workshop",   title: "Workshop on low-cost teaching aids",     text: "A hands-on day making charts, models and activity cards for upper primary and secondary lessons.",
        time: "10:00 am to 3:30 pm", venue: "Art and craft room",
        details: [
          "Good teaching aids do not need a large budget. In this workshop students will make charts, working models, flash cards and activity kits from paper, card and everyday materials.",
          "Each group will choose one school topic, design an aid for it and demonstrate it to the others. The best models will be kept in the college resource room.",
          "Please bring scissors, a ruler, glue and any waste material you would like to reuse."
        ],
        image: { src: pic(534), alt: "A leather notebook, a ruler and a marker on a desk" }, confirm: true },
      { date: "2027-01-26", category: "Celebration", title: "Republic Day",                         text: "Flag hoisting, followed by a short programme on constitutional values in the classroom.",
        time: "8:30 am", venue: "College grounds",
        details: [
          "The national flag will be hoisted in the morning, followed by the national anthem and an address by the principal.",
          "Students will present patriotic songs and a short talk on how the values of the Constitution, such as equality, liberty and fraternity, can be practised in an ordinary classroom.",
          "All students and staff are requested to be present by 8:15 am."
        ],
        image: { src: pic(17), alt: "A straight path through a green meadow" }, confirm: true },
      { date: "2026-12-14", category: "Academics",  title: "Micro-teaching demonstration week",      text: "First-year students practised questioning, explaining and blackboard work, with feedback from staff.",
        time: "College hours", venue: "Classrooms",
        details: [
          "During the week, first-year students each taught short lessons to a small group of classmates, working on one teaching skill at a time.",
          "The skills covered were introducing a lesson, asking questions, explaining with examples and using the blackboard. Teacher educators and classmates gave feedback after each lesson, and students taught again with improvements.",
          "The week prepared students for their first practice lessons in schools."
        ],
        image: { src: pic(180), alt: "A notebook and pen beside an open laptop" }, confirm: true },
      { date: "2026-11-11", category: "Observance", title: "National Education Day",                 text: "Essay and speech competitions remembering Maulana Abul Kalam Azad, India's first education minister.",
        time: "11:00 am", venue: "College hall",
        details: [
          "National Education Day is observed on 11 November, the birth anniversary of Maulana Abul Kalam Azad, independent India's first education minister.",
          "Students took part in essay and speech competitions on the right to education and the role of the teacher in nation building.",
          "The programme ended with a reading from his writings on education."
        ],
        image: { src: pic(403), alt: "Close view of typewriter keys" }, confirm: true }
    ]
  },

  /* --------------------------------------------------------------- GALLERY
     "category" must match one of the names in categories. */
  gallery: {
    heading: "Life at the college",
    note: "These are placeholder photos. Replace them with the college's own pictures.",
    categories: ["Campus", "Classroom", "Library", "Activities", "Events"],
    images: [
      { category: "Library",    caption: "Reading hour",              src: pic(24),   alt: "An open book on a wooden table" },
      { category: "Classroom",  caption: "Group discussion",          src: pic(192),  alt: "People seated at long tables in a hall with tall windows" },
      { category: "Activities", caption: "Teaching aids workshop",    src: pic(534),  alt: "A leather notebook, a ruler and a marker on a desk" },
      { category: "Library",    caption: "Book exhibition",           src: pic(1073), alt: "Rows of open books covering a wall" },
      { category: "Campus",     caption: "Garden path",               src: pic(17),   alt: "A straight path through a green meadow" },
      { category: "Classroom",  caption: "Lesson planning",           src: pic(180),  alt: "A notebook and pen beside an open laptop" },
      { category: "Events",     caption: "Photography club",          src: pic(454),  alt: "A woman holding a camera on a neck strap" },
      { category: "Activities", caption: "Digital classroom session", src: pic(60),   alt: "A desktop computer, tablet and notebook on a dark desk" },
      { category: "Campus",     caption: "Study corner",              src: pic(445),  alt: "A desk with a laptop beside a bright window" },
      { category: "Library",    caption: "Digital reading",           src: pic(367),  alt: "Hands holding an e-reader outdoors" },
      { category: "Events",     caption: "Creative writing day",      src: pic(403),  alt: "Close view of typewriter keys" },
      { category: "Campus",     caption: "Evening over the hills",    src: pic(769),  alt: "Pink and blue dusk sky above dark hills" }
    ]
  },

  /* ------------------------------------------------------------- CIRCULARS
     Put your PDF in assets/documents/ and write its file name in "file". */
  circulars: {
    note: "The PDF files are sample documents. Replace them with the college's official circulars.",
    items: [
      { date: "2026-12-28", category: "Admission",   title: "Admission enquiry notice for the next B.Ed. batch", file: "assets/documents/admission-enquiry-notice.pdf", confirm: true },
      { date: "2026-12-21", category: "Academic",    title: "Academic calendar",                               file: "assets/documents/academic-calendar.pdf", confirm: true },
      { date: "2026-12-15", category: "Academic",    title: "School internship guidelines for second-year students", file: "assets/documents/internship-guidelines.pdf", confirm: true },
      { date: "2026-12-07", category: "Examination", title: "Internal assessment schedule",                    file: "assets/documents/internal-assessment-schedule.pdf", confirm: true },
      { date: "2026-11-30", category: "Student life", title: "Anti-ragging notice",                            file: "assets/documents/anti-ragging-notice.pdf", confirm: true }
    ]
  }
};
