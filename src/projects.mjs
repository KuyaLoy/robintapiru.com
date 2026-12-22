// Every project on the site. `part` and `did` say what Robin did, never more than the project records show.
// page: true makes a project page (needs title, text, part, built, seo, did). No url: the card has no link.
// wide: true shows a landing page as a desktop shot in the second row of its group.
// shows: what the main shots show when it is not the home page.
// also: the slug of a landing page for the same client, shown on the project page.
// Screenshots: <slug>-home, <slug>-phone and (when `inner` is set) <slug>-inner, made by src/images.py.
import { more } from './more.mjs';

export const groups = [
  { id: 'gulf', title: 'UAE and the Gulf', lead: 'Agency projects I’ve built or worked on, for clients in Dubai, the rest of the UAE and the GCC.' },
  { id: 'websites', title: 'Websites', lead: 'Agency projects, and I’m the developer. The design team draws them, I build them. Open a project to see my exact part.' },
  { id: 'landing', title: 'Landing pages', lead: 'Agency pages too, with me as the developer. Most visitors open them on a phone, so the first six are shown on one.', shot: 'phone' },
  { id: 'updates', title: 'Updates and support', lead: 'These sites were already running. I added or rebuilt the pages you see here.' },
  { id: 'mixed', title: 'More websites I’ve worked on', lead: 'A mix of builds, redesigns, edits and maintenance, in WordPress, Shopify, Next.js and more.' },
  { id: 'edits', title: 'Edits', lead: 'Sites built by others, where I made the changes.' },
  { id: 'own', title: 'My own projects', lead: 'Things I started myself.' },
];

