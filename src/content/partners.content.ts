export interface PartnerProfile {
  address?: string
  training: string
  consulting: string
  success: string
  skills: string
  awards: string
  education: string
}

export interface StrategicPartner {
  id: string
  name: string
  fullName: string
  role: string
  category: 'Technology' | 'Institutional' | 'International Trade' | 'Training & Consulting'
  logo: string
  regOrLocation?: string
  description: string
  highlights: string[]
  profile?: PartnerProfile
}

export const STRATEGIC_PARTNERS: StrategicPartner[] = [
  {
    id: 'brainstorm-it',
    name: 'Brainstorm IT Solutions',
    fullName: 'Brainstorm IT Solutions Ltd',
    role: 'Technology & Digital Infrastructure Partner',
    category: 'Technology',
    logo: '/branding/partners/brainstorm-it-solutions.png',
    regOrLocation: 'RC 827030',
    description:
      'Brainstorm IT Solutions serves as the core technology and digital systems partner for Adesewa Concept Ltd, engineering the enterprise web architecture, secure digital registries, and platform solutions powering the AVC agribusiness ecosystem.',
    highlights: [
      'Digital infrastructure & platform engineering',
      'Agribusiness database and member registry architecture',
      'Secure enterprise technology deployment',
    ],
  },
  {
    id: 'commonwealth-pennsylvania',
    name: 'Commonwealth of Pennsylvania',
    fullName: 'Commonwealth of Pennsylvania, USA',
    role: 'Institutional & Bilateral Trade Partner',
    category: 'Institutional',
    logo: '/branding/partners/commonwealth-of-pennsylvania.jpg',
    regOrLocation: 'United States of America',
    description:
      'The Commonwealth of Pennsylvania collaborates with Adesewa Concept Ltd to advance transatlantic agricultural trade relationships, institutional linkages, and cross-border commercial opportunities connecting Pennsylvania and African agribusinesses.',
    highlights: [
      'Transatlantic agricultural trade dialogue & linkages',
      'Institutional economic development cooperation',
      'Cross-border commercial engagement and market access',
    ],
  },
  {
    id: 'acbc',
    name: 'African & Caribbean Business Council',
    fullName: 'African & Caribbean Business Council (ACBC)',
    role: 'International Trade & Diaspora Economic Council',
    category: 'International Trade',
    logo: '/branding/partners/african-caribbean-business-council.jpg',
    regOrLocation: 'Greater Philadelphia & International',
    description:
      'The African & Caribbean Business Council facilitates commercial bridges, trade missions, export development, and bilateral investment channels between African agribusiness leaders and the international diaspora business community.',
    highlights: [
      'International trade missions and export development',
      'Bilateral commercial networks & investment forums',
      'Diaspora capital mobilization for agricultural value chains',
    ],
  },
  {
    id: 'morrison-group',
    name: 'Morrison Group LLC',
    fullName: 'Morrison Group LLC',
    role: 'Training, Business Consulting & Trade Partner',
    category: 'Training & Consulting',
    logo: '/branding/partners/morrison-group.png',
    regOrLocation: 'Derby, CT, USA',
    description:
      'Morrison Group LLC is a diversified company with interests in agriculture, training, hair care, and business consulting, forging stronger business and cultural relationships between the United States and fast-growing African markets.',
    highlights: [
      'In-person seminars & virtual executive/youth training (20+ years experience)',
      'U.S.–Africa trade missions & export representation (Ghana, Nigeria, Kenya, Botswana, South Africa)',
      'ACBC Award for Entrepreneurship (2017) & WorkPlace Program Partner of the Year (2013–2015)',
    ],
    profile: {
      address: '101 Elizabeth Street, Derby, CT 06418, USA',
      training:
        'Whether you want to hold in-person seminars for new staff or hold online training sessions, the Morrison Group has you covered. Projects have ranged from inner-city youth programs and university engagements to C-level training, delivered on-site or virtually.',
      consulting:
        'Morrison Group LLC is a diversified company with interests in agriculture, training, hair care, and business consulting. Mr. Morrison initially traveled to Ghana, Burkina Faso, and Nigeria as a member of the African & Caribbean Business Council sponsored trade mission starting in 2012, and has since traveled to Kenya, Swaziland, Botswana, and South Africa individually and with sponsored trade groups to forge stronger U.S.–Africa business and cultural relationships.',
      success:
        'Recent successes in Africa include establishing hair care product and bed linen distribution. Morrison Group represents American-based clients seeking to export to African markets across telecommunications, designer footwear, food, and alcoholic beverages, backed by 20+ years of experience in sales, marketing, customer service, leadership, and entrepreneurship.',
      skills:
        'Experienced domestic and international speaker, panel member, and lecturer—including “Africa & Its Emerging Markets” at Colgate University, FHI360 Entrepreneurship and Mentoring Conference (Gaborone, Botswana), Housatonic Community College, The WorkPlace, Inc., Health CareeRx Academy, Manchester Community College, NASAP Conference, Fairfield University, Central Connecticut State University, INROADS, AmeriCorps, The Hotchkiss School, New England Tour of Success, and Kingswood Oxford School.',
      awards:
        'The WorkPlace Inc. (Bridgeport, Connecticut, USA) Program Partner of the Year (2013, 2014, 2015) and African & Caribbean Business Council (Philadelphia, Pennsylvania, USA) Award for Entrepreneurship (2017).',
      education:
        'Bachelor of Arts degree in Economics from Colgate University, USA.',
    },
  },
]

