export interface PolicySection {
  heading: string;
  body: string;
}

export interface Policy {
  slug: string;
  title: string;
  category: string;
  lastUpdated: string;
  intro: string;
  sections: PolicySection[];
}

export const POLICIES: Policy[] = [
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    category: "POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "By accessing or using the TIGON USA website and purchasing our products or services, you agree to be bound by the following terms and conditions. Please read them carefully before proceeding.",
    sections: [
      {
        heading: "Acceptance of Terms",
        body: "By using this website or making a purchase, you confirm that you are at least 18 years of age and legally capable of entering into binding contracts. If you do not agree to these terms, please do not use our services.",
      },
      {
        heading: "Products and Pricing",
        body: "TIGON USA reserves the right to modify product specifications and pricing at any time without prior notice. Prices listed on the website are subject to change and do not include taxes, delivery fees, or other charges unless explicitly stated. All sales are subject to availability.",
      },
      {
        heading: "Payment Terms",
        body: "Full payment or approved financing must be arranged prior to delivery. TIGON USA accepts major credit cards, bank transfers, and approved financing arrangements. All transactions are processed securely through our payment providers.",
      },
      {
        heading: "Title and Risk of Loss",
        body: "Title to the vehicle transfers to the buyer upon receipt of full payment. Risk of loss or damage to the vehicle passes to the buyer upon delivery or pickup, whichever occurs first.",
      },
      {
        heading: "Warranties and Disclaimers",
        body: "New vehicles may carry manufacturer warranties as specified in the product listing. Used vehicles are sold as-is unless a written warranty is provided. TIGON USA makes no additional warranties, express or implied, regarding fitness for a particular purpose beyond what is stated in writing.",
      },
      {
        heading: "Limitation of Liability",
        body: "In no event shall TIGON USA be liable for any indirect, incidental, special, or consequential damages arising from the use or inability to use our products or services. Our total liability shall not exceed the purchase price paid for the specific product or service in question.",
      },
      {
        heading: "Governing Law",
        body: "These terms shall be governed by and construed in accordance with the laws of the Commonwealth of Pennsylvania, without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of Montgomery County, Pennsylvania.",
      },
      {
        heading: "Changes to Terms",
        body: "TIGON USA reserves the right to update these terms at any time. Continued use of our website or services following any changes constitutes acceptance of the updated terms. We encourage you to review these terms periodically.",
      },
    ],
  },
  {
    slug: "return-policy",
    title: "Return Policy",
    category: "POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA is committed to your satisfaction. Our return policy is designed to be fair and transparent for all customers purchasing new or used golf carts and accessories.",
    sections: [
      {
        heading: "New Vehicle Returns",
        body: "New golf carts may be returned within 3 business days of delivery, provided the vehicle is unused (zero miles added) and in the same condition as delivered, with all original packaging, documentation, and accessories included. A restocking fee of up to 15% of the purchase price may apply.",
      },
      {
        heading: "Used Vehicle Sales",
        body: "Used golf carts are sold as-is and are not eligible for return unless a written warranty was provided at the time of sale. We strongly encourage test drives and thorough inspections before finalizing any used vehicle purchase.",
      },
      {
        heading: "Accessories and Parts",
        body: "Accessories and parts may be returned within 30 days of purchase in their original, unopened condition with proof of purchase. Installed or modified parts cannot be returned. Electrical components are final sale.",
      },
      {
        heading: "Damaged or Defective Items",
        body: "If your vehicle or accessory arrives damaged or defective, please contact us within 48 hours of delivery at 1-844-844-6638. We will arrange inspection and, where applicable, repair or replacement at no cost to you.",
      },
      {
        heading: "Refund Processing",
        body: "Approved refunds will be processed within 10–14 business days to the original payment method. Financing arrangements will be unwound per the terms of the financing agreement. Delivery fees are non-refundable unless the return is due to our error.",
      },
      {
        heading: "How to Initiate a Return",
        body: "To initiate a return, contact your nearest TIGON USA dealership or call 1-844-844-6638. All returns require prior authorization. Unauthorized returns will not be accepted.",
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    category: "POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA respects your privacy and is committed to protecting your personal information. This policy explains what data we collect, how we use it, and your rights regarding your information.",
    sections: [
      {
        heading: "Information We Collect",
        body: "We collect information you provide directly, such as your name, email address, phone number, mailing address, and payment information when you make a purchase or contact us. We also collect browsing data including IP address, browser type, pages visited, and referring URLs through standard web analytics tools.",
      },
      {
        heading: "How We Use Your Information",
        body: "We use your information to process orders, communicate about your purchase, provide customer support, send promotional offers (with your consent), improve our website, and comply with legal obligations. We do not sell your personal data to third parties.",
      },
      {
        heading: "Cookies and Tracking",
        body: "Our website uses cookies and similar tracking technologies to enhance your experience, remember preferences, and analyze traffic. You may control cookie settings through your browser. Disabling cookies may affect certain features of our website.",
      },
      {
        heading: "Third-Party Sharing",
        body: "We may share your information with trusted service providers who assist in operating our website and business (e.g., payment processors, delivery partners, financing companies). These parties are bound by confidentiality agreements and may not use your data for their own purposes.",
      },
      {
        heading: "Data Security",
        body: "We implement industry-standard security measures including SSL encryption, secure servers, and access controls to protect your personal information. However, no transmission over the internet is 100% secure, and we cannot guarantee absolute security.",
      },
      {
        heading: "Your Rights",
        body: "You have the right to access, correct, or delete your personal information held by TIGON USA. You may also opt out of marketing communications at any time. To exercise these rights, contact us at privacy@tigonusa.com or call 1-844-844-6638.",
      },
      {
        heading: "Children's Privacy",
        body: "Our website is not directed at children under 13 years of age. We do not knowingly collect personal information from children. If you believe a child has provided us personal data, please contact us immediately.",
      },
    ],
  },
  {
    slug: "delivery-policy",
    title: "Delivery Policy",
    category: "SERVICE POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA offers reliable delivery services for golf carts across the United States. Our team works to ensure your vehicle arrives safely and on time.",
    sections: [
      {
        heading: "Delivery Coverage",
        body: "We deliver golf carts to all 50 states. Delivery timelines and fees vary based on distance from your nearest TIGON USA dealership. Local delivery within 50 miles is available from all dealership locations.",
      },
      {
        heading: "Delivery Timeframes",
        body: "Standard delivery takes 7–14 business days from the date of purchase confirmation and payment clearance. Expedited delivery options may be available at an additional cost. We will provide tracking information and an estimated delivery date once your order is dispatched.",
      },
      {
        heading: "Delivery Fees",
        body: "Delivery fees are calculated based on distance and vehicle size. Local delivery (within 50 miles) starts at $149. Long-distance delivery is quoted on a per-order basis. All fees will be disclosed before you finalize your purchase.",
      },
      {
        heading: "Curbside Delivery",
        body: "All deliveries are curbside unless white-glove delivery is arranged. The driver will unload the vehicle at the curbside of your delivery address. You are responsible for moving the cart to its final storage location. Please ensure adequate access for our delivery truck.",
      },
      {
        heading: "Delivery Inspection",
        body: "Please inspect your vehicle thoroughly at the time of delivery before signing any delivery documents. Note any damage or discrepancies on the delivery receipt. Signing without notation indicates acceptance of the vehicle in the condition delivered.",
      },
      {
        heading: "Failed Delivery Attempts",
        body: "If no one is available to receive the delivery, we will contact you to reschedule. A redelivery fee may apply for missed appointments with less than 24 hours notice. Vehicles stored at our facility pending redelivery may incur a daily storage fee after 5 business days.",
      },
    ],
  },
  {
    slug: "rental-policy",
    title: "Rental Policy",
    category: "SERVICE POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA offers short-term and long-term rental options for golf carts at select dealership locations. The following terms apply to all rental agreements.",
    sections: [
      {
        heading: "Eligibility",
        body: "Renters must be at least 21 years of age with a valid government-issued photo ID and a major credit card in their own name. A security deposit will be required at the time of rental. All renters must sign a rental agreement before taking possession of the vehicle.",
      },
      {
        heading: "Rental Periods",
        body: "Rental periods begin at the time of pickup and end at the agreed return time. Daily rentals are based on a 24-hour period. Weekly and monthly rates are available for longer-term needs. Early returns do not qualify for a refund of unused rental days.",
      },
      {
        heading: "Permitted Use",
        body: "Rental vehicles are for personal or event use only and may not be used for commercial purposes, resale, subleasing, or towing. Use is restricted to paved or improved surfaces suitable for golf carts. Off-road or beach use is prohibited unless explicitly authorized.",
      },
      {
        heading: "Damage and Liability",
        body: "The renter is responsible for all damage to the vehicle during the rental period, including collision, theft, and vandalism. We recommend reviewing your personal auto insurance or credit card coverage before renting. Optional damage protection plans are available at an additional daily fee.",
      },
      {
        heading: "Fuel and Charging",
        body: "Electric cart rentals must be returned with a battery charge level equal to or greater than at the time of rental. Gas cart rentals must be returned with a full tank. Failure to meet these requirements will result in a refueling or recharging fee.",
      },
      {
        heading: "Cancellation",
        body: "Cancellations made at least 48 hours before the rental start time will receive a full refund of any prepaid amount. Cancellations with less than 48 hours notice will forfeit one day's rental fee. No-shows forfeit the full prepaid amount.",
      },
    ],
  },
  {
    slug: "storage-policy",
    title: "Storage Policy",
    category: "SERVICE POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA offers secure, climate-controlled storage for golf carts at select dealership locations. Our storage services keep your investment protected during the off-season or whenever you need it.",
    sections: [
      {
        heading: "Storage Availability",
        body: "Storage services are available at participating TIGON USA dealerships. Availability is limited and subject to space. Contact your local dealership to inquire about current availability and pricing.",
      },
      {
        heading: "Storage Fees",
        body: "Monthly storage fees vary by location and vehicle size. Standard golf carts start at $79/month. Lifted or extended-frame vehicles may be subject to higher fees. All fees are due in advance on the first of each month.",
      },
      {
        heading: "Access Hours",
        body: "Customers may access their stored vehicles during regular dealership business hours with advance notice of at least 24 hours. After-hours access is not available. TIGON USA reserves the right to modify access hours without prior notice.",
      },
      {
        heading: "Maintenance During Storage",
        body: "TIGON USA recommends a pre-storage inspection and battery maintenance service for vehicles stored longer than 60 days. Our service team can perform these services for an additional fee. Customers who decline maintenance acknowledge potential battery degradation.",
      },
      {
        heading: "Insurance and Liability",
        body: "Vehicles are stored at the owner's risk. TIGON USA carries general facility insurance but is not responsible for damage caused by acts of nature, theft by non-employees, or pre-existing conditions. Customers are encouraged to maintain their own vehicle insurance during storage.",
      },
      {
        heading: "Termination of Storage",
        body: "Either party may terminate the storage agreement with 15 days written notice. TIGON USA reserves the right to terminate storage agreements immediately for non-payment or violation of storage terms. Unclaimed vehicles after 90 days of non-payment may be subject to lien procedures.",
      },
    ],
  },
  {
    slug: "publishing-policy",
    title: "Publishing Policy",
    category: "CONTENT POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "This policy governs all content published on the TIGON USA website, social media channels, and marketing materials. We are committed to accurate, transparent, and respectful communication.",
    sections: [
      {
        heading: "Accuracy Standards",
        body: "All published content must be factually accurate and verifiable. Vehicle specifications, pricing, and availability are updated regularly from our DMS inventory system. Any discrepancies between published information and actual inventory will be corrected promptly upon discovery.",
      },
      {
        heading: "Product Listings",
        body: "Vehicle listings include information provided by our inventory management system and may be supplemented by manufacturer specifications. Photographs may be representative of the model and color and may not reflect the exact unit in stock. We strive to provide images of the actual vehicle whenever possible.",
      },
      {
        heading: "Promotional Content",
        body: "Promotional offers, financing rates, and special pricing are time-limited and subject to change without notice. All promotions include eligibility requirements which are disclosed in the offer details. TIGON USA does not engage in misleading or deceptive advertising.",
      },
      {
        heading: "User-Generated Content",
        body: "Customer reviews and testimonials published on our website are authentic and unedited, except for the removal of profanity or personally identifiable information. We do not publish fake or incentivized reviews. Customers who submit reviews grant TIGON USA a license to display them on our platforms.",
      },
      {
        heading: "Third-Party Content",
        body: "Content from third-party sources (manufacturer descriptions, press releases) is clearly attributed. TIGON USA is not responsible for inaccuracies in third-party content but will correct known errors promptly.",
      },
    ],
  },
  {
    slug: "feedback-policy",
    title: "Feedback Policy",
    category: "CONTENT POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA values feedback from customers, partners, and the community. This policy explains how we collect, handle, and act on feedback.",
    sections: [
      {
        heading: "How to Submit Feedback",
        body: "Feedback can be submitted through our website contact form, by calling 1-844-844-6638, by emailing feedback@tigonusa.com, or in person at any TIGON USA dealership. We welcome feedback on any aspect of our products, services, website, or staff.",
      },
      {
        heading: "Acknowledgment",
        body: "We acknowledge all feedback submissions within 2 business days. Complex inquiries or complaints may take up to 10 business days for a full response. You will receive a reference number for tracking your submission.",
      },
      {
        heading: "Anonymous Feedback",
        body: "You may submit feedback anonymously. While we cannot follow up on anonymous submissions, we review all anonymous feedback and use it to identify areas for improvement. Anonymous feedback that alleges misconduct will be escalated to our compliance team.",
      },
      {
        heading: "How We Use Feedback",
        body: "Customer feedback directly informs our service improvements, staff training, and product offerings. We compile and review feedback trends monthly. Significant recurring issues are escalated to senior management for resolution.",
      },
      {
        heading: "Public Reviews",
        body: "We encourage customers to leave honest reviews on Google, Facebook, and other platforms. TIGON USA does not offer incentives for positive reviews. We respond professionally to all public reviews, including negative ones, within 5 business days.",
      },
      {
        heading: "Complaints Escalation",
        body: "If your concern is not resolved to your satisfaction, you may request escalation to a regional manager. If still unresolved, you may contact our corporate office. We are committed to fair resolution of all legitimate complaints.",
      },
    ],
  },
  {
    slug: "corrections-policy",
    title: "Corrections Policy",
    category: "CONTENT POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA is committed to accuracy and transparency. When errors occur in our published content, we correct them promptly and clearly.",
    sections: [
      {
        heading: "Scope",
        body: "This policy applies to factual errors in content published on the TIGON USA website, email communications, social media, and printed materials. It includes errors in vehicle specifications, pricing, availability, policy information, and company information.",
      },
      {
        heading: "Reporting an Error",
        body: "If you identify an error in our published content, please contact us at corrections@tigonusa.com or call 1-844-844-6638. Provide the URL or description of where the error appears, the incorrect information, and the correct information if known.",
      },
      {
        heading: "Review Process",
        body: "All reported errors are reviewed by the relevant department manager within 1 business day. Verified errors are corrected within 2 business days for website content and within 1 business day for pricing or inventory data.",
      },
      {
        heading: "Correction Transparency",
        body: "Significant corrections to published content are noted with a correction notice at the bottom of the affected page, indicating the nature of the correction and the date it was made. Minor typographical corrections are made without notation.",
      },
      {
        heading: "Pricing Errors",
        body: "In the event of a pricing error, TIGON USA reserves the right to cancel orders placed at the erroneous price. Customers who have been charged incorrectly will receive a full refund of the difference. We will notify affected customers by email within 2 business days of discovering a pricing error.",
      },
    ],
  },
  {
    slug: "diversity-policy",
    title: "Diversity Policy",
    category: "WORK POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA is committed to fostering a diverse, equitable, and inclusive workplace where every team member is valued and empowered to contribute their best.",
    sections: [
      {
        heading: "Our Commitment",
        body: "TIGON USA is an equal opportunity employer. We do not discriminate on the basis of race, color, religion, sex, national origin, age, disability, veteran status, sexual orientation, gender identity, or any other characteristic protected by law. This commitment applies to all aspects of employment including hiring, promotion, compensation, and termination.",
      },
      {
        heading: "Inclusive Hiring",
        body: "We actively seek to attract candidates from diverse backgrounds. Our job postings are distributed through channels that reach underrepresented communities. Interview panels are trained in bias-aware evaluation techniques. We evaluate all candidates solely on qualifications, skills, and experience.",
      },
      {
        heading: "Workplace Culture",
        body: "We strive to create a workplace where everyone feels respected and welcomed. Harassment, discrimination, and microaggressions of any kind are not tolerated. All team members are encouraged to report concerns without fear of retaliation through our confidential reporting channels.",
      },
      {
        heading: "Training and Development",
        body: "All managers and team leaders complete diversity and inclusion training annually. We provide equal access to professional development opportunities and mentorship programs. We track promotion rates across demographic groups to identify and address disparities.",
      },
      {
        heading: "Community Engagement",
        body: "TIGON USA engages with diverse local communities through sponsorships, partnerships, and outreach programs. We prioritize sourcing from minority- and women-owned businesses where possible. We measure and report on our diversity metrics annually.",
      },
      {
        heading: "Accountability",
        body: "Our leadership team is accountable for diversity outcomes. Diversity metrics are reviewed quarterly by the executive team. We publish an annual Staffing Report with demographic data and progress toward our diversity goals. Employees may report concerns to HR or through our anonymous ethics hotline.",
      },
    ],
  },
  {
    slug: "ethics-policy",
    title: "Ethics Policy",
    category: "WORK POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "TIGON USA operates with the highest standards of ethical conduct. This policy sets the expectations for behavior that all team members, contractors, and representatives must uphold.",
    sections: [
      {
        heading: "Honesty and Integrity",
        body: "All team members are expected to conduct business honestly, transparently, and in good faith. This includes accurate representation of products and services to customers, honest communication with colleagues, and truthful reporting of business activities. Misrepresentation of any kind is grounds for immediate termination.",
      },
      {
        heading: "Conflicts of Interest",
        body: "Team members must disclose any personal, financial, or professional relationships that could create a conflict of interest with their duties at TIGON USA. This includes outside employment, business interests, and personal relationships with vendors or customers. Undisclosed conflicts of interest are a serious breach of policy.",
      },
      {
        heading: "Customer Relations",
        body: "We treat every customer with honesty, respect, and fairness. High-pressure sales tactics, deceptive pricing, or misleading claims about products or financing are strictly prohibited. Team members must fully disclose all fees, terms, and conditions before completing any sale.",
      },
      {
        heading: "Confidentiality",
        body: "Team members must protect confidential business information, including customer data, pricing strategies, supplier agreements, and proprietary business methods. This obligation continues after employment ends. Unauthorized disclosure of confidential information may result in legal action.",
      },
      {
        heading: "Anti-Corruption",
        body: "TIGON USA prohibits bribery, kickbacks, and all forms of corruption. Team members may not offer, give, request, or accept anything of value to improperly influence a business decision. This applies to interactions with customers, vendors, government officials, and all other parties.",
      },
      {
        heading: "Reporting Violations",
        body: "Team members have a responsibility to report suspected ethics violations through our anonymous ethics hotline at ethics@tigonusa.com or by calling the confidential ethics line. All reports are investigated by our compliance team. Retaliation against anyone who reports in good faith is strictly prohibited.",
      },
    ],
  },
  {
    slug: "staffing-report",
    title: "Staffing Report",
    category: "WORK POLICES",
    lastUpdated: "January 1, 2026",
    intro:
      "This annual Staffing Report provides transparency into TIGON USA's workforce composition, hiring practices, and progress toward our diversity and inclusion goals for 2025.",
    sections: [
      {
        heading: "Workforce Overview",
        body: "As of December 31, 2025, TIGON USA employs 147 full-time and 38 part-time team members across 14 dealership locations and our corporate office in Hatfield, Pennsylvania. Our workforce spans sales, service, administration, and logistics functions.",
      },
      {
        heading: "Gender Representation",
        body: "Our workforce is comprised of 62% men and 38% women overall. In management roles, women represent 31% of positions. We are actively working to increase female representation in sales and service technician roles through targeted recruiting and mentorship initiatives.",
      },
      {
        heading: "Racial and Ethnic Diversity",
        body: "Our team reflects the diverse communities we serve. 54% of our workforce identifies as White, 19% as Hispanic or Latino, 14% as Black or African American, 8% as Asian or Pacific Islander, and 5% as multiracial or other. We are committed to further increasing diversity at all levels of the organization.",
      },
      {
        heading: "Hiring Activity",
        body: "In 2025, TIGON USA hired 43 new full-time team members. Of new hires, 47% were from historically underrepresented groups. Average time-to-hire was 18 days. Our voluntary turnover rate was 12%, down from 16% in 2024, reflecting improving workplace satisfaction.",
      },
      {
        heading: "Compensation Equity",
        body: "TIGON USA conducts an annual compensation equity review to identify and address pay disparities. In 2025, we made compensation adjustments for 7 team members to ensure equitable pay for equivalent roles. Our goal is to eliminate all statistically significant pay gaps by 2027.",
      },
      {
        heading: "Looking Ahead",
        body: "Our 2026 goals include: increasing women in management to 40%, partnering with two additional HBCUs and Hispanic-serving institutions for recruiting, launching a paid summer internship program, and achieving a 95% completion rate for annual DEI training across all locations.",
      },
    ],
  },
];

export function getPolicyBySlug(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}

export const POLICY_GROUPS = [
  {
    label: "POLICES",
    policies: POLICIES.filter((p) => p.category === "POLICES"),
  },
  {
    label: "SERVICE POLICES",
    policies: POLICIES.filter((p) => p.category === "SERVICE POLICES"),
  },
  {
    label: "CONTENT POLICES",
    policies: POLICIES.filter((p) => p.category === "CONTENT POLICES"),
  },
  {
    label: "WORK POLICES",
    policies: POLICIES.filter((p) => p.category === "WORK POLICES"),
  },
];