export const projects = [
  { slug: 'spa-dental', name: 'Spa Dental Sydney CBD', group: 'websites', page: true, inner: 'the brand page, a gallery of gold dental artwork', url: 'https://www.spadentalsydneycbd.com.au/', seo: 'dental clinic website in Next.js',
    title: 'A dental clinic, shown like a gallery', line: 'Dental clinic. Next.js.', part: 'Development and maintenance, with the agency team', built: 'Next.js, TypeScript, Tailwind CSS, Vercel',
    text: 'Black, gold and full-screen photography for a clinic in the centre of Sydney. The site presents the clinic, its team and every treatment, and lets patients ask for an appointment.',
    did: ['Pointed the main Book buttons straight to the city clinic’s own booking step.', 'Kept 402 old web addresses working when the site moved to new hosting.', 'Added Invisalign pages for adults and for teens, with their own menu links.', 'Added a guide picker, so the practice sees which guide each patient wanted.'] },
  { slug: 'zl-entertainment', name: 'ZL Entertainment', group: 'websites', page: true, inner: 'the dabke show page', url: 'https://zlentertainment.com.au/', year: 'December 2026', seo: 'wedding and event entertainment website',
    title: 'Drummers, singers and dabke, ready to book', line: 'Wedding and event performers. WordPress.', part: 'WordPress build from the finished design', built: 'WordPress, ACF PRO, Contact Form 7',
    text: 'Lebanese drums, live bands, DJs and dinner shows for weddings and corporate events, on a site that looks as dressed up as the guests.',
    did: ['Rebuilt the finished design in WordPress, with every page editable by the team.', 'Made 195 country pages that share wording the team edits in one place.', 'Set up enquiry forms where couples search and pick up to four cultural backgrounds.', 'Added looping Instagram videos to the home page, which the team can swap.'] },
  { slug: 'sync-health', name: 'Sync Health', group: 'websites', page: true, inner: 'the services page', url: 'https://synchealth.au/', year: 'November 2026', seo: 'medical centre website in WordPress',
    title: 'Every medical service in one calm place', line: 'Medical precinct in Sydney. WordPress.', part: 'The WordPress build', built: 'WordPress with a custom theme, Tailwind CSS',
    text: 'A healthcare precinct in Alexandria, from urgent care and imaging to GPs and specialists. Each service has its own page.',
    did: ['Built an appointment request form in five steps that adapts to the service chosen.', 'Built an opening-hours panel that shows whether the centre is open right now.', 'Built an articles area that visitors browse by health topic.', 'Put the address in one settings page, so the team changes it once for every page.'] },
  { slug: 'ufc-gym-australia', name: 'UFC Gym Australia', group: 'websites', page: true, inner: 'the George Street club’s own site', also: 'ufc-offer', url: 'https://www.ufcgym.com.au/', seo: 'five gym websites and a club finder',
    title: 'Five clubs, five sites, one front door', line: 'Five gyms and a club finder. WordPress.', part: 'WordPress build of all five club sites and the directory', built: 'WordPress, ACF PRO, Tailwind CSS',
    text: 'Visitors pick their club on the first screen. Each club then has its own site, with classes, memberships and a free tour.',
    did: ['Turned two designs into six WordPress sites: five clubs and one directory.', 'Rebuilt the club finder, which sorts the gyms by distance from the visitor.', 'Connected live class timetables on four club sites, with booking inside them.', 'Added an offers banner that the team can edit and visitors can pause.'] },
  { slug: 'rateseeker', name: 'Rateseeker', group: 'websites', page: true, inner: 'the borrowing power calculator', url: 'https://rateseeker.com.au/', seo: 'mortgage broker website with calculators',
    title: 'Home loans, with the sums done for you', line: 'Mortgage broker. WordPress and calculators.', part: 'WordPress theme, built to match the design', built: 'WordPress, ACF, Contact Form 7',
    text: 'A mortgage broker’s site with calculators for borrowing power, repayments and stamp duty, and a knowledge hub the team keeps adding to.',
    did: ['Rebuilt the site in WordPress, with text and images the team can edit.', 'Built a stamp duty calculator that covers all eight Australian states and territories.', 'Fed that stamp duty into the borrowing power, loan comparison and buying calculators.', 'Brought back 51 earlier guides and pages at their original addresses.'] },
  { slug: 'benefit-allied-health', name: 'Benefit Allied Health', group: 'websites', page: true, inner: 'the hydrotherapy page', url: 'https://www.benefitalliedhealth.com.au/', year: 'November 2026', seo: 'allied health clinic website',
    title: 'A family clinic that feels like one', line: 'Allied health clinic. WordPress.', part: 'WordPress build, matched one to one to the design', built: 'WordPress, ACF PRO, Contact Form 7, Tailwind CSS',
    text: 'Physiotherapy, speech, music therapy and a hydrotherapy pool in Merrylands. Families can ask for an appointment, and other clinics can send a referral.',
    did: ['Rebuilt the design in WordPress, with a plain-English editing guide for the staff.', 'Rebuilt the booking pop-up, which opens with the right service already selected.', 'Rebuilt the referral form, with follow-up questions and up to five attachments.', 'Kept 17 old web addresses working after the move from the previous site.'] },
  { slug: 'hero-plumbing', name: 'Hero Plumbing', group: 'websites', page: true, inner: 'the emergency page', url: 'https://www.heroplumbing.com.au/', year: 'December 2026', seo: 'plumbing company website in WordPress',
    title: 'A plumbing company with a superhero’s energy', line: 'Plumbing, heating and electrical. WordPress.', part: 'Rebuild in WordPress from the approved design, with the agency team', built: 'WordPress, ACF PRO, Contact Form 7',
    text: 'A new look for a busy company, launched on the same address as the old one. Service and suburb pages, online booking and a call button that is never far away.',
    did: ['Rebuilt the site in its new design and kept 3,290 existing page addresses.', 'Made the text, 55 photos, logos and menus editable without a developer.', 'Built a phone menu that keeps Call and Book in reach.', 'Added questions and answers that open and close on 14 service pages.'] },
  { slug: 'awan-buyers-agency', name: 'Awan Buyers Agency', group: 'websites', page: true, inner: 'the page for doctors', url: 'https://www.awanbuyersagency.com.au/', seo: 'property buyers agency website',
    title: 'Property advice for busy professionals', line: 'Property buyers agency. WordPress.', part: 'Made editable in WordPress and taken live', built: 'WordPress, ACF PRO, Contact Form 7, Calendly',
    text: 'A boutique buyers agency with a page for each kind of client, from doctors to first home buyers, all leading to a strategy call.',
    did: ['Made a 22-page WordPress site editable, matching the approved design, and took it live.', 'Made client results, reviews and answers editable by the team.', 'Set up an enquiry form with five quick questions about what the buyer needs.', 'Connected the form to online booking, with name and email already filled in.'] },
  { slug: 'mr-flow-plumbing', name: 'Mr Flow Plumbing', group: 'websites', page: true, inner: 'the hot water page', url: 'https://mrflowplumbing.com.au/', year: 'October 2026', seo: 'Next.js site turned into WordPress',
    title: 'A crocodile, a wrench and a lot of green', line: 'Plumbing, 24 hours a day. WordPress.', part: 'Turned a Next.js site into WordPress', built: 'WordPress, ACF PRO, Contact Form 7',
    text: 'The look, the page addresses and the search listings stayed the same. What changed is behind it: the team can now edit the site.',
    did: ['Turned the site into 23 section types that the team can edit and reuse.', 'Connected the page forms and a pop-up quote form to email.', 'Added a blog page with article cards in the site’s own style.', 'Pointed 58 old web addresses to the right new pages.'] },
  { slug: 'melton-plumbing', name: 'Melton Plumbing', group: 'websites', page: true, inner: 'the about page', url: 'https://www.meltonplumbing.com.au/', year: 'November 2026', seo: 'local plumber website in WordPress',
    title: 'Loud, local and hard to forget', line: 'Local plumber in Melbourne. WordPress.', part: 'WordPress build: home page and ten inner pages', built: 'WordPress, ACF PRO, Contact Form 7',
    text: 'A comic-book look for a local plumber, with a page for each service and a quote form on the way.',
    did: ['Turned a one-page website into a full site with ten new inner pages.', 'Added a services menu, a phone menu and a matching footer on every page.', 'Built comparison tables that help visitors choose between repair options.', 'Made every page editable, with a quote form that sends branded emails.'] },
  { slug: 'test-tag-shop', name: 'Test Tag Shop', group: 'websites', page: true, inner: 'the shop, with its filters', url: 'https://testtagshop.com.au/', year: 'November 2026', seo: 'WooCommerce online shop',
    title: 'A specialist shop on its own feet', line: 'Online shop for test equipment. WooCommerce.', part: 'Shop pages, and the launch as a standalone shop', built: 'WordPress, WooCommerce, ACF PRO, Tailwind CSS',
    text: 'Testers, printers and tags for electrical safety, with a product finder, brands and filters. The shop’s team chooses the featured products itself.',
    did: ['Built the shop’s home page from the approved design, with a Quick Product Finder.', 'Built an order form for custom labels, with logo upload and live pricing.', 'Added a sale page that shoppers filter by category, brand and price.', 'Added buying advice and answers that the team can edit on each category.'] },
  { slug: 'sps-plumbers', name: 'SPS Plumbers', group: 'websites', page: true, inner: 'the Bondi page, one of 665 local pages', url: 'https://spsplumbers.com.au/', year: 'October 2026', seo: '740 pages moved from PHP to WordPress',
    title: 'Hundreds of pages, moved in one go', line: 'Plumbing specialists. PHP to WordPress.', part: 'Turned the old PHP site into WordPress', built: 'WordPress, ACF PRO, Contact Form 7, Bootstrap',
    text: 'A large site of separate PHP files became one WordPress site that looks the same to visitors and is far easier to run.',
    did: ['Moved a 740-page website into WordPress and kept its familiar look.', 'Built one shared template behind 665 local area pages.', 'Made a tool that adds many new service areas from one simple list.', 'Rebuilt the call-back form, so customers can attach photos or documents.'] },
  { slug: 'pure-reformer', name: 'Pure Reformer', group: 'websites', page: true, also: 'pure-reformer-offer', url: 'https://purereformer.com.au/', seo: 'Pilates studio website and landing page',
    title: 'Pilates studios, one website and one offer page', line: 'Reformer Pilates studios in Sydney. WordPress.', part: 'WordPress website build, and the landing page', built: 'WordPress for the website, PHP and Tailwind CSS for the landing page',
    text: 'Reformer Pilates at any hour, in studios across Sydney. The website covers the studios, classes and memberships. The landing page sells one offer.',
    did: ['Built the website in WordPress, with the studios, classes and memberships.', 'Built the landing page from the Figma design, for phone and desktop.', 'Listed the three studios on the landing page, each with its address.', 'Added answers to common questions on the landing page, which open and close.', 'Kept the landing page’s motion light, and off for visitors who ask for less.'] },
  { slug: 'plumbing-bros', name: 'Plumbing Bros', group: 'websites', url: 'https://plumbingbros.com.au/', line: 'Plumbing across Australia. Custom WordPress site.' },
  { slug: 'king-and-sons', name: 'King and Sons Plumbing', group: 'websites', url: 'https://kingandsonsplumbing.com.au/', line: 'Plumbers in Melbourne. Custom WordPress site for the new brand.' },
  { slug: 'hycool-aircon', name: 'Hycool Air and Electrical', group: 'websites', url: 'https://hycoolairconelectrical.com.au/', line: 'Air conditioning in Sydney. Custom WordPress site.' },
  { slug: 'merc-air', name: 'Merc Air Conditioning', group: 'websites', url: 'https://mercairconditioning.com.au/', line: 'Air conditioning in Sydney. Custom WordPress site.' },
  { slug: 'abril', name: 'Abril Building Solutions', group: 'websites', url: 'https://abril.com.au/', line: 'Building and restoration. Custom WordPress site.' },
  { slug: 'enviro-surface', name: 'Enviro Surface Solutions', group: 'websites', url: 'https://www.envirosurfacesolutions.com.au/', line: 'Artificial grass and soft surfaces. Rebuilt from ASP.NET in WordPress.' },

  { slug: 'ambassador', name: 'Ambassador Institute', group: 'gulf', url: 'https://ambassadorinstitute.ae/', line: 'English courses in Dubai. I built this landing page, with WhatsApp enquiries.', part: 'I built the landing page' },
  { slug: 'passant-aldeeb', name: 'Passant Aldeeb', group: 'gulf', url: 'https://www.passant-aldeeb.com/', line: 'Brand strategist for companies in the Gulf. I built this landing page.', part: 'I built the landing page' },
  { slug: 'nurtured', name: 'Nurtured Education & Care', group: 'landing', url: 'https://nurturededucationandcare.com.au/enrol-today/', line: 'Enrolment page for a childcare centre.' },
  { slug: 'ibh-painting', name: 'IBH Painting', group: 'landing', url: 'https://ibhpainting.com.au/', line: 'Painters in Sydney, with the quote form up front.' },
  { slug: 'plumbsaver', name: 'Plumbsaver', group: 'landing', url: 'https://plumbsaver.com.au/', line: 'Waitlist page for a trade app. Built in WordPress from the finished design.' },
  { slug: 'double-bay-plumber', name: 'Double Bay Plumber', group: 'landing', url: 'https://localdoublebayplumber.com.au/', line: 'Rebuilt one to one from a new design. PHP and Tailwind CSS.' },
  { slug: 'hycool-electrical', name: 'Hycool Electrical', group: 'landing', url: 'https://hycoolelectrical.com.au/', line: 'Page for Sydney electricians, with a light and a dark mode. PHP and Tailwind CSS.' },
  { slug: 'jc-care', name: 'JC Care', group: 'landing', line: 'Behavioural therapy page, made for an ad campaign only, so there is no link here.' },
  { slug: 'ufc-offer', name: 'UFC Gym: $4 for 4 weeks', group: 'landing', wide: true, url: 'https://ufcgym.sydney/', line: 'Membership offer page. I built it from the Figma design, in PHP and Tailwind CSS.' },
  { slug: 'pure-reformer-offer', name: 'Pure Reformer: 6 weeks for $6', group: 'landing', wide: true, url: 'https://purereformer.sydney/', line: 'Pilates offer page. I built it from the Figma design, in PHP and Tailwind CSS.' },
  { slug: 'atelier', name: 'Atelier Interiors', group: 'landing', wide: true, url: 'https://atelierinterior.com.au/', line: 'Commercial fitouts and shopfitting.' },
  { slug: 'sdegroup', name: 'Sydney’s Deceased Estate Group', group: 'landing', wide: true, url: 'https://sdegroup.com.au/', line: 'Estate clearance for families.' },
  { slug: 'nexus', name: 'Nexus Psychology Services', group: 'landing', wide: true, url: 'https://nexuspsychologyservices.com.au/', line: 'Psychological assessments for legal cases.' },
  { slug: 'grindlayz', name: 'Grindlayz Finance Group', group: 'landing', wide: true, url: 'https://grindlayzfinance.com.au/', line: 'Home, car and business loans.' },
  { slug: 'fortis', name: 'Fortis Health and Fitness', group: 'landing', wide: true, url: 'https://fortishealthandfitness.com.au/personal-trainer/', line: 'Mobile personal training. WordPress.' },
  { slug: 'romeo', name: 'Romeo Property Valuers', group: 'landing', wide: true, url: 'https://romeopropertyvaluers.com.au/DHA/', line: 'Valuations for DHA properties.' },
  { slug: 'rostron', name: 'Rostron Finance', group: 'landing', wide: true, url: 'https://www.rostronfinance.com.au/construction-sales/', line: 'Equipment finance. One of four pages I built for them.' },
  { slug: 'jayco-gutter', name: 'Jayco Gutter Cleaning', group: 'landing', wide: true, url: 'https://jaycoguttercleaning.com.au/', line: 'Gutter cleaning in Sydney.' },
  { slug: 'true-blue', name: 'True Blue Hot Water', group: 'landing', wide: true, url: 'https://www.truebluehotwater.com.au/', line: 'Same-day hot water repairs in Sydney.' },
  { slug: 'same-day', name: 'Same Day Heating', group: 'landing', wide: true, url: 'https://samedayheating.com.au/', line: 'Gas fitting and repairs in Melbourne.' },
  { slug: 'spa-webinar', name: 'Spa Dental webinar', group: 'landing', wide: true, url: 'https://www.spadentalsydneycbd.com.au/dental-implant-webinar-sydney/', line: 'Sign-up page for a dental implant webinar.' },
  { slug: 'arqtic', name: 'Arqtic Flow', group: 'landing', wide: true, url: 'https://www.arqticflow.com.au/', line: 'Section 73 water contractor in Sydney.' },

  { slug: 'sammys-catering', name: 'Sammy’s Catering', group: 'updates', page: true, shows: 'the menu page', inner: 'a product page, with fillings and sizes to choose', url: 'https://sammyscatering.co/', seo: 'Shopify catering menu and ordering pages', brief: 'Platters, mezza and charcoal meats, delivered across Sydney. I built the part where people choose their food.',
    title: 'A catering menu you can order from', line: 'Catering in Sydney. Shopify menu and product pages.', part: 'The online ordering side: menu, collection and product pages', built: 'Shopify',
    text: 'Platters, mezza and charcoal meats, delivered across Sydney. The shop was already running. I built the part where people choose their food.',
    did: ['Built the menu page, with every type of food as a button at the top.', 'Grouped the food into collections, from platters and mezza boxes to halal.', 'Moved 156 products onto new product pages in the brand’s own look.', 'Improved all 198 food photos, with every original kept safe.'] },
  { slug: 'house-down-under', name: 'House Down Under', group: 'updates', url: 'https://www.housedownunder.com.au/group-booking/school-excursions/', line: 'WordPress. Five new group booking pages, this one for schools.' },
  { slug: 'plumb-professor', name: 'Plumb Professor', group: 'updates', url: 'https://plumbprofessor.com.au/', line: 'WordPress. I rebuilt the home page.' },
  { slug: 'vic-leak-detection', name: 'Vic Leak Detection', group: 'updates', url: 'https://www.vicleakdetection.com.au/residential/', line: 'WordPress. Four service pages: water, gas, homes and businesses.' },

  ...more,

  { slug: 'betterkabugao', name: 'BetterKabugao', group: 'own', page: true, inner: 'the map of all 21 barangays', url: 'https://betterkabugao.org/', seo: 'public information site for a town',
    title: 'A small town, easy to look up', line: 'Public information for a town in the Philippines.', part: 'My own volunteer project', built: 'TypeScript, OpenStreetMap',
    text: 'An independent public information site for Kabugao, Apayao, in the Philippines. Officials, hotlines and every barangay, in one place that anyone can open.',
    did: ['Put the town’s emergency hotlines one tap away on every page.', 'Mapped all 21 barangays, each with its own page, population and directions.', 'Listed the elected officials, with the official source beside each fact.', 'Added a search for barangays, officials and hotlines.'] },
  { slug: 'convert-to-wordpress', name: 'Convert to WordPress', group: 'own', url: 'https://kuyaloy.github.io/convert-wordpress-skill/', line: 'My open-source tool that rebuilds an existing site in WordPress, with the same look and every word editable.' },
  { slug: 'skills-guide', name: 'Skills Field Guide', group: 'own', url: 'https://kuyaloy.github.io/aiims-skills-guide/', line: 'A guide to the AI web-building tools my team uses, including five I made.' },
];