export const PARTNERS_CONTENT = {
  headline: 'Strategic Collaboration for Inclusive African Agribusiness Growth',
  subheadline:
    'ACL welcomes collaboration with organisations seeking to support African enterprise development, agricultural productivity, financial inclusion and stronger food systems.',
  overview:
    'Partners can contribute through programme sponsorship, technical expertise, mentorship, financing pathways, market linkages, digital tools, research and state-level implementation support. ACL offers an active community engagement platform through which partners can reach agribusiness owners, understand their needs and develop targeted interventions.',
  partnerCategories: [
    {
      id: 'financial-institutions',
      title: 'Commercial Banks & Financial Institutions',
      description:
        'Access a pre-screened pipeline of agribusinesses undergoing structured profiling and governance preparation to reduce credit risk and accelerate agricultural loan deployment.',
      benefits: [
        'De-risked borrower pipeline with verified operational records',
        'Direct deal-room engagement at AAIRI Investor Forums',
        'Collaborative financial literacy and credit preparation programmes',
      ],
      icon: 'Building2',
    },
    {
      id: 'dfis-donors',
      title: 'Development Finance Institutions & Donors',
      description:
        'Deliver targeted agricultural development interventions with measurable grassroots impact, mobilizing women, youth, and rural communities across 19 Nigerian states.',
      benefits: [
        'Extensive on-the-ground network of over 2,000 agribusiness owners',
        'Audited milestone tracking and transparent impact reporting',
        'Alignment with UN Sustainable Development Goals (SDG 1, 2, 5, 8, 17)',
      ],
      icon: 'Globe',
    },
    {
      id: 'offtakers-buyers',
      title: 'Commercial Off-Takers & Agro-Processors',
      description:
        'Secure reliable, aggregated supply chains of quality agricultural produce from committed, profiled primary producers and cooperatives.',
      benefits: [
        'Direct contract farming and outgrower coordination',
        'Standardized post-harvest handling and traceability',
        'Reduced supply-chain volatility and fulfillment assurance',
      ],
      icon: 'Truck',
    },
    {
      id: 'tech-academic',
      title: 'Technical Experts & Academic Institutions',
      description:
        'Bring agricultural research, climate-smart agronomy, and digital tools directly into active commercial farm practices and community masterclasses.',
      benefits: [
        'Direct field application of agricultural research and innovations',
        'Curriculum co-creation for the AVC Learning Programme',
        'Collaborative data research on African agribusiness economics',
      ],
      icon: 'GraduationCap',
    },
  ],
  prospectiveInitiatives: [
    {
      partner: 'Development Bank of Nigeria (DBN)',
      status: 'Prospective Partnership',
      focus: 'State-Based Capacity Building & Financial Partnerships',
      description:
        'ACL is developing a coordinated approach to capacity building across the 19 states represented in its network. A proposed partnership with the Development Bank of Nigeria seeks financial sponsorship and technical support for community-focused training.',
    },
    {
      partner: 'Women Entrepreneurship Forum Africa (WEFA) Nigeria',
      status: 'Institutional Ecosystem Alignment',
      focus: 'Inclusive Value Chain Integration for Female Agri-Entrepreneurs',
      description:
        'Through Princess Adesola Debbie Daramola’s leadership as President of Agribusiness and Value Chain at WEFA Nigeria, proposed paid-member opportunities include connections with the WEFA Nigeria ecosystem, subject to agreed arrangements.',
    },
  ],
}
