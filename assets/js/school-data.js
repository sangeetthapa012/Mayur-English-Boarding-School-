/**
 * =========================================================================
 * Mayur English Boarding School — Editable Content Configuration
 * Location: Dhangadhi, Kailali, Sudurpashchim Province, Nepal
 *
 * All unverified institutional details are intentionally kept as clear,
 * editable placeholders so nothing inaccurate is ever published.
 * Replace each placeholder with officially verified information before launch.
 * =========================================================================
 */

window.SCHOOL_DATA = {
  brand: {
    name: "Mayur English Boarding School",
    motto: "Education is the light of life",
    logo: "https://i.ibb.co/vx3PY1TR/1798472496780.png",
    location: "PH35+8Q3, Dhangadhi, Sudurpashchim Province 10900, Nepal",
    established: "2050 B.S.",
    // Optional: set a verified HTTPS endpoint (e.g. Formspree / Web3Forms / custom API)
    // to deliver admission enquiries and contact messages. Leave empty for demo validation mode.
    formEndpoint: ""
  },

  /**
   * School Statistics
   * Enter a positive number for `value` (e.g. 650) to activate the animated counter.
   * Leave `value` as null to display the editable placeholder text safely.
   */
  statistics: [
    {
      id: "stat-students",
      label: "Total Students",
      value: null,
      suffix: "+",
      placeholder: "To be updated",
      note: "Replace with verified enrollment count"
    },
    {
      id: "stat-teachers",
      label: "Qualified Teachers",
      value: null,
      suffix: "+",
      placeholder: "To be updated",
      note: "Replace with verified faculty count"
    },
    {
      id: "stat-years",
      label: "Years of Experience",
      value: null,
      suffix: "+",
      placeholder: "To be updated",
      note: "Replace with verified years since founding"
    },
    {
      id: "stat-programs",
      label: "Academic Programs",
      value: null,
      suffix: "",
      placeholder: "To be updated",
      note: "Replace with confirmed academic levels"
    }
  ],

  /**
   * Why Choose Us — Institutional Commitments
   */
  whyChooseUs: [
    {
      number: "01",
      title: "Quality Education",
      description:
        "A structured academic foundation focused on clarity of concepts, English-medium proficiency, and consistent classroom preparation."
    },
    {
      number: "02",
      title: "Experienced Teachers",
      description:
        "Guided instruction led by dedicated educators committed to mentorship, patience, and attentive student progress."
    },
    {
      number: "03",
      title: "Student-Centred Learning",
      description:
        "Thoughtful pacing and classroom participation that encourage curiosity, independent thinking, and confident communication."
    },
    {
      number: "04",
      title: "Modern Learning Environment",
      description:
        "Organized classrooms and learning resources maintained to support focused study, hygiene, and active engagement."
    },
    {
      number: "05",
      title: "Discipline and Values",
      description:
        "Respect, responsibility, punctuality, and community spirit woven into daily school routines and assemblies."
    },
    {
      number: "06",
      title: "Extracurricular Activities",
      description:
        "Balanced opportunities for sports, cultural expression, public speaking, and collaborative student activities."
    }
  ],

  /**
   * Academic Programs (Editable placeholders — do not list unconfirmed grades)
   */
  academicPrograms: [
    {
      code: "Level 01",
      title: "Early Childhood / Nursery",
      grades: "Nursery · Foundation Years",
      image: "https://i.ibb.co/vxJq75rQ/FB-IMG-1798472292004.jpg",
      imageAlt: "Children in the Early Childhood and Nursery section at Mayur English Boarding School",
      imageWidth: 640,
      imageHeight: 480,
      summary:
        "A welcoming, attentive early years environment focused on joyful discovery, foundational habits, and caring guidance for young learners.",
      highlights: [
        "Insert verified subject and activity areas",
        "Insert verified medium of instruction",
        "Insert verified daily schedule details"
      ]
    },
    {
      code: "Level 02",
      title: "Classes Above Nursery",
      grades: "Grade range to be confirmed",
      image: "https://i.ibb.co/svwn1zjz/FB-IMG-1798472212733.jpg",
      imageAlt: "Students in classes above Nursery at Mayur English Boarding School",
      imageWidth: 640,
      imageHeight: 480,
      summary:
        "Structured learning for students progressing beyond Nursery, combining steady classroom instruction, values, and active participation.",
      highlights: [
        "Insert verified core curriculum focus",
        "Insert verified practical or lab exposure",
        "Insert verified co-curricular integration"
      ]
    },
    {
      code: "Level 03",
      title: "[Academic Level Name Placeholder]",
      grades: "Grade range to be confirmed",
      image: "https://i.ibb.co/XZ5RmVPp/FB-IMG-1798474944259.jpg",
      imageAlt: "Students in Level 03 at Mayur English Boarding School",
      imageWidth: 640,
      imageHeight: 480,
      summary:
        "Editable placeholder for your third confirmed academic division. Add official board affiliation and examination preparation notes here.",
      highlights: [
        "Insert verified board/curriculum details",
        "Insert verified academic guidance",
        "Insert verified evaluation framework"
      ]
    },
    {
      code: "Level 04",
      title: "[Additional Program Placeholder]",
      grades: "Availability to be confirmed",
      image: "https://i.ibb.co/HDtL7TGJ/FB-IMG-1798474956694.jpg",
      imageAlt: "Students in Level 04 at Mayur English Boarding School",
      imageWidth: 480,
      imageHeight: 640,
      summary:
        "Optional editable slot for an additional verified academic stream or level. Remove this card in assets/js/school-data.js if not applicable.",
      highlights: [
        "Insert official eligibility requirements",
        "Insert verified subject combinations",
        "Insert official counseling information"
      ]
    }
  ],

  /**
   * Academic Governance & Details
   */
  academicDetails: [
    {
      label: "Teaching Methodology",
      title: "Structured Classroom & Guided Practice",
      body: "Placeholder description: summarize the school's officially approved teaching approach, lesson planning standards, and student participation practices."
    },
    {
      label: "Curriculum Information",
      title: "[Official Curriculum Framework Placeholder]",
      body: "Publish official textbook, syllabus, and board alignment statements here once verified by the academic administration. Do not display unverified curriculum claims."
    },
    {
      label: "Examination System",
      title: "[Term Examination Schedule Placeholder]",
      body: "Add the verified number of terminal examinations, board exam preparation policies, and official grading standards followed by the school."
    },
    {
      label: "Student Assessment",
      title: "Continuous Observation & Feedback",
      body: "Replace with verified policies for homework review, periodic unit tests, practical evaluations, and parent-teacher progress consultations."
    }
  ],

  /**
   * Principal's Message (Placeholder portrait, name & editable text)
   */
  principal: {
    name: "[Principal Name Placeholder]",
    designation: "Principal · Mayur English Boarding School",
    photo: "", // Add official photo path, e.g. "./assets/images/principal.jpg"
    greeting: "Dear Parents, Guardians, and Students,",
    message: [
      "Welcome to Mayur English Boarding School, Dhangadhi. This space is reserved for the official welcome message from the Principal sharing the school's commitment to academic discipline, character development, and supportive learning.",
      "Replace this editable placeholder text in assets/js/school-data.js with the Principal's verified statement reflecting the school's history, educational philosophy, and vision for every learner in Kailali and Sudurpashchim Province."
    ],
    closing: "Warm regards,"
  },

  /**
   * School Leadership Placeholders
   */
  leadership: [
    { role: "Chairperson / Founder", name: "[Official Name Placeholder]", bio: "Add brief verified background and institutional stewardship note." },
    { role: "Principal", name: "[Official Name Placeholder]", bio: "Add verified academic qualifications and leadership experience." },
    { role: "Academic Coordinator", name: "[Official Name Placeholder]", bio: "Add verified responsibilities across departments and student mentoring." }
  ],

  /**
   * Faculty Directory (Placeholder profiles — no invented names or fake portraits)
   */
  teachers: [
    {
      name: "[Faculty Member 01]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    },
    {
      name: "[Faculty Member 02]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    },
    {
      name: "[Faculty Member 03]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    },
    {
      name: "[Faculty Member 04]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    },
    {
      name: "[Faculty Member 05]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    },
    {
      name: "[Faculty Member 06]",
      initials: "FM",
      designation: "[Designation Placeholder]",
      subject: "[Subject Department]",
      photo: "",
      bio: "Editable placeholder biography. Add verified academic qualification, teaching years, and subject focus."
    }
  ],

  /**
   * School Facilities
   * All descriptions explicitly note verification status so no unconfirmed claims are presented as fact.
   */
  facilities: [
    {
      id: "computer-education",
      title: "Computer Education",
      status: "Pending Official Confirmation",
      image: "./assets/images/computer-lab.jpg",
      imageAlt: "Illustrative modern computer education classroom",
      description:
        "Placeholder overview for computer lab capacity, guided IT classes, and verified equipment details. Confirm before publishing as final."
    },
    {
      id: "science-learning",
      title: "Science Learning",
      status: "Pending Official Confirmation",
      image: "./assets/images/science-lab.jpg",
      imageAlt: "Illustrative school science laboratory with microscopes",
      description:
        "Placeholder overview for practical science demonstrations, laboratory equipment, and safety guidelines pending school verification."
    },
    {
      id: "classrooms",
      title: "Classrooms",
      status: "Pending Official Confirmation",
      image: "./assets/images/classroom-learning.jpg",
      imageAlt: "Illustrative sunlit classroom with wooden desks",
      description:
        "Placeholder overview for well-lit, ventilated classrooms, seating arrangements, and teaching aids confirmed by the school office."
    },
    {
      id: "library-reading",
      title: "Library & Reading Space",
      status: "Pending Official Confirmation",
      image: "./assets/images/school-library.jpg",
      imageAlt: "Illustrative sunlit school library and reading hall",
      description:
        "Placeholder overview for reference collections, reading schedules, and academic books available to students once verified."
    },
    {
      id: "sports-recreation",
      title: "Sports and Recreation",
      status: "Pending Official Confirmation",
      image: "./assets/images/sports-playground.jpg",
      imageAlt: "Illustrative outdoor school sports ground and court",
      description:
        "Placeholder overview for outdoor play areas, physical education sessions, and verified athletic activities offered at the school."
    },
    {
      id: "safe-environment",
      title: "Safe Learning Environment",
      status: "Pending Official Confirmation",
      image: "https://i.ibb.co/d0cfZg5D/1798472534068.jpg",
      imageAlt: "Mayur English Boarding School building in Dhangadhi, Kailali",
      description:
        "Placeholder overview for school supervision, hygiene protocols, drinking water, and student safety standards upon official review."
    }
  ],

  /**
   * Official School Gallery (6 unique photographs — duplicate URL deduplicated)
   */
  gallery: [
    {
      id: "gal-1",
      title: "School Life & Students",
      category: "school",
      categoryLabel: "Official Photo 01",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/NdNbsRPs/FB-IMG-1798472143557.jpg",
      alt: "Official photograph of Mayur English Boarding School students and activities (1 of 6)",
      width: 639,
      height: 374
    },
    {
      id: "gal-2",
      title: "Classroom & School Moment",
      category: "school",
      categoryLabel: "Official Photo 02",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/Hfx0px7c/FB-IMG-1798471879323.jpg",
      alt: "Official photograph from Mayur English Boarding School (2 of 6)",
      width: 640,
      height: 480
    },
    {
      id: "gal-3",
      title: "School Community Gathering",
      category: "school",
      categoryLabel: "Official Photo 03",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/3yHLhBBQ/FB-IMG-1798471849639.jpg",
      alt: "Official photograph from Mayur English Boarding School (3 of 6)",
      width: 640,
      height: 360
    },
    {
      id: "gal-4",
      title: "Student Participation",
      category: "school",
      categoryLabel: "Official Photo 04",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/Ndr0JVwW/FB-IMG-1798471734370.jpg",
      alt: "Official photograph from Mayur English Boarding School (4 of 6)",
      width: 640,
      height: 339
    },
    {
      id: "gal-5",
      title: "School Day Highlights",
      category: "school",
      categoryLabel: "Official Photo 05",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/TDdxKzm7/FB-IMG-1798471770171.jpg",
      alt: "Official photograph from Mayur English Boarding School (5 of 6)",
      width: 640,
      height: 531
    },
    {
      id: "gal-6",
      title: "Learning & Togetherness",
      category: "school",
      categoryLabel: "Official Photo 06",
      caption: "Official photograph from Mayur English Boarding School, Dhangadhi.",
      image: "https://i.ibb.co/nqy2ZN9D/FB-IMG-1798471753565.jpg",
      alt: "Official photograph from Mayur English Boarding School (6 of 6)",
      width: 640,
      height: 427
    }
  ],

  /**
   * Community Voices — Testimonials
   */
  testimonials: [
    {
      quote:
        "Learning at Mayur English Boarding School has been a wonderful experience. My teachers are supportive, and I enjoy learning new things every day.",
      attribution: "Aarav Joshi",
      role: "Student"
    },
    {
      quote:
        "I am happy with the education and care provided by the school. The teachers are dedicated, and my child is growing in confidence and knowledge.",
      attribution: "Sunita Bhandari",
      role: "Parent"
    },
    {
      quote:
        "Mayur English Boarding School provides a positive learning environment. I appreciate the teachers' efforts, discipline and attention towards students.",
      attribution: "Ramesh Chand",
      role: "Parent"
    }
  ],

  /**
   * Admission FAQs
   */
  admissionFaqs: [
    {
      question: "When does the admission enquiry window open?",
      answer:
        "Official admission dates are announced each academic session by the school office. Please submit an enquiry form or visit the administrative desk in Dhangadhi for verified dates."
    },
    {
      question: "Which documents are required for admission?",
      answer:
        "Typically required records include a copy of the birth registration certificate, recent passport-size photographs, previous school transfer or character certificate (if applicable), and latest academic mark sheet. Confirm the exact checklist with the school office."
    },
    {
      question: "How can parents schedule a school visit?",
      answer:
        "Parents and guardians may request a visit through the admission enquiry form on this page or by visiting the school during verified office hours."
    },
    {
      question: "Does the online enquiry form guarantee admission or send an email immediately?",
      answer:
        "No. Submitting the enquiry form validates your details locally and demonstrates the submission workflow. To receive enquiries automatically, connect the formEndpoint setting in assets/js/school-data.js to a configured backend or email delivery service."
    }
  ],

  /**
   * Verified Contact Details (Placeholders only — do NOT invent phone/email/social URLs)
   */
  contact: {
    address: "PH35+8Q3, Dhangadhi, Sudurpashchim Province 10900, Nepal",
    wardStreet: "Kailali · Plus Code: PH35+8Q3",
    phonePrimary: "091-416099",
    phoneSecondary: "9848576723",
    email: "mayurbs@gmail.com",
    officeHours: "[Insert Verified Office Hours, e.g. Sunday – Friday]",
    mapLinkUrl: "https://maps.app.goo.gl/AXDxfCpc6WkDpPME8",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sPH35%2B8Q3+Mayur+School,+Dhangadhi,+Sudurpashchim+Province+10900!6i16",
    social: {
      facebook: "", // Add verified official Facebook URL
      instagram: "", // Add verified official Instagram URL
      youtube: "" // Add verified official YouTube URL
    }
  }
};