export const jobs = [
  { when: '2024 to now', role: 'Senior Website Developer', at: 'AIIMS, Dubai', text: 'I build client sites in WordPress and Next.js, turn finished designs into working pages, and take them live. I joined in December 2024 as Website Developer and was promoted to senior in August 2025.' },
  { when: '2022 to now', role: 'Freelance UI Developer', at: 'Remote, alongside my full-time work', text: 'I turn Figma and Adobe XD designs into WordPress, Webflow or hand-coded sites, then look after speed, search and updates.' },
  { when: '2022 to 2024', role: 'Frontend Developer', at: 'TNC Group, Dubai', text: 'Built NFT art websites and email templates for the group and its clients, with brands such as Plastichero, Terran and Lady Ape Club. Worked in React, HTML, CSS and JavaScript with designers and back-end developers, and wrote the requirement documents and guides.' },
  { when: '2021 to 2022', role: 'WordPress Designer and IT Support', at: 'GTC Global Trade Capital, Dubai', text: 'Built the company website in WordPress from scratch, and landing pages that sent ad leads straight to Monday.com. Set up the help desk, live chat, call centre and company email.' },
  { when: '2019 to 2021', role: 'Frontend Developer', at: 'DIO Software Solutions, Dubai', text: 'Designed, coded and tested the front end of internal web apps, used only inside the company.' },
  { when: '2017 to 2019', role: 'Junior OutSystems Developer', at: 'Direct Sourcing Solutions, Philippines', text: 'Designed, built and tested business software for internal and external clients, from first prototype to release.' },
  { when: '2016 to 2018', role: 'Internship and first web jobs', at: 'Philippines', text: 'Internship at Servo IT Solutions, web developer at PCDM IT Solution, then freelance web design for Web Contempo.' },
];

export const skills = [
  ['Websites', 'WordPress, ACF PRO, WooCommerce, Shopify, Webflow'],
  ['Front end', 'HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Sass, Bootstrap, jQuery'],
  ['Back end', 'PHP, Node.js, Express, MySQL, MongoDB, Firebase, OutSystems'],
  ['Everyday tools', 'Git, GitHub, Figma, Adobe XD, Vite, Webpack, Monday.com, Zendesk'],
  ['AI tools', 'Claude, Codex, Antigravity, Muse'],
];

export const award = { name: 'Craft of Code: Excellence in Web Development 2026', from: 'AIIMS Dubai, given at the year-end party in December 2026.', alt: 'Robin Tapiru holding the Craft of Code award, a glass trophy with the name Robin Tapiru engraved on it.' };

// Public videos on the AIIMS Changemakers channel. Newest first. title, when, link (Instagram or YouTube), picture (public/img/video-<name>.webp)
export const videos = [
  ['Building the Backend of Plumbing Bros’ Website', 'December 2026', 'https://www.instagram.com/reel/DhJ_0d5nAii/', 'plumbing-bros'],
  ['PHP2Shell: Is Your Website at Risk?', 'November 2026', 'https://www.instagram.com/reel/DgWf04aOa21/', 'php2shell'],
  ['Why Your Website Needs to Be Conversion Focused', 'October 2026', 'https://www.youtube.com/watch?v=l7ObXRruelk', 'conversion'],
  ['AI Isn’t Replacing Developers', 'June 2026', 'https://www.youtube.com/watch?v=72Pgn5q7hqo', 'ai-developers'],
];

export const quote = { text: 'I wholeheartedly recommend Robin Tapiru for any frontend development role.', by: 'Assistant HR Officer, TNC Group, in a recommendation on LinkedIn, May 2024' };

export const study = [
  ['2026', 'Claude 101', 'Anthropic'],
  ['2024', 'Webflow 101', 'Webflow'],
  ['2023', 'Associate Reactive Developer, OutSystems 11', 'OutSystems, after its developer bootcamp'],
  ['2018', 'Learning PHP, and WordPress.com Essential Training', 'Lynda'],
  ['2017', 'Diploma in Computer Programming', 'Pampanga State Agricultural University, Philippines'],
];
