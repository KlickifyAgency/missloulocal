export type GuideSection = {
  heading: string
  body: string
}

export type GuideFAQ = {
  q: string
  a: string
}

export type Guide = {
  slug: string
  title: string
  h1: string
  metaDescription: string
  intro: string
  sections: GuideSection[]
  faqs: GuideFAQ[]
  categorySlugs: string[]
  maxBusinesses: number
  ctaLabel: string
  ctaHref: string
  keywords: string[]
  publishedDate: string
  verifiedAt?: string
  sources?: string[]
}

export const GUIDES: Guide[] = [
  {
    "slug": "best-restaurants-natchez-ms",
    "title": "Restaurants in Natchez, MS: Catfish, Barbecue, Steak",
    "h1": "Restaurants in Natchez, MS: Where to Find Catfish, Barbecue, Steak and Seafood",
    "metaDescription": "Find catfish, barbecue, steak, seafood and tamales at restaurants in Natchez, MS, with addresses, phone numbers and menu details to help you plan a meal.",
    "intro": "Natchez, Mississippi, gives visitors plenty to choose from at mealtime, including fried catfish, barbecue, steak, oysters and tamales. This guide covers several local restaurants, with an address for each one, plus one stop in nearby Vidalia, Louisiana. Hours and prices can change, so please confirm by phone or on the restaurant's website before you go.",
    "sections": [
      {
        "heading": "Catfish and Seafood on US-61",
        "body": "Roux 61 is a seafood restaurant at 453 US-61, Natchez, MS 39120. The menu says its catfish fillets are U.S. farm-raised, fresh and never frozen. A catfish platter comes with fries, hushpuppies and cole slaw. Catfish Lebeaux puts fried fillets over rice with crawfish étouffée on top. Chargrilled oysters are $13.95 for a half dozen and $25.95 for a full dozen. Google Maps lists hours of 11 AM to 9 PM Monday through Saturday, with the restaurant closed on Sunday. The phone number is (601) 445-0004.\n\nFish House is at 414 US-61, Natchez, MS 39120. Visit Natchez describes it as a short drive from downtown and mentions catfish, seafood, burgers and sandwiches. Listed hours are 10 AM to 9 PM Tuesday through Saturday and 12 to 8 PM on Sunday, and the restaurant is closed on Monday. Call (601) 442-2955 to check before you drive over.\n\nCrawPaw Natchez is a seafood restaurant at 180 Sgt Prentiss Dr Ste 1, Natchez, MS 39120. It keeps a shorter week, so plan ahead. Google Maps shows it open from 12 to 9 PM on Thursday, Friday and Sunday, and from 12 to 8 PM on Saturday. It is listed as closed Monday through Wednesday. The number to call is (601) 653-0268."
      },
      {
        "heading": "Barbecue and Tamales on Canal Street",
        "body": "Pig Out Inn Barbeque is a barbecue restaurant at 116 S Canal St, Natchez, MS 39120. Google Maps lists it as open every day, from 11 AM to 9 PM Monday through Saturday and from 11 AM to 7 PM on Sunday. Call (601) 442-8050 with questions about the menu.\n\nFat Mama's Tamales is at 303 S. Canal St., Natchez, MS 39120. The menu includes tamales, chili, nachos, gringo pie and \"Knock-You-Naked\" margaritas. You can dine in, use the drive-thru or order local delivery through DoorDash. From November through February, the restaurant's website lists hours of 11 AM to 8 PM Monday through Thursday, 11 AM to 10 PM Friday and Saturday, and 12 to 7 PM on Sunday. From March through October, Monday through Thursday hours run until 9 PM. The restaurant phone is (601) 442-4548."
      },
      {
        "heading": "Steak and a Sit-Down Dinner",
        "body": "The Castle Restaurant & Pub is at Dunleith Historic Inn, 84 Homochitto St, Natchez, MS 39120. The inn's website describes gourmet meals, small bites and bar fare made with seasonal vegetables native to Mississippi, and it says the kitchen is known for fluffy biscuits, steak and an extensive wine list. Call the inn at 601-897-6300 for more information. Complimentary self-parking is available by the restaurant.\n\nRoux 61 is another option for steak. Its menu lists an 8-ounce filet, a 10-ounce sirloin and a 14-ounce ribeye, all at market price. Each steak comes with a house or Caesar salad and a choice of potato. Toppings such as sautéed mushrooms, lump crabmeat or shrimp cost extra."
      },
      {
        "heading": "Pizza Downtown and Fried Fish in Vidalia",
        "body": "Natchez Brewing Company is at 207 High Street in historic downtown Natchez, according to Visit Natchez. The visitor site mentions fresh brewed beer and handmade brick oven pizza. Listed hours are 4 to 9 PM Monday and Tuesday, 11 AM to 9 PM Wednesday through Saturday, and 11 AM to 6 PM on Sunday. The brewery's phone number is (769) 355-2225.\n\nBB's Fish Fry is in Louisiana, at 1100 Carter Street, Vidalia, LA 71373. The locally owned restaurant serves shrimp, catfish, burgers, po'boys, steaks and BBQ, along with boiled crawfish in season. Its catfish dinner uses Louisiana-raised fillets and comes in a small or a large, with fries, hushpuppies and cole slaw. A 12-ounce ribeye comes with two sides and Texas toast. Takeout and delivery are available, and the phone number is (318) 414-3033."
      }
    ],
    "faqs": [
      {
        "q": "Where can I eat catfish in Natchez, MS?",
        "a": "Roux 61 at 453 US-61 lists a catfish platter and Catfish Lebeaux on its menu. Fish House at 414 US-61 is also listed by Visit Natchez as a place for catfish and seafood."
      },
      {
        "q": "Which Natchez restaurants are listed as open on Sunday?",
        "a": "Pig Out Inn Barbeque, Fat Mama's Tamales, Fish House, CrawPaw Natchez and Natchez Brewing Company all list Sunday hours. Natchez Brewing Company is listed as open from 11 AM to 6 PM on Sunday. Roux 61 is listed as closed on Sunday. Please call ahead to confirm."
      },
      {
        "q": "Where can I find barbecue in Natchez?",
        "a": "Pig Out Inn Barbeque is a barbecue restaurant at 116 S Canal St, Natchez, MS 39120. The phone number is (601) 442-8050."
      },
      {
        "q": "Does Fat Mama's Tamales have a drive-thru?",
        "a": "Yes. Fat Mama's Tamales, at 303 S. Canal St., offers dine-in, drive-thru take-out and local delivery through DoorDash."
      }
    ],
    "categorySlugs": [
      "restaurants-food"
    ],
    "maxBusinesses": 24,
    "ctaLabel": "Browse All Restaurants in Natchez",
    "ctaHref": "/category/restaurants-food",
    "keywords": [
      "restaurants in Natchez MS",
      "Natchez catfish restaurants",
      "barbecue in Natchez MS",
      "steak in Natchez MS",
      "Natchez seafood restaurants",
      "downtown Natchez restaurants"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://visitnatchez.org/listing/fish-house/",
      "http://www.dunleithhistoricinn.com/",
      "https://fatmamastamales.com/",
      "https://roux61.com/menu/"
    ]
  },
  {
    "slug": "things-to-do-natchez-ms",
    "title": "Things to Do in Natchez, MS: Mounds, Homes and River",
    "h1": "Things to Do in Natchez, MS",
    "metaDescription": "Plan things to do in Natchez, MS: the Grand Village of the Natchez Indians, Emerald Mound, Magnolia Hall, the William Johnson House and Bluff Park.",
    "intro": "Natchez, Mississippi, gives visitors a mix of Native American history, historic houses and views of the Mississippi River. This guide covers a museum and park with three prehistoric mounds, a huge ceremonial mound just off the Natchez Trace Parkway, two houses with very different stories, and a bluff where you can watch the sunset. Hours and prices can change, so please confirm by phone or on the website before you go.",
    "sections": [
      {
        "heading": "Grand Village of the Natchez Indians",
        "body": "Grand Village of the Natchez Indians is a museum and 128-acre park at 400 Jefferson Davis Boulevard, Natchez, MS 39120. The grounds feature three prehistoric Native American mounds, a reconstructed Natchez Indian house and a nature trail. Two of the mounds, the Great Sun's Mound and the Temple Mound, have been excavated and rebuilt to their original sizes and shapes. Admission and parking are free.\n\nGrand Village hours on Google Maps are 9 AM to 5 PM Monday through Saturday and 1:30 to 5 PM on Sunday. The Mississippi Department of Archives and History runs the site, which can close on holidays, so call (601) 446-6502 if you are visiting around that time."
      },
      {
        "heading": "Emerald Mound",
        "body": "Emerald Mound is on Emerald Mound Road, Natchez, MS 39120, about 10 miles northeast of the city. According to the National Park Service, it is the second-largest Mississippian Period ceremonial mound in the United States, surpassed only by Monk's Mound near Cahokia, Illinois. It covers eight acres, stands 35 feet high and measures 770 feet by 435 feet at its base. Two smaller mounds sit on top of the main one, and the site was designated a National Historic Landmark in 1989.\n\nEmerald Mound is reached by turning off the Natchez Trace Parkway at milepost 10.3 and following Emerald Mound Road for almost one mile. The parking area is paved, and the interpretive display is accessible. An established trail lets you climb to the top for a view of the countryside. Out of respect for the mound's ceremonial origin, visitors are asked not to play ball games or fly kites there. Disturbing or removing any artifact is a violation of federal law. Check nps.gov/natr for current conditions before you drive out."
      },
      {
        "heading": "Magnolia Hall and the William Johnson House",
        "body": "Magnolia Hall, at 215 South Pearl Street, is a Greek Revival mansion built in 1858, with a period clothing exhibition on the second floor. Little Easy Tours lists a day tour that takes 30 minutes and costs $20 per adult. Check the company's website for current times and prices before you plan your day around it.\n\nWilliam Johnson House, at 210 State Street, is a National Park Service museum that tells a more personal story. Johnson was born into slavery and freed at age eleven. He became a Natchez barber and kept a diary of everyday life for 16 years. The first-floor visitor center and exhibit hall are open, and the second-floor family living quarters remain closed. The museum is open daily from 8:30 a.m. to 5:00 p.m. except Thanksgiving, Christmas and New Year's Day.\n\nOther house museums to tour in Natchez include Stanton Hall (401 High Street), Longwood (140 Lower Woodville Road) and Rosalie Mansion (100 Orleans Street)."
      },
      {
        "heading": "Bluff Park and an Evening in Natchez",
        "body": "Bluff Park overlooks the Mississippi River, and Visit Natchez suggests watching the sunset from its bandstand. The bluff is also one of the tourism site's picnic suggestions, along with Memorial Park and Duncan Park.\n\nLittle Easy Tours also offers a Walking Ghost Tour for visitors who want something to do after dark. It lasts about 1.5 hours and is for ages 13 and up. The booking page has the current price and start time. Pets are allowed, and the company has a ghost tour shuttle for people who would rather sit. Confirm the schedule on its website before you go."
      }
    ],
    "faqs": [
      {
        "q": "Is the Grand Village of the Natchez Indians free?",
        "a": "Yes. Admission and parking at the Grand Village of the Natchez Indians are both free. Call the Grand Village at (601) 446-6502 to confirm hours before your visit."
      },
      {
        "q": "How do I get to Emerald Mound?",
        "a": "Turn off the Natchez Trace Parkway at milepost 10.3 onto Emerald Mound Road, then follow the road for almost one mile. The parking area is paved."
      },
      {
        "q": "Can you climb Emerald Mound?",
        "a": "Yes. The National Park Service says an established trail lets visitors climb to the top and enjoy a view of the countryside."
      },
      {
        "q": "Where can I watch the sunset in Natchez?",
        "a": "Visit Natchez suggests the bandstand at Bluff Park, which overlooks the Mississippi River."
      }
    ],
    "categorySlugs": [
      "tours-attractions",
      "walking-downtown"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Tours & Attractions",
    "ctaHref": "/category/tours-attractions",
    "keywords": [
      "things to do in Natchez MS",
      "Grand Village of the Natchez Indians",
      "Emerald Mound",
      "Natchez historic house tours",
      "Natchez Bluff Park",
      "Natchez museums"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://visitnatchez.org/listing/emerald-mound/",
      "https://visitnatchez.org/listing/grand-village-of-the-natchez-indians/",
      "https://www.nps.gov/places/emerald-mound.htm",
      "https://littleeasytours.com/things-to-do-in-natchez/",
      "https://www.mdah.ms.gov/about-mdah"
    ]
  },
  {
    "slug": "walking-tour-downtown-natchez",
    "title": "Walking Tour of Downtown Natchez, Mississippi",
    "h1": "Walking Tour of Downtown Natchez: The Bluff and Historic Homes",
    "metaDescription": "Plan a walking tour of downtown Natchez starting at Bluff Park, and read about Stanton Hall, Rosalie Mansion, Magnolia Hall and the free William Johnson House.",
    "intro": "Downtown Natchez is an easy place to get to know on foot, with river views, historic homes and a National Park Service museum to work into your day. This guide covers where to start and what to know about four well-known houses. Hours and tour schedules can change, so please confirm them by phone or on each website before you set out.",
    "sections": [
      {
        "heading": "Start at Bluff Park",
        "body": "Bluff Park is where most walking tours of downtown begin, according to Visit Natchez. The grassy promenade skirts Broadway and overlooks the river, so you can enjoy the view before you turn toward the historic streets.\n\nThe Visit Natchez visitor center is open Tuesday to Saturday from 8:30 a.m. to 5 p.m. and Sunday from 10:30 a.m. to 3 p.m., and it is closed Monday.\n\nThe Natchez Trails Project is another name to know as you explore. The Natchez Community Alliance developed a historic walking and biking tour downtown, and the Natchez Garden Club contributed to the project."
      },
      {
        "heading": "William Johnson House and Fort Rosalie",
        "body": "William Johnson House, at 210 State Street, tells the story of a man known as the \"barber\" of Natchez. Johnson was born into slavery, gained his freedom at age eleven and bought a barber shop in 1830 for three hundred dollars. He taught the trade to free Black boys, and he also became a slave owner himself. From 1835 to 1851 he filled fourteen leather-bound volumes with diary entries, which are now an important resource for the study of American history. The National Park Service lists the museum as open daily from 8:30 a.m. to 5:00 p.m., and admission is free. The first-floor visitor center and exhibit hall are open, but the second-floor family living quarters remain closed. Check nps.gov/natc before you go.\n\nFort Rosalie is a few blocks away and is also free to visit. The French colonial site dates to 1716, and it opened to the public for the first time on August 3, 2016. Like the Johnson home, it is part of Natchez National Historical Park."
      },
      {
        "heading": "Rosalie Mansion and Its Gardens",
        "body": "Rosalie Mansion, at 100 Orleans Street, calls itself \"Our Lady on the Bluff\" and is known for its history and its abundance of original furnishings and decorative objects. Garden lovers can look for the Patricia Walton Shelby Bicentennial Garden, the Walter Reed Page Smith Garden and the Janet Terreson Sims Memorial Rose Garden. A large gift shop is located in the Carriage House on the grounds. Tours can be scheduled at rosaliemansion.com, and you can call (601) 445-4555 to ask about current times."
      },
      {
        "heading": "Magnolia Hall",
        "body": "Magnolia Hall, at 215 South Pearl Street, was the residence of Thomas Henderson, a Natchez native who became a wealthy cotton broker and merchant. The Greek Revival home takes its name from the plaster magnolia blossoms in the parlor ceiling centerpieces. The Natchez Garden Club restored it as a house museum and operates it today, and there is a period clothing exhibition on the second floor. Little Easy Tours, at 220 Main Street, offers a 30-minute day tour of the house for $20 per adult, listed for ages 13 and up. Call (601) 890-2388 to confirm dates and prices."
      },
      {
        "heading": "Stanton Hall",
        "body": "Stanton Hall, at 401 High Street, is a Greek Revival mansion that fills an entire city block. It was built in 1857 for Dr. Frederick Stanton, an Irish immigrant who first named it Belfast. The house later served for a short time as Stanton College for young ladies, which led to its present name. Inside, it is noted for its marble mantles and the large pier mirrors in the double parlors. The Pilgrimage Garden Club owns and maintains the property.\n\nNatchez Pilgrimage Tours lists daily tours of the mansion at the top of every hour, with the first at 9:00 a.m. and the last at 3:00 p.m. Each tour lasts 45 minutes to one hour and covers the first floor. A two-house package with Longwood costs $40 for adults and $30 for ages 13 to 17, while children 12 and under are free. Longwood is at 140 Lower Woodville Road. The two visits can be on different days. Call (601) 653-0919 to confirm the schedule."
      }
    ],
    "faqs": [
      {
        "q": "Where should I start a walking tour of downtown Natchez?",
        "a": "Most walking tours begin at Bluff Park, which skirts Broadway and overlooks the river. The Visit Natchez visitor center is closed Monday."
      },
      {
        "q": "Is the William Johnson House free to visit?",
        "a": "Yes. The National Park Service lists free admission for the William Johnson House at 210 State Street, as well as for Fort Rosalie."
      },
      {
        "q": "How long does a tour of Stanton Hall take?",
        "a": "Natchez Pilgrimage Tours says each Stanton Hall tour lasts 45 minutes to one hour. Stanton Hall tours begin at the top of every hour, from 9:00 a.m. until the last one at 3:00 p.m."
      },
      {
        "q": "Do I have to tour Stanton Hall and Longwood on the same day?",
        "a": "No. The two-house package can be split between any days you are in Natchez."
      }
    ],
    "categorySlugs": [
      "walking-downtown"
    ],
    "maxBusinesses": 24,
    "ctaLabel": "Browse All Downtown Natchez Businesses",
    "ctaHref": "/category/walking-downtown",
    "keywords": [
      "walking tour of downtown Natchez",
      "downtown Natchez walking trail",
      "Natchez bluff walk",
      "Stanton Hall tours",
      "William Johnson House Natchez",
      "Magnolia Hall and Rosalie Mansion"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "https://visitnatchez.org/listing/magnolia-hall/",
      "https://visitnatchez.org/listing/stanton-hall/",
      "https://visitnatchez.org/listing/william-johnson-house/",
      "https://www.nps.gov/natc/learn/historyculture/williamjohnson.htm",
      "http://www.natchezpilgrimage.com/",
      "https://littleeasytours.com/",
      "https://natchezgardenclub.org/about-us/"
    ]
  },
  {
    "slug": "best-doctors-natchez-ms",
    "title": "Doctors and Clinics in Natchez, MS: Local Guide",
    "h1": "Doctors and Clinics in Natchez, MS",
    "metaDescription": "Find doctors, clinics, dentists and a 24-hour hospital in Natchez, MS, with addresses, phone numbers and hours listed on Google Maps.",
    "intro": "Natchez has a hospital, several medical clinics, a pediatric clinic, dentists and an optometrist, and many of them sit along Sgt Prentiss Drive and Jefferson Davis Boulevard. This guide gives the address, phone number and listed hours for a selection of them. Most of the hours come from Google Maps and can change, so please call to confirm before you go.",
    "sections": [
      {
        "heading": "Hospital and Weekend Care",
        "body": "In an emergency, call 911; urgent care clinics are not a substitute for an emergency room.\n\nMerit Health Natchez is a hospital at 54 Sergeant Prentiss Dr, Natchez, MS 39120. It is listed as open 24 hours a day, seven days a week, and the phone number is (601)443-2100. If you are finding your way around, Jefferson Davis Boulevard meets U.S. Highway 61 just south of the hospital.\n\nNatchez After Hours Clinic is at 46 Sgt Prentiss Dr Ste 101, Natchez, MS 39120. The clinic is listed as open from 8 AM to 9 PM Monday through Friday and from 9 AM to 6 PM on Saturday and Sunday, which is useful to know if you need a visit in the evening or on a weekend. Call (601)442-1900 to check the hours.\n\nFast Pace Health Urgent Care is at 508 US-61, Natchez, MS 39120. The clinic is listed as open from 8 AM to 8 PM Monday through Wednesday, from 8 AM to 6 PM on Saturday and from 1 to 5 PM on Sunday. Call (601) 861-1631 for Thursday and Friday hours."
      },
      {
        "heading": "Primary Care and Medical Clinics",
        "body": "Merit Health Medical Group - Primary Care is at 46 Sgt Prentiss Dr Ste 201, Natchez, MS 39120. The office is listed as open from 8 AM to 5 PM Monday through Thursday and from 8 AM to 12 PM on Friday. The phone number is (601) 445-1715.\n\nDr. Scott J. Wolfe, MD is a family physician at 46 Sgt Prentiss Dr Ste 203. Call (601)445-7773 to ask about office hours.\n\nAnderson Jeffrey DO is a family physician at 300 Highland Blvd C. Call (601)442-4343 to ask about office hours.\n\nJefferson Comprehensive Health is at 145 Homochitto St, Natchez, MS 39120. Call the clinic at (601)442-4863 to check its hours.\n\nNatchez Family Medicine-Jose \"Hoss\" Serio, FNP is at 307 Highland Blvd A, Natchez, MS 39120. This clinic is listed as open Monday through Thursday from 8 AM to 5 PM and closed on weekends; call to check Friday hours. The phone number is (601)392-0404.\n\nBorum Family Health Clinic: Charles Borum, MD is at 131 Jefferson Davis Boulevard Suite F, Natchez, MS 39120. The phone number is (601)442-0200."
      },
      {
        "heading": "Care for Children",
        "body": "Natchez Pediatric Clinic is at 136 Jeff Davis Blvd A, Natchez, MS 39120. The clinic is listed as open Monday through Friday from 8 AM to 5 PM and closed on weekends. Parents can call (601)442-5439."
      },
      {
        "heading": "Dentists and Eye Care",
        "body": "Carlton Family & Cosmetic Dentistry: John Carlton, DMD is at 323 Highland Blvd, Natchez, MS 39120. The practice is listed as open Monday through Thursday from 8 AM to 4 PM, and the number is (601)653-0003.\n\nBrennan T. O'Brien, DMD, PA is a dentist at 125 Jefferson Davis Blvd, Natchez, MS 39120. The practice's website lists hours of 8 AM to 5 PM Monday through Thursday, and Friday by appointment only. Call (601)445-8904.\n\nDoherty Vision Clinic: Doherty Patrick OD is an optometrist at 611 Franklin St, Natchez, MS 39120. The clinic is listed as open Monday through Friday from 9 AM to 5 PM, and you can call (601)445-4282."
      }
    ],
    "faqs": [
      {
        "q": "Is there a 24-hour hospital in Natchez, MS?",
        "a": "Yes. Merit Health Natchez, at 54 Sergeant Prentiss Dr, is listed on Google Maps as open 24 hours every day. The phone number is (601)443-2100."
      },
      {
        "q": "Which Natchez clinics list weekend hours?",
        "a": "Natchez After Hours Clinic lists hours from 9 AM to 6 PM on Saturday and Sunday. Fast Pace Health Urgent Care, at 508 US-61, lists hours from 8 AM to 6 PM on Saturday and from 1 to 5 PM on Sunday. Call before you go to confirm."
      },
      {
        "q": "Is there public transportation to medical appointments in Natchez?",
        "a": "The City of Natchez website has a Natchez Transit page, which says public transit systems in the region offer non-emergency medical transportation. Contact Natchez Transit for current details."
      }
    ],
    "categorySlugs": [
      "medical-health"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Medical Providers in Natchez",
    "ctaHref": "/category/medical-health",
    "keywords": [
      "doctors in Natchez MS",
      "medical clinics in Natchez MS",
      "Natchez MS hospital",
      "dentists in Natchez MS",
      "weekend clinic Natchez MS",
      "pediatric clinic Natchez MS"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps"
    ]
  },
  {
    "slug": "best-home-services-natchez-ms",
    "title": "Home Services in Natchez, MS: Plumbers, HVAC and More",
    "h1": "Home Services in Natchez, MS",
    "metaDescription": "Find plumbers, electricians, HVAC contractors and roofers in Natchez, MS and Vidalia, LA, with addresses, phone numbers and hours listed on Google Maps.",
    "intro": "Natchez, Mississippi has plumbers, electricians, heating and cooling contractors, and roofers listed on Google Maps, and several more are listed in Vidalia, Louisiana. This guide gathers their addresses, phone numbers and posted hours in one place. Hours can change, so please call to confirm them before you make plans.",
    "sections": [
      {
        "heading": "Plumbers in Natchez",
        "body": "Roto-Rooter is listed as a plumber at 5 Woodhill Dr, Natchez, MS 39120. Google Maps shows it as open 24 hours, seven days a week. The number to call is (601)445-2120.\n\nPete's Septic Services is a septic service that Google Maps files under plumbers, at 152 Homochitto St, Natchez, MS 39120. The business shows 24-hour availability every day of the week, and you can call (601)334-8860 to ask about your job and confirm when someone is available."
      },
      {
        "heading": "Heating and Air Conditioning Contractors",
        "body": "Natchez Heating & Cooling is an HVAC contractor in Natchez, MS. Its website and Google Maps both list it as open 24 hours. The phone number on its website is (601) 207-8615.\n\nThorpe Sheet Metal offers heating and air conditioning, plumbing and electrical services. You will find the company at 649 US-61, Natchez, MS 39120, with posted hours of 24 hours a day, every day. The phone number is (601)442-3135.\n\nReeves Heating & Cooling is listed as a heating contractor at 3600 Peachtree Dr, Natchez, MS 39120. No hours are shown on Google Maps, so call (601)431-3213 to ask when the office is open.\n\nMyers Electric Inc is listed on Google Maps as an air conditioning contractor. The office is at 1642 Carter St #1, Vidalia, LA 71373, and posted hours are Monday through Friday from 7:30 AM to 4:30 PM. It is closed on Saturday and Sunday. The number is (318)336-5750."
      },
      {
        "heading": "Electricians in Natchez and Vidalia",
        "body": "Eagle Electric is an electrician at 573 US-61, Natchez, MS 39120. The posted schedule is Monday through Friday from 8 AM to 5 PM, with the business closed on weekends. Call (601)446-5900 to get in touch.\n\nNelson Electric & Associates is located at 7 Johnson Cir, Natchez, MS 39120. This electrician lists weekday hours of 8 AM to 4 PM and is closed on Saturday and Sunday. The phone number is (601)660-1962.\n\nMiss-Lou Electric Services Inc is an electrician at 1830 Carter St, Vidalia, LA 71373. Its hours are listed as 8 AM to 5 PM, Monday through Friday, with no weekend hours. You can call the office at (318)336-5239."
      },
      {
        "heading": "Roofing Contractors",
        "body": "Miss-Lou Roofing is a roofing contractor at 903 Kenwood Ln, Natchez, MS 39120. The company lists hours of 8 AM to 6 PM, Monday through Friday, and is closed on weekends. The number to call is (601)807-9279.\n\n318 Construction, LLC is listed as a roofing contractor at 11 Roux 61 Dr, Natchez, MS 39120. Posted hours run from 8 AM to 5 PM on weekdays, and the office is closed on Saturday and Sunday. Call (318)538-1014 to talk about a project.\n\nHewitt’s Roofing, Inc. is at 4430 US-84, Vidalia, LA 71373. This roofing contractor is listed as open Monday through Friday from 8 AM to 4 PM and closed on weekends. The phone number is (800)208-1087."
      }
    ],
    "faqs": [
      {
        "q": "Which plumbers in Natchez are listed as open 24 hours?",
        "a": "Google Maps lists Roto-Rooter, 5 Woodhill Dr, (601)445-2120, as open 24 hours every day. Thorpe Sheet Metal, 649 US-61, (601)442-3135, offers plumbing and 24/7 emergency service. Pete's Septic Services, 152 Homochitto St, (601)334-8860, is a septic company that also shows 24-hour availability. Call first to confirm availability."
      },
      {
        "q": "Which Natchez air conditioning contractors list 24-hour service times?",
        "a": "Natchez Heating & Cooling, (601) 207-8615, and Thorpe Sheet Metal, 649 US-61, (601)442-3135, both show 24-hour schedules on Google Maps. Please confirm by phone."
      },
      {
        "q": "Are electricians in Natchez open on weekends?",
        "a": "Eagle Electric, 573 US-61, and Nelson Electric & Associates, 7 Johnson Cir, are both listed as closed on Saturday and Sunday. Call Eagle Electric at (601)446-5900 or Nelson Electric & Associates at (601)660-1962 to confirm current hours."
      },
      {
        "q": "Where can I find a roofing contractor in Natchez?",
        "a": "Miss-Lou Roofing is at 903 Kenwood Ln, (601)807-9279, and 318 Construction, LLC is at 11 Roux 61 Dr, (318)538-1014. Both list weekday hours and are closed on weekends."
      }
    ],
    "categorySlugs": [
      "home-services"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Home Services in Natchez",
    "ctaHref": "/category/home-services",
    "keywords": [
      "home services Natchez MS",
      "plumber Natchez MS",
      "electrician Natchez MS",
      "HVAC contractor Natchez MS",
      "air conditioning Natchez MS",
      "roofing contractor Natchez MS"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps"
    ]
  },
  {
    "slug": "natchez-farmers-market-guide",
    "title": "Natchez Farmers Market: Saturdays on North Broadway Street",
    "h1": "Natchez Farmers Market on North Broadway Street",
    "metaDescription": "Natchez Farmers Market is at The Bluff, 300 Block N Broadway St, Natchez, MS. Google Maps lists Saturday hours of 8:30 AM to 12 PM. Confirm before you go.",
    "intro": "Natchez Farmers Market sets up at The Bluff in Natchez, MS 39120. Google Maps lists it as a farmers' market that is open on Saturday mornings and closed the rest of the week. If you are planning a weekend in town, here is what we can confirm about the time and place, along with a few other addresses on North Broadway Street.",
    "sections": [
      {
        "heading": "When the Market Is Open",
        "body": "Natchez Farmers Market is listed on Google Maps with Saturday hours of 8:30 AM to 12 PM. It is shown as closed Sunday through Friday, so Saturday morning is the time to plan around. The City of Natchez website also carries a notice titled \"Downtown Farmers Market - Every Saturday.\"\n\nIf you plan to go in January or later, confirm that the market is being held before you make the trip.\n\nNatchez Farmers Market has no phone number or website of its own on Google Maps. Before you make a special trip, check the Visit Natchez events calendar or look at the current Google Maps listing to confirm the hours, especially around a holiday."
      },
      {
        "heading": "Finding It at The Bluff",
        "body": "Natchez Farmers Market uses a block address instead of a single building number. Enter \"The Bluff, 300 Block N Broadway St, Natchez, MS 39120\" or search for the market by name on Google Maps.\n\nThe Bluff is a setting visitors may come across more than once during a stay. The local tourism site, Visit Natchez, describes Bluff Park as part of Historic Downtown Natchez, and its calendar has included other gatherings along Broadway Street, among them an art show, a car show and a chili cook-off."
      },
      {
        "heading": "What to Know Before You Shop",
        "body": "Natchez Farmers Market has been mentioned by Visit Natchez among the happenings on its Christmas in Natchez page. If your visit falls during the holidays, confirm that the market is being held on the Saturday you plan to go."
      },
      {
        "heading": "Other Stops on North Broadway Street",
        "body": "Visit Natchez at The Depot is the visitor center at 200 North Broadway Street. The train depot at that address was built in early 1910 as a passenger depot for the Yazoo and Mississippi Valley Railroad. The visitor center is open Tuesday through Saturday from 8:30 AM to 5 PM and Sunday from 10:30 AM to 3 PM, and it is closed Monday.\n\nWardo's, at 309 North Broadway Street, is described by Visit Natchez as a family-owned eatery with New Orleans style poboys and hand-scooped ice cream. Wardo's opens at 11 AM and is closed on Tuesday. Its Saturday hours are 11 AM to 10 PM, and the phone number is (769) 355-2248.\n\nSmoot's Grocery Blues Lounge is listed on Google Maps as a bar at 319 N Broadway St. Visit Natchez describes it as a restored juke joint with live music. Call (601) 653-0731 to confirm hours and find out what is scheduled."
      }
    ],
    "faqs": [
      {
        "q": "What day is the Natchez Farmers Market open?",
        "a": "Natchez Farmers Market is listed on Google Maps as open on Saturday from 8:30 AM to 12 PM and closed every other day. Confirm the dates and hours before you go."
      },
      {
        "q": "Where is the Natchez Farmers Market?",
        "a": "Natchez Farmers Market is at The Bluff, 300 Block N Broadway St, Natchez, MS 39120."
      },
      {
        "q": "Is there a phone number for the Natchez Farmers Market?",
        "a": "Natchez Farmers Market does not show a phone number or website on Google Maps. For updates, check the Visit Natchez events calendar."
      }
    ],
    "categorySlugs": [
      "farmers-market"
    ],
    "maxBusinesses": 12,
    "ctaLabel": "See Upcoming Farmers Market Events",
    "ctaHref": "/farmers-market",
    "keywords": [
      "Natchez Farmers Market",
      "farmers market Natchez MS",
      "Natchez Saturday market",
      "North Broadway Street Natchez",
      "The Bluff Natchez",
      "downtown Natchez farmers market"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps"
    ]
  },
  {
    "slug": "best-auto-repair-natchez-ms",
    "title": "Auto Repair in Natchez, MS: Mechanics and Tire Shops",
    "h1": "Auto Repair in Natchez, MS",
    "metaDescription": "Find auto repair in Natchez, MS, including tire shops, oil change service and auto body shops, with addresses, phone numbers and weekend hours.",
    "intro": "Natchez, Mississippi has auto repair shops, tire shops and auto body shops along US-61, Sgt Prentiss Drive, John R Junkin Drive and other local streets. This guide gives you addresses and phone numbers so you can call before you drive over. Hours can change, so please confirm them by phone or on the business website when there is one.",
    "sections": [
      {
        "heading": "Auto Repair Shops on Weekdays",
        "body": "THOMAS AUTO REPAIR is at 777 US-61, Natchez, MS 39120. The shop is listed as open Monday through Friday from 8 AM to 5:30 PM and closed on weekends. The phone number is (601) 597-3042.\n\nPro Automotive Specialists is also on the highway, at 636 US-61, Natchez, MS 39120. Its listed hours are 8 AM to 5 PM, Monday through Friday, with no weekend hours. Call (601) 897-0152 to ask about the work your vehicle needs.\n\nBig James Transmissions is an auto repair shop at 65 Minor St, Natchez, MS 39120. Google Maps does not show hours for this one, so call (601) 304-2200 before you go.\n\nMississippi Auto Direct is a used car dealership with a service department at 250 John R Junkin Dr, Natchez, MS 39120. The dealership's listed hours are 8 AM to 6 PM on weekdays and 9 AM to 3 PM on Saturday, and it is closed on Sunday. Service hours may differ, so call (877) 886-4743 and ask for the service department before you go, especially on a Saturday."
      },
      {
        "heading": "Repair and Oil Changes on Weekends",
        "body": "Johnson Roadside & Automotive Service, at 33 E Oak St, Natchez, MS 39120, has the longest listed hours in this guide. It is shown as open 24 hours on Friday, Saturday and Sunday, and from 6 AM to 8 PM Monday through Thursday. The number to call is (601) 493-4218.\n\nGrease Monkey is an auto repair shop at 268 Sgt Prentiss Dr, Natchez, MS 39120. Listed hours run from 8 AM to 7 PM on weekdays, 8 AM to 6 PM on Saturday and 9 AM to 5 PM on Sunday. You can reach the staff at (601) 442-0123.\n\nWalmart Auto Care Center is at 314 Sgt Prentiss Dr, Natchez, MS 39120, and is listed as open from 7 AM to 7 PM every day. Its website names oil changes, tire changes and battery installation among the services, and you can schedule online or call (601) 442-3336."
      },
      {
        "heading": "Tire Shops in Natchez",
        "body": "Natchez Tires and Rims is at 200 Col John Pitchford Pkwy, Natchez, MS 39120. This tire shop is listed as open Monday through Saturday from 8 AM to 5:30 PM and closed on Sunday. Call (769) 355-2030.\n\nGene's Tire Centers, at 521 US-61, Natchez, MS 39120, has listed hours of 7:30 AM to 4 PM, Monday through Friday. The phone number is (601) 304-1361.\n\nArthur's Tires also has a 7:30 AM weekday start, at 327 Highland Blvd, Natchez, MS 39120. It is listed as open until 5 PM and closed on weekends. Call (601) 446-9696.\n\nS & T Discount Tire & Supply is at 5 Sgt Prentiss Dr, Natchez, MS 39120, with listed hours of 8 AM to 5 PM on weekdays. The number is (601) 446-8080.\n\nJesse's Tires, at 339 Lower Woodville Rd, Natchez, MS 39120, is listed as open from 8 AM to 5 PM Monday through Wednesday and from 8 AM to 1 PM on Saturday. Call (318) 719-1005 for Thursday and Friday hours.\n\nFirestone Complete Auto Care is listed as a tire shop at 300 John R Junkin Dr, Natchez, MS 39120. Its regular weekend hours are 7 AM to 6 PM on Saturday and 8 AM to 5 PM on Sunday. The phone number is (601) 365-0590."
      },
      {
        "heading": "Auto Body Shops and Parts",
        "body": "Natchez Collision Center is an auto body shop at 386 Liberty Rd, Natchez, MS 39120. Listed hours are 7:30 AM to 5:30 PM, Monday through Friday, and the phone number is (601) 445-0473.\n\nAlexander Body Shop is at 618 US-61, Natchez, MS 39120, and can be reached at (601) 442-4007. It is listed as open from 8 AM to 5 PM on weekdays.\n\nMcDonald Collision, LLC. keeps the same listed weekday hours at 453 John R Junkin Dr, Natchez, MS 39120. Call (601) 304-9955 to speak with the shop.\n\nNatchez Auto Electric is listed as an auto parts store at 268 Highland Blvd, Natchez, MS 39120. It is shown as open from 8 AM to 5:30 PM on weekdays and 8 AM to 1 PM on Saturday. The number is (601) 442-5333."
      }
    ],
    "faqs": [
      {
        "q": "Which auto repair shops in Natchez are listed as open on Sunday?",
        "a": "Johnson Roadside & Automotive Service is listed as open 24 hours on Sunday, and Grease Monkey is listed from 9 AM to 5 PM. Walmart Auto Care Center is listed from 7 AM to 7 PM. Firestone Complete Auto Care, at 300 John R Junkin Dr, is listed from 8 AM to 5 PM. Call first to confirm."
      },
      {
        "q": "Where can I get an oil change in Natchez, MS?",
        "a": "Walmart Auto Care Center at 314 Sgt Prentiss Dr offers oil changes. You can schedule with Walmart through its website or call (601) 442-3336."
      },
      {
        "q": "Which Natchez tire shops are listed as open on Saturday?",
        "a": "Natchez Tires and Rims is listed from 8 AM to 5:30 PM on Saturday, Firestone Complete Auto Care is listed from 7 AM to 6 PM, and Jesse's Tires is listed from 8 AM to 1 PM. Please confirm by phone before you go."
      },
      {
        "q": "Is there a transmission shop in Natchez?",
        "a": "Big James Transmissions is an auto repair shop at 65 Minor St, Natchez, MS 39120. Hours are not shown on Google Maps, so call (601) 304-2200."
      }
    ],
    "categorySlugs": [
      "auto-services"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Auto Services in Natchez",
    "ctaHref": "/category/auto-services",
    "keywords": [
      "auto repair Natchez MS",
      "mechanic Natchez MS",
      "tire shop Natchez MS",
      "oil change Natchez MS",
      "auto body shop Natchez MS",
      "auto repair open Sunday Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://www.walmart.com/store/874-natchez-ms/?veh=seo_loc"
    ]
  },
  {
    "slug": "best-shopping-natchez-ms",
    "title": "Shopping in Natchez, MS: Antiques, Art and Gifts",
    "h1": "Shopping in Natchez, MS: Antiques, Boutiques, Art and Gift Shops",
    "metaDescription": "Shopping in Natchez, MS: an antique mall on Franklin St, art and boutiques on Main St, and gift shops at Rosalie Mansion and Magnolia Hall.",
    "intro": "Natchez has a long shopping history. According to Visit Natchez, goods from all over the country once passed through the city as they moved along the Natchez Trace. Today, visitors can look for antiques, local art, home decor and souvenirs at the places below. Hours can change, so please confirm them by phone or on the shop's website before you go.",
    "sections": [
      {
        "heading": "Antiques on Franklin Street",
        "body": "Franklin Street is the local Antique Row. Lower Lodge Antique Mall is an antique store at 712 Franklin St, Natchez, MS 39120. Google Maps lists it as open Monday through Saturday from 10 AM to 5 PM and closed on Sunday. The shop says it has been in business since 1987 and also offers furniture restoration. Call (601) 442-2617 to confirm the hours or ask what is in stock.\n\nMrs Holder's Antiques is at 634 Franklin St # A. Its listed hours are 10 AM to 5 PM Monday through Saturday, and the phone number is (601) 442-0675.\n\nFranklin Street Relics is at 512 Franklin St. The shop is listed as open daily, with Sunday hours of 10 AM to 3 PM. Call (601) 653-4112 to confirm the hours."
      },
      {
        "heading": "Art and Boutiques on Main Street",
        "body": "ArtsNatchez Gallery is at 425 Main St, Natchez, MS 39120, in the heart of downtown. The gallery represents various Natchez artists and craftsmen, and its Visit Natchez listing mentions jewelry, paintings, sculptures and pottery. Google Maps shows it open every day from 10 AM to 5 PM. You can call (601) 442-0043 or visit gallery.artsnatchez.com to check before your trip.\n\nThe Golden Kow is an art, gift and home boutique at 401 Main Street, Natchez, MS 39120. Visit Natchez names local artist Kristen Oaks White as the owner and describes original artwork, custom stationery, home decor and gifts. The shop's Natchez Heritage Toile Collection celebrates the architecture and landmarks of the city, with the design featured on tea towels, pillows, umbrellas and more.\n\nA Gallerie Boutique is at 400 Main St, Natchez, MS 39120. Google Maps lists its hours as 12 PM to 5 PM Monday through Friday and 11 AM to 4 PM on Saturday, with the store closed on Sunday. Call (601) 304-2115 to confirm the hours or ask what the boutique carries."
      },
      {
        "heading": "Gift Shops at Historic Houses",
        "body": "Rosalie Mansion has a large gift shop in the Carriage House on its grounds at 100 Orleans St, Natchez, MS 39120. The mansion's website describes unique items in all price ranges. The gift shop's phone number is (601) 445-4555.\n\nMagnolia Hall, at 215 South Pearl Street at Washington Street, also has a gift shop on the premises. The house is the headquarters of the Natchez Garden Club, and all tours begin in the gift shop. The club's website lists tours seven days a week at 11 AM, 12 PM, 1 PM and 2 PM. Admission is listed as $20 for adults and $12 for students, while children 6 and under are free."
      },
      {
        "heading": "More Places for Gifts and Home Decor",
        "body": "1720 Gallery & Gift Shop is at 227 N Dr. Martin Luther King Jr. St. The Visit Natchez listing for the shop calls it a community gathering space, something like the town living room, and invites guests in for breakfast or lunch. Google Maps lists the shop as a restaurant. Published hours differ from one source to another, so call (601) 571-8711 before you go.\n\nSilver Street Gallery & Gifts is located at Natchez Under-the-Hill, at 27 Silver Street (27A on Google Maps). Visit Natchez says the store offers gifts, home decor and Mississippi-made items, including jewelry, edible treats and art from southern artists. Google Maps lists the store as open every day, and the phone number is (601) 870-1237.\n\nHal Garner at Nest is at 505 Franklin Street in historic downtown Natchez, and Visit Natchez describes it as a locals' favorite. The shop offers seasonal blooming flowers, gifts and home decor, along with event planning services. Published opening days differ from one source to another, so call (601) 446-3011 before you visit."
      }
    ],
    "faqs": [
      {
        "q": "Where can I shop for antiques in Natchez, MS?",
        "a": "Franklin Street is the local Antique Row. Lower Lodge Antique Mall is an antique store at 712 Franklin St, Natchez, MS 39120, and its phone number is (601) 442-2617. Mrs Holder's Antiques is at 634 Franklin St # A, (601) 442-0675, and Franklin Street Relics is at 512 Franklin St, (601) 653-4112. Call each shop to confirm hours before you go."
      },
      {
        "q": "Where can I find work by local artists in Natchez?",
        "a": "ArtsNatchez Gallery at 425 Main St represents various Natchez artists and craftsmen. The Golden Kow at 401 Main Street also features original artwork, according to Visit Natchez."
      },
      {
        "q": "Are any Natchez shops open on Sunday?",
        "a": "Google Maps lists ArtsNatchez Gallery as open on Sunday from 10 AM to 5 PM and Silver Street Gallery & Gifts as open from 11 AM to 5:30 PM. Franklin Street Relics is also listed as open on Sunday, from 10 AM to 3 PM. Lower Lodge Antique Mall and A Gallerie Boutique are listed as closed that day. Please confirm by phone before visiting."
      },
      {
        "q": "Do historic houses in Natchez have gift shops?",
        "a": "Yes. Rosalie Mansion has a large gift shop in its Carriage House at 100 Orleans St, and Magnolia Hall has one on the premises at 215 South Pearl Street."
      }
    ],
    "categorySlugs": [
      "shopping-retail"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Shopping in Natchez",
    "ctaHref": "/category/shopping-retail",
    "keywords": [
      "shopping in Natchez MS",
      "Natchez antique store",
      "Natchez gift shop",
      "Natchez boutique",
      "Natchez art gallery",
      "downtown Natchez shopping"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://visitnatchez.org/listing/the-golden-kow/",
      "https://natchezgardenclub.org/tours-2/"
    ]
  },
  {
    "slug": "best-hair-salons-natchez-ms",
    "title": "Hair Salons and Barbers in Natchez, MS",
    "h1": "Hair Salons and Barbers in Natchez, Mississippi",
    "metaDescription": "Find hair salons and barber shops in Natchez, MS, with addresses, phone numbers and posted hours, plus the story of barber and diarist William Johnson.",
    "intro": "Natchez has hair salons, beauty salons and barber shops to choose from, whether you live here or need a trim during a visit. This guide gives addresses, along with phone numbers and hours where Google Maps shows them. Hours can change, so please call to confirm before you go.",
    "sections": [
      {
        "heading": "Hair Salons in Natchez",
        "body": "Anruss & Co is at 212 N Commerce St, and the phone number is (601) 445-2007. Its Visit Natchez listing describes a full service hair salon in downtown Natchez with spa services such as massage and facial treatments, plus gifts and specialty items. Posted hours are 7:30 AM to 7 PM Tuesday through Friday and 7:30 AM to 1 PM on Saturday.\n\nSalon Reverie is at 403 Main St and can be reached at (601) 330-5474. The salon is listed as open from 9 AM to 5 PM Monday through Thursday, 9 AM to 6 PM on Friday and 10 AM to 4 PM on Saturday.\n\nToby Salon is at 205 N Wall St, with the phone number (504) 214-6505. Doors are listed as opening at 9 AM Tuesday through Friday, closing at 5 PM on Tuesday and Friday and at 6 PM on Wednesday and Thursday. Saturday hours are 8 AM to 2 PM."
      },
      {
        "heading": "Beauty Salons Around Town",
        "body": "Mane Event is at 102 Homochitto St, and the number is (601) 445-7300. Posted hours are 9 AM to 5 PM, Tuesday through Friday.\n\nGwen's Creative Concept is at 205 Lynda Lee Dr, with the phone number (601) 870-7856. This beauty salon is listed as open from 9 AM to 5 PM on Tuesday, Wednesday and Friday, and from 7 AM to 1 PM on Saturday. Call for Thursday hours.\n\nCarter's Hair & Styling Palace is at 308 N Dr Ml King Jr St. No hours are shown on Google Maps, so call (601) 445-0945 before you visit."
      },
      {
        "heading": "Barber Shops in Natchez",
        "body": "Rebel Barber Shop is at 174 Sgt Prentiss Dr A, and the phone number is (601) 445-4301. The shop posts hours of 7 AM to 5 PM on weekdays and 7 AM to noon on Saturday.\n\nDons Barber Style Shop is at 6 St Catherine St. It is listed as open from 8 AM to 5 PM on Monday, Tuesday, Thursday and Friday, and from 9 AM to 5 PM on Saturday. No phone number is shown.\n\nUpper Kutz is at 809 M.L.K. Jr Rd and can be reached at (601) 897-0375. Hours are listed as 10 AM to 6 PM every day except Wednesday and Sunday, when the shop is closed.\n\nSouthside Barber & Style is at 2 Sgt Prentiss Dr, with the phone number (601) 442-7171. Its posted hours are 10 AM to 5 PM, Tuesday through Friday.\n\nA Touch Of Perfection Kutzs is at 281 Country Club Dr, and the number is (601) 597-2203. This one keeps weekend hours, listed as 7 AM to 2 PM on Saturday and 7:30 AM to 1:30 PM on Sunday.\n\nLaird's Barber & Style Center is at 166 E Franklin St. Visit Natchez says the Laird family has been styling hair for Natchez families for years. Hours are not shown, so call (601) 442-7271."
      },
      {
        "heading": "Barbering in Natchez History",
        "body": "William Johnson, known as the \"barber\" of Natchez, was born into slavery and freed at age eleven, according to the National Park Service. He apprenticed with his brother-in-law James Miller, bought the barber shop in 1830 for three hundred dollars and taught the trade to free Black boys. His 16-year diary details everyday life in the city.\n\nThe Jessie H. Winston House, at 81 East Franklin Street, recalls a more recent career. Visit Natchez says Winston was a barber for 89 years and gave his last haircut at age 101. His barbershop is located behind the home. Winston died in 2020 at age 109."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez barber shop lists Sunday hours?",
        "a": "A Touch Of Perfection Kutzs, at 281 Country Club Dr, lists Sunday hours of 7:30 AM to 1:30 PM. Call (601) 597-2203 to confirm."
      },
      {
        "q": "Where can I get a haircut in Natchez on a Monday?",
        "a": "Salon Reverie, Rebel Barber Shop, Dons Barber Style Shop and Upper Kutz all list Monday hours on Google Maps."
      },
      {
        "q": "Where can I buy beauty supplies in Natchez?",
        "a": "Hair Crown Beauty Supply is at 261 Devereux Dr #21, phone (601) 445-4124, and Beauty Town is at 261 Devereux Dr #10A, phone (601) 442-7661. Both are listed as open Monday through Saturday."
      }
    ],
    "categorySlugs": [
      "personal-care"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Personal Care in Natchez",
    "ctaHref": "/category/personal-care",
    "keywords": [
      "hair salons in Natchez MS",
      "barber shops in Natchez MS",
      "beauty salon Natchez MS",
      "Natchez barber shop",
      "haircut in Natchez Mississippi",
      "hair salon downtown Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://www.nps.gov/natc/learn/historyculture/williamjohnson.htm"
    ]
  },
  {
    "slug": "best-lawyers-financial-services-natchez-ms",
    "title": "Lawyers and Financial Services in Natchez, MS",
    "h1": "Lawyers, Banks and Accountants in Natchez, Mississippi",
    "metaDescription": "Find attorneys, banks and accountants in Natchez, MS, with street addresses, phone numbers and weekday hours to confirm before you visit.",
    "intro": "Natchez has law offices, bank branches and accountants with addresses on Main Street, Franklin Street, US-61 and beyond. This guide gathers addresses, phone numbers and hours shown on Google Maps. Hours can change, so please call to confirm before you go.",
    "sections": [
      {
        "heading": "Law Offices on Main, Market and Franklin Streets",
        "body": "Law Office of Timothy Blalock (Se Habla Español) is at 220 Main St, and its name tells Spanish speakers they are welcome to call (601)445-5696. The office lists hours of 8:30 AM to 5 PM Monday through Thursday and 8:30 AM to 12 PM on Friday.\n\nHunter Law, listed as a personal injury attorney, is at 316 Main St. The phone number is (601)895-2106. Posted hours are 9 AM to 5 PM Monday through Wednesday; call for Thursday and Friday hours.\n\nLisa D Jordan Law Office is also at 316 Main St. Google Maps does not show hours, so call (601)442-1962 before visiting.\n\nBenoist Law Offices is at 329 Market St. No hours are shown here either, and the number is (601)445-4148.\n\nBullen Law Office PLLC is at 300 Franklin St. It lists hours of 9 AM to 5 PM, Monday through Friday.\n\nSanders Law Firm PLLC, listed as a trial attorney, is at 604 Franklin St. The firm shows hours of 9 AM to 5 PM Monday through Wednesday; call for Thursday and Friday hours. The phone number is (601)445-5570."
      },
      {
        "heading": "Attorneys on Commerce, Broadway and Wall Streets",
        "body": "Chandler Law Firm PLLC is at 126 S Commerce St Suite 101. Call (601)442-2772. Listed hours are 9 AM to 5 PM Monday through Thursday and 9 AM to 3 PM on Friday.\n\nJoe Meng Attorney at Law PC, listed as a personal injury attorney, is at 205 S Broadway St A. The office shows hours of 8:30 AM to 4 PM Monday through Thursday; call to check Friday hours. The number is (601)445-8111.\n\nJack Lazarus Law Offices PLLC is at 106 S Wall St. The office handles Chapter 7 and Chapter 13 bankruptcy. The phone number is (601)445-8899."
      },
      {
        "heading": "Banks in Natchez",
        "body": "Home Bank has three Natchez locations on Google Maps: 500 Main St, (601)445-5576; 411 US-61, (601)445-2480; and 55 Sgt Prentiss Dr, (601)445-2479. All three list weekday hours starting at 9 AM. The Main Street branch closes at 4 PM Monday through Thursday, while the other two close at 5 PM.\n\nConcordia Bank & Trust Co is at 300 Main St, (601)445-7766; 516 US-61, (601)445-7755; and 45 Sgt Prentiss Dr, (601)442-9441. Each branch lists hours of 9 AM to 4 PM Monday through Thursday and 9 AM to 5 PM on Friday.\n\nRegions Bank is at 413 S Canal St, (601)361-1010; 265 Devereux Dr, (601)361-9700; and 55 Sergeant Prentiss Dr #1, (601)361-9660. These branches show hours of 9 AM to 4:30 PM Monday through Thursday and 9 AM to 5 PM on Friday.\n\nDelta Bank is at 173 US-61, and its number is (601)446-5925. The lobby is open 9 AM to 4 PM Monday through Thursday and 9 AM to 5 PM on Friday. The drive-thru is open 8 AM to 5 PM Monday through Thursday and 8 AM to 5:30 PM on Friday.\n\nUMB has several Natchez branches, including one at 1 Morgantown Rd. That branch shows weekday hours of 9 AM to 5:30 PM, and its phone number is (601)445-7032. Other branches are at 75 Melrose Montebello Pkwy, (601)445-7000, and 203 S Commerce St, (601)445-7011."
      },
      {
        "heading": "Accountants and Tax Help",
        "body": "Taxes For You, listed as an accountant, is at 601 Main St A. Posted hours are 8 AM to 5 PM, Monday through Friday. Call (601)445-6062 to confirm them and ask about services.\n\nShirley Priest, EA is also listed as an accountant, at 111 Thistledown Dr. The office shows hours of 9 AM to 6 PM on weekdays, and the number is (601)304-0400.\n\nSilas Simmons LLP is at 209 N Commerce St. The phone number is (601)442-7411."
      }
    ],
    "faqs": [
      {
        "q": "Are banks in Natchez open on Saturday?",
        "a": "The bank branches in this guide with listed hours are shown as closed on Saturday and Sunday on Google Maps. Call your branch to confirm its hours."
      },
      {
        "q": "Is there a Natchez law office that advertises Spanish?",
        "a": "Yes. Law Office of Timothy Blalock (Se Habla Español) is at 220 Main St. The phone number is (601)445-5696."
      },
      {
        "q": "Which Natchez attorneys are listed for personal injury?",
        "a": "Google Maps lists Joe Meng Attorney at Law PC at 205 S Broadway St A and Hunter Law at 316 Main St as personal injury attorneys."
      },
      {
        "q": "Where can I find an accountant in Natchez?",
        "a": "Taxes For You is at 601 Main St A, and Shirley Priest, EA is at 111 Thistledown Dr. Both list weekday hours. Silas Simmons LLP is at 209 N Commerce St, and its phone number is (601)442-7411."
      }
    ],
    "categorySlugs": [
      "legal-financial"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Legal & Financial Services",
    "ctaHref": "/category/legal-financial",
    "keywords": [
      "lawyers in Natchez MS",
      "Natchez attorney",
      "law firm Natchez Mississippi",
      "banks in Natchez MS",
      "accountant Natchez MS",
      "financial services Natchez MS"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps"
    ]
  },
  {
    "slug": "best-hotels-real-estate-natchez-ms",
    "title": "Hotels and Real Estate Offices in Natchez, MS",
    "h1": "Hotels, Inns and Real Estate Offices in Natchez, Mississippi",
    "metaDescription": "Find addresses and phone numbers for inns, bed and breakfasts, hotels and real estate offices in Natchez, MS, plus office hours from Google Maps.",
    "intro": "Natchez, Mississippi has historic bed and breakfasts, hotels and several real estate offices, so this guide covers both a short visit and a possible move. The details below come from Google Maps, the businesses' own websites and the Visit Natchez tourism site. Hours and services can change, so please confirm by phone or on the business website before you go.",
    "sections": [
      {
        "heading": "Historic Inns With a Story",
        "body": "Linden Historic Bed & Breakfast is at 1 Conner Cir, Natchez, MS 39120, in a historic home dated to about 1790. The inn also hosts weddings and events, and its website has pages for accommodations, accessibility, policies and gift certificates. Call (769) 355-2127 to ask about rooms.\n\nRavenna Bed and Breakfast welcomes guests at 8 Ravenna Ln, Natchez, MS 39120. The mansion was built in 1836 for William Harris by the Neibert & Gemmell contracting firm. It is a Greek Revival home with double galleries at the front and rear, trimmed with Doric and Ionic columns, and its website says it is on the National Register of Historic Places. The phone number is (601) 431-6411.\n\nWeymouth Hall sits on a high bluff above the Mississippi River at 1 Cemetery Road, Natchez, MS 39120. Guests are served a southern breakfast overlooking the water, and the view takes in the river, Louisiana farmland and forest. The property also hosts weddings outdoors on the bluff, with room to move indoors if the weather does not cooperate. Downtown shops, restaurants and attractions are a short drive away. Call 601-445-2304 for reservations."
      },
      {
        "heading": "More Bed and Breakfasts in Natchez",
        "body": "Natchez Manor Bed & Breakfast is at 600 Franklin St, Natchez, MS 39120, and the phone number is (601) 442-4441.\n\nBeaumont House Bed and Breakfast Natchez, MS is at 815 Main St, Natchez, MS 39120. You can call (601) 660-0688 or visit thebeaumonthousenatchez.com to ask about a stay.\n\nThe Riverboat Bed and Breakfast is at 115 S Canal St, Natchez, MS 39120. The number to call is (601) 445-8217, and the website is theriverboatbnb.com.\n\nThe Kings Daughters Bed & Breakfast is at 32 Cemetery Rd, Natchez, MS 39120. It sits on the bluff overlooking the Mississippi River and has five guest rooms. Reach the inn at (601) 660-1178 or through thekingsdaughtersbandb.com."
      },
      {
        "heading": "Hotels for a Simple Overnight Stay",
        "body": "Natchez Grand Hotel & Suites is at 111 N Broadway Street in downtown Natchez, across from the Natchez Convention Center. The hotel has 119 rooms, and the phone number is (601) 446-9994.\n\nRed Carpet Inn is at 271 D'Evereaux Drive, Natchez, MS 39120, and its website describes the location as convenient to major highways. Check-in is at 2:00 PM and check-out is at 11:00 AM. The hotel lists complimentary breakfast, free on-site parking, free wifi and a guest laundry, along with a microwave and minifridge. Pets are welcome, though fees may apply. Call (601) 442-3686 to check availability and ask about pet fees.\n\nHoliday Inn Express & Suites is listed by Visit Natchez at 639 South Canal Street, Natchez, MS 39120. The tourism site describes it as within walking distance of historic downtown. The phone number is (601) 442-4462. Check current rooms and amenities with the hotel before you book."
      },
      {
        "heading": "Real Estate Offices in Natchez",
        "body": "Bluff City Real Estate is at 131 S Commerce St, Natchez, MS 39120. Its website lists office hours of 9 AM to 5 PM, Monday through Friday, with agents on call after hours and on weekends. The phone number is (601) 442-9999.\n\nMiss Lou Realty is at 331 Market St #5, Natchez, MS 39120. Its listed hours are 9 AM to 5 PM, Monday through Friday, and the number is (601) 304-2218.\n\nRe/Max Elite Realty is at 212 Main St, Natchez, MS 39120. The office is listed as open from 8:30 AM to 5 PM on weekdays and closed on weekends. Call (601) 445-5555.\n\nStedman Ulmer Properties is also on Main Street, at 114 Main St, Natchez, MS 39120. Weekday hours are shown as 8:30 AM to 5 PM, with the office closed on Saturday and Sunday. The number is (601) 442-2286.\n\nPaul Green Real Estate is at 301 US-61, Natchez, MS 39120. The agency is listed as open from 7:30 AM to 5 PM Monday through Thursday and from 7:30 AM to 1 PM on Friday. It is closed on weekends, and the phone number is (601) 442-2768.\n\nCENTURY 21 River Cities Realty is at 110 N Union St, Natchez, MS 39120. Google Maps does not show hours for this office, so call (601) 446-6474 before you stop by."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez bed and breakfasts overlook the Mississippi River?",
        "a": "Weymouth Hall, at 1 Cemetery Road, sits on a high bluff above the river and serves guests a southern breakfast overlooking the water. Call Weymouth Hall at 601-445-2304 to ask about rooms. The Kings Daughters Bed & Breakfast, at 32 Cemetery Rd, is also on the bluff overlooking the river, and its phone number is (601) 660-1178."
      },
      {
        "q": "Is there a pet-friendly hotel in Natchez?",
        "a": "Red Carpet Inn at 271 D'Evereaux Drive says pets are welcome and that fees may apply. Call (601) 442-3686 to confirm the details before you arrive."
      },
      {
        "q": "Which Natchez real estate office is listed as open on weekends?",
        "a": "None of the offices in this guide with confirmed hours lists weekend office hours. Bluff City Real Estate, at 131 S Commerce St, says its agents are on call after hours and on weekends. Call (601) 442-9999."
      },
      {
        "q": "How old is the Ravenna mansion?",
        "a": "Ravenna was built in 1836, according to its website. It now operates as Ravenna Bed and Breakfast at 8 Ravenna Ln."
      }
    ],
    "categorySlugs": [
      "real-estate-hotels"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse Hotels & Real Estate in Natchez",
    "ctaHref": "/category/real-estate-hotels",
    "keywords": [
      "hotels in Natchez MS",
      "bed and breakfast Natchez MS",
      "Natchez real estate offices",
      "historic inns Natchez Mississippi",
      "real estate agency Natchez MS",
      "where to stay in Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "http://natchezbedandbreakfast.com/",
      "http://www.weymouthhall.com/",
      "https://www.lindenbandb.com/?utm_source=google&utm_medium=gbp"
    ]
  },
  {
    "slug": "churches-natchez-ms",
    "title": "Churches in Natchez, MS: History and Visitor Guide",
    "h1": "Churches in Natchez, MS",
    "metaDescription": "Visit historic churches in Natchez, MS, from St Mary's Basilica to Rose Hill Baptist Church, with addresses, phone numbers and history for visitors.",
    "intro": "Natchez, Mississippi, has Catholic, Episcopal, Baptist, Methodist and Presbyterian churches with stories that reach back to the 1800s. Several stand within walking distance of one another downtown, and others are a short drive away. Hours can change, so please call a church before you visit.",
    "sections": [
      {
        "heading": "Catholic Churches and the Basilica",
        "body": "St Mary's Basilica stands at 105 S Union St, at the corner of Main and Union Streets. It is a minor basilica that once served as the cathedral for the state diocese. The church received its first blessing in 1843, and Visit Natchez describes it as the oldest Catholic building still in use in Mississippi. Call (601) 445-5616 before you visit the basilica.\n\nHoly Family Catholic Church is at 16 Orange Ave, on the corner of St. Catherine Street. Built about 1894, it was the first Catholic church for a Black congregation in Mississippi. The phone number is (601) 445-5700."
      },
      {
        "heading": "Trinity Episcopal Church",
        "body": "Trinity Episcopal Church is at 305 S. Commerce Street. It was founded in 1822, and Visit Natchez calls it the oldest church building in Natchez. The phone number is (601) 445-8432."
      },
      {
        "heading": "Presbyterian Churches",
        "body": "First Presbyterian Church of Natchez is at 400 State St, at the corner of South Pearl Street. The Federal-style church was constructed in 1828 and 1829 on the site of an earlier one. Stratton Chapel, added to the rear in about 1900, is named for Joseph B. Stratton, who became pastor in 1843. Visit Natchez says the chapel houses \"Natchez in Historic Photographs,\" a collection of more than 500 images of early Natchez. The gallery is at Stratton Chapel, 405 State Street, and is open Monday to Saturday, 10 a.m. to 4 p.m., and closed Sunday. The church's phone number is (601) 442-2581.\n\nPine Ridge Presbyterian Church is at 1782 Pine Ridge Road, about 7 miles north of Natchez. This simple brick church was struck by a tornado in the early 20th century. Most of the structure withstood the storm, and the church was rebuilt."
      },
      {
        "heading": "Methodist and AME Churches",
        "body": "Jefferson Street Methodist Church is at 511 Jefferson St, on the corner of North Union Street. The present building dates to 1872 and stands on the site of two earlier churches. Its congregation, one of the earliest in the state, built its first church in 1807. Call (601) 442-3795 for visiting hours.\n\nZion Chapel AME Church is at 228 N Dr Ml King Jr St. It was built in 1858 as Second Presbyterian Church and sold to the AME church in 1866. Hiram R. Revels became its first minister. In 1870, he became the first Black man to serve in either house of the U.S. Congress. The phone number is (601) 442-1396.\n\nSt. John's United Methodist Church is at 323 N. Martin Luther King Jr. Street, at the intersection of High Street. The brick church has served its congregation since about 1886.\n\nWashington Methodist Church is at 814 Highway 61 North in the village of Washington, about 8 miles north of Natchez. It was the first Methodist church organized in the Mississippi Territory. The present building went up in 1828, using handmade, sun-dried bricks."
      },
      {
        "heading": "Baptist Churches",
        "body": "Rose Hill Baptist Church is at 607 Madison St. Organized before the Civil War, it is described by Visit Natchez as the oldest organized Black Baptist congregation in Mississippi. The brick building dates to 1908 and replaced a frame church that burned in 1907. The phone number is (601) 445-4386.\n\nBeulah Baptist Church, at 710 Beulah Street, played a major role in meetings during the civil rights era of the 1960s. It was also the site of arrests during the Parchman Ordeal in 1965.\n\nClarmount Baptist Church is a frame church on a knoll at 114 Cemetery Road. The congregation traces its beginnings to 1857, when it purchased land in Giles Bottom. Service times are listed on a sign in front of the church.\n\nFirst Baptist Church is at 150 Devereux Dr, and its phone number is (601) 442-1464. Parkway Baptist Church is at 117 Sgt Prentiss Dr, and you can reach it at (601) 442-7434."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez church is linked to Hiram R. Revels?",
        "a": "Zion Chapel AME Church, at 228 N Dr Ml King Jr St, had Revels as its first minister. He later served in the U.S. Senate and became the first president of what is now Alcorn State University."
      },
      {
        "q": "Can I walk between historic churches in downtown Natchez?",
        "a": "Yes. Visit Natchez lists St Mary's Basilica, Trinity Episcopal Church, Holy Family, Rose Hill, First Presbyterian and the Jefferson Street church among the downtown houses of worship within walking distance."
      },
      {
        "q": "How do I find service times for churches in Natchez?",
        "a": "Call the church directly, since times can change. Clarmount Baptist Church also lists its service times on a sign in front of the building."
      }
    ],
    "categorySlugs": [
      "churches-faith"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Churches in Natchez",
    "ctaHref": "/category/churches-faith",
    "keywords": [
      "churches in Natchez MS",
      "Baptist churches in Natchez MS",
      "Methodist churches in Natchez MS",
      "Catholic church Natchez MS",
      "Presbyterian church Natchez MS",
      "St Mary's Basilica Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://visitnatchez.org/listing/clarmount-baptist-church/",
      "https://visitnatchez.org/listing/first-presbyterian-church/",
      "https://visitnatchez.org/listing/rose-hill-baptist-church/",
      "https://visitnatchez.org/listing/st-mary-basilica/"
    ]
  },
  {
    "slug": "arts-education-natchez-ms",
    "title": "Arts and Education in Natchez, MS",
    "h1": "Arts and Education in Natchez, Mississippi",
    "metaDescription": "Visit ArtsNatchez Gallery at 425 Main Street, learn the story of Natchez College, and plan a stop at the free Delta Music Museum in Ferriday.",
    "intro": "Natchez, Mississippi, gives visitors several ways to explore local creativity and learning. You can talk with a working artist on Main Street, learn about a historically Black college on North Union Street, or cross into Louisiana for a music museum in downtown Ferriday. Hours can change, so please confirm them by phone or on each website before you go.",
    "sections": [
      {
        "heading": "Art Galleries in Natchez",
        "body": "ArtsNatchez Gallery is at 425 Main Street, Natchez, MS 39120. It is a 501(c)3 nonprofit organization that promotes the arts in the greater Natchez area and operates a gallery for local artists. A board of directors manages the organization, while volunteer committees of patron members and participating artists handle everything from community outreach to facilities maintenance. Exhibiting artists work in the gallery one day per month, so you may meet one of them during your visit. The local tourism listing mentions jewelry, paintings, sculptures and pottery. The gallery says it is open seven days a week, including Sundays, and its website has shown hours of 10:00 am to 5:00 pm. Call (601) 442-0043 to confirm.\n\nConde Contemporary is an art gallery at 334 Main Street. It is open Tuesday through Saturday, 11 am to 4 pm, and it is closed on Sunday and Monday. Call (601) 392-2259 to confirm hours before you visit."
      },
      {
        "heading": "Music and Theater in Ferriday, Louisiana",
        "body": "Delta Music Museum is at 218 Louisiana Avenue, Ferriday, Louisiana 71334. This stop is outside Natchez, in downtown Ferriday, and it is free to the public. The museum pays tribute to the Delta's music and artists, and it has exhibits, a hall of fame and a gift shop. Its posted hours are Tuesday through Saturday, 9 am to 4 pm, and it is closed on Sunday and Monday. You can confirm hours on the museum's website.\n\nThe Arcade Theater is part of the museum. This landmark movie theater was converted into a performance space that can be set up to seat 250 people. It has a large stage, along with sound and lighting for live shows. The museum accepts booking requests for performances, lectures and film screenings, and the theater can also be rented for special events. Contact the museum for details and rates."
      },
      {
        "heading": "Natchez College and Local Education History",
        "body": "Natchez College was a historically Black private educational institution at 1010 North Union Street. The site's story began in 1877, when the American Baptist Home Mission Society of New York founded Natchez Seminary there. Its first 20 students had been enslaved and were studying to become ministers and teachers. The seminary moved to Jackson in 1882 and grew to become Jackson State University. Natchez College was formed in 1884 through an effort of the Baptist State Missionary Convention led by George W. Gayles. It became a junior college in the 1960s and closed in 1989.\n\nBrumfield School, built in 1925, is tied to the life of educator Sadie V. Thompson. Born in Ohio, she moved to Natchez in 1899 and taught at Union School. She later served as principal of Brumfield for 26 years, educating Black students while the public school system was racially segregated. A new high school named for her was dedicated in 1954, and she gave an address at the ceremony."
      },
      {
        "heading": "Colleges and Public Schools Today",
        "body": "Alcorn State University has a Natchez campus that is home to its School of Nursing and School of Business. The business school offers a Master of Business Administration degree there, along with other business classes. Contact the university for current program details.\n\nCopiah-Lincoln Community College, often called Co-Lin, also operates a campus in Natchez. Across the college, Career and Technical Education offers 37 programs, and students can also choose online courses or university transfer options. High school students can earn college credit through dual enrollment. Ask the college which programs are available in Natchez.\n\nNatchez-Adams School District is the public school system for the city and Adams County. Its schools include Natchez High School, Natchez Middle School, Natchez Early College@Co-Lin and Fallin Career and Technology Center. Families can call the district at (601) 445-2800 or visit its website for registration and calendar information."
      }
    ],
    "faqs": [
      {
        "q": "Is ArtsNatchez Gallery open on Sundays?",
        "a": "Yes. The gallery says it is open seven days a week, including Sundays. Call (601) 442-0043 to confirm hours before you visit."
      },
      {
        "q": "How much does it cost to visit the Delta Music Museum?",
        "a": "The museum is free to the public. It is at 218 Louisiana Avenue in Ferriday, Louisiana."
      },
      {
        "q": "Can you meet local artists in Natchez?",
        "a": "Yes. Exhibiting artists at ArtsNatchez Gallery each work in the gallery one day per month, so you may find one there when you stop by."
      },
      {
        "q": "Is Natchez College still open?",
        "a": "No. Natchez College closed in 1989. It was located at 1010 North Union Street."
      }
    ],
    "categorySlugs": [
      "arts-education"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse Arts & Education in Natchez",
    "ctaHref": "/category/arts-education",
    "keywords": [
      "arts and education in Natchez MS",
      "art gallery Natchez MS",
      "ArtsNatchez Gallery",
      "Delta Music Museum Ferriday",
      "Natchez College history",
      "colleges in Natchez MS"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "https://visitnatchez.org/listing/natchez-college/",
      "http://gallery.artsnatchez.com/"
    ]
  },
  {
    "slug": "best-vets-pet-services-natchez-ms",
    "title": "Veterinarians and Pet Services in Natchez, MS",
    "h1": "Veterinarians and Pet Services in Natchez, Mississippi",
    "metaDescription": "Find veterinarians, pet groomers and a pet supply store in Natchez, MS, with addresses, phone numbers and listed hours to confirm before you visit.",
    "intro": "Natchez has several veterinary offices, pet groomers and a feed and farm supply store that can help when you are traveling with an animal or settling in nearby. This guide gives the address, phone number and listed hours for each one where they are available. Hours can change, so please call before you load up the car.",
    "sections": [
      {
        "heading": "Animal Hospitals and Weekday Vet Care",
        "body": "Dunkerron Animal Hospital is at 279 Highland Blvd, Natchez, MS 39120. The hospital is listed as open Monday through Wednesday from 8 AM to 5 PM and closed on weekends. Call (601) 442-7002 for Thursday and Friday hours.\n\nBluff City Veterinary Hospital is at 429 US-61 North, Natchez, MS 39120. Listed hours are 8 AM to 5 PM, Monday through Friday, with the office closed on weekends. The phone number is (601) 446-5899.\n\nDiscount Spay & Neuter Clinic is listed at 429 US-61, Natchez, MS 39120, with the same phone number as Bluff City Veterinary Hospital, (601) 446-5899. Its hours are also shown as Monday through Friday from 8 AM to 5 PM. When you call, say which of the two you are trying to reach.\n\nAnimal Medical Center is a veterinary office at 201 John R Junkin Dr, Natchez, MS 39120. Google Maps does not show hours for this one, so call (601) 442-7407 before you go."
      },
      {
        "heading": "Vet Clinics With Early Weekday Hours",
        "body": "Natchez Veterinary Clinic is at 404 Liberty Rd, Natchez, MS 39120. The clinic's website lists hours of 7:30 AM to 5:30 PM Monday through Friday and 8 AM to 12 PM on Saturday. It is closed on Sunday. You can reach the office at (601) 445-5271.\n\nSouthside Veterinary Clinic is at 239 US-61, Natchez, MS 39120. Its listed hours are 7:30 AM to 5:30 PM, Monday through Wednesday, and it is listed as closed on weekends. Call (601) 653-4706 for Thursday and Friday hours."
      },
      {
        "heading": "Pet Grooming in Natchez",
        "body": "Coach's Dog Grooming & Boutique is at 145 E Franklin St, Natchez, MS 39120. The shop is listed as open Monday through Friday from 9 AM to 5 PM and closed on Saturday and Sunday. Call (601) 445-9649 to ask about services and appointments.\n\nBubbles & Bows Pet Salon is at 22c Feltus St, Natchez, MS 39120. Listed hours are 7:30 AM to 5 PM on Tuesday, Wednesday and Thursday, and it is listed as closed Saturday through Monday. Call for Friday hours. The number to call is (601) 442-3103."
      },
      {
        "heading": "Pet Supplies and Prescriptions",
        "body": "Gamberi Feed & Farm Supply is listed as a pet supply store at 2 Morgantown Rd, Natchez, MS 39120. The store is open Monday through Friday from 8 AM to 5 PM and Saturday from 8 AM to 12 PM, according to its listed hours. It is closed on Sunday. If you need a particular item, call (601) 442-7721 before making the trip.\n\nWalmart Pharmacy at the Natchez Supercenter, 314 Sgt Prentiss Dr, Natchez, MS 39120, says it can refill prescriptions for pets as well as people. The pharmacy offers ways to manage medications by phone, online and in person. Call 601-442-7878 to check pharmacy hours and ask about your pet's prescription."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez veterinary office lists Saturday hours?",
        "a": "Natchez Veterinary Clinic at 404 Liberty Rd lists Saturday hours from 8 AM to 12 PM. Call (601) 445-5271 to confirm before you go."
      },
      {
        "q": "Which veterinary offices in Natchez list Friday hours?",
        "a": "Natchez Veterinary Clinic at 404 Liberty Rd lists Friday hours from 7:30 AM to 5:30 PM. Bluff City Veterinary Hospital at 429 US-61 North and Discount Spay & Neuter Clinic at 429 US-61 both list 8 AM to 5 PM and share the phone number (601) 446-5899."
      },
      {
        "q": "Where can I get my dog groomed in Natchez?",
        "a": "Coach's Dog Grooming & Boutique is at 145 E Franklin St, and its phone number is (601) 445-9649. Bubbles & Bows Pet Salon is a pet groomer at 22c Feltus St, and you can call (601) 442-3103 to ask about dog grooming."
      },
      {
        "q": "Can I refill a pet prescription in Natchez?",
        "a": "Walmart Pharmacy at 314 Sgt Prentiss Dr says it refills prescriptions for pets. Call 601-442-7878 to ask about your pet's medication and confirm the hours."
      }
    ],
    "categorySlugs": [
      "pet-services"
    ],
    "maxBusinesses": 20,
    "ctaLabel": "Browse All Pet Services in Natchez",
    "ctaHref": "/category/pet-services",
    "keywords": [
      "veterinarian Natchez MS",
      "animal hospital Natchez MS",
      "pet grooming Natchez MS",
      "dog groomer Natchez Mississippi",
      "vet clinic Natchez MS",
      "pet supply store Natchez MS"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://www.walmart.com/store/874-natchez-ms/?veh=seo_loc"
    ]
  },
  {
    "slug": "funeral-homes-natchez-ms",
    "title": "Funeral Homes in Natchez, MS: Addresses and Phones",
    "h1": "Funeral Homes in Natchez, MS",
    "metaDescription": "Find funeral homes in Natchez, MS, with contact details for Marshall, Laird, West Gate and Mackel, plus Natchez City Cemetery details.",
    "intro": "Natchez, Mississippi has several funeral homes, and this guide gathers the basic contact details for four of them in one place. You will also find information about the Natchez City Cemetery and a starting point for families of veterans. Whether you live nearby or are making arrangements from out of town, please call before you go, because hours can change.",
    "sections": [
      {
        "heading": "Funeral Homes Listed as Open 24 Hours",
        "body": "Marshall Funeral Home is at 225 Pilgrim Blvd, Natchez, MS 39120. Google Maps lists it as open 24 hours, every day of the week. The phone number is (601)442-6300, and the website is marshallfuneralhomems.com. Call to ask about services or confirm when someone can meet with you in person.\n\nWest Gate Funeral Home is at 409 N. Martin Luther King Jr. Street, Natchez, MS 39120. This business is also listed on Google Maps as open 24 hours, seven days a week. You can reach the staff at (601)445-2008. Phone ahead before you visit, especially at night or on a weekend."
      },
      {
        "heading": "Laird Funeral Home on North Union Street",
        "body": "Laird Funeral Home is at 408 N Union St, Natchez, MS 39120. Google Maps shows weekday hours of 8 AM to 5 PM, Monday through Friday, and lists the funeral home as closed on Saturday and Sunday. The number to call is (601)442-3636. If you need help outside those times, call and ask what is possible. Confirm the hours by phone before you visit."
      },
      {
        "heading": "Robert D Mackel & Sons Funeral and Its Local History",
        "body": "Robert D Mackel & Sons Funeral is at 300 N Dr Ml King Jr St, Natchez, MS 39120, and the phone number is (601)445-8264. Google Maps does not show hours for this location, so call before you stop by.\n\nMackel Funeral Home, as the Visit Natchez website calls it, also has a place in the story of the city. The tourism site describes it as the city's oldest funeral business and says it is operated by descendants of Robert Wood. Wood was a Black mayor of Natchez during Reconstruction. According to the same page, he worked as a printer in a local photographic business at the end of the Civil War, and he later served the city and county as both postmaster and sheriff. Visitors interested in that history should remember that Mackel Funeral Home is a working funeral business that serves grieving families."
      },
      {
        "heading": "Natchez City Cemetery",
        "body": "Natchez City Cemetery is at 2 Cemetery Rd., Natchez, MS 39120, and the phone number is (601)445-5051. Its website has pages on available burial spaces, a columbarium, burial procedures and regulations, and memorials and honorariums. Families can use those pages to prepare questions before they call.\n\nThe cemetery also welcomes visitors. Confirm the current hours by phone or on the website. A driving tour of the historic grounds can be bought through the site, which says these acres hold thousands of stories, both well known and untold. The tour is an online streaming tour of about 45 minutes that costs $20 and plays on a phone, tablet or computer. The website has a page on cemetery etiquette too, which is worth reading before you go."
      },
      {
        "heading": "Burial Information for Veterans and Families",
        "body": "Natchez National Cemetery is in Natchez itself, at 41 Cemetery Road, and the phone number is (601) 445-4981. The cemetery says it has space for casketed and cremated remains.\n\nThe National Cemetery Administration website, cem.va.gov, is a useful starting point for families of veterans. The site has sections on burial and memorial benefits, burial allowances, pre-need burial eligibility and military funeral honors. It also offers tools to find a cemetery, locate a grave and look up scheduled burials. Check the site directly for current eligibility rules and instructions."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez funeral homes are listed as open 24 hours?",
        "a": "Google Maps lists Marshall Funeral Home, at 225 Pilgrim Blvd, and West Gate Funeral Home, at 409 N. Martin Luther King Jr. Street, as open 24 hours every day. Call Marshall at (601)442-6300 or West Gate at (601)445-2008 to confirm before visiting."
      },
      {
        "q": "Is Laird Funeral Home open on weekends?",
        "a": "Google Maps lists Laird Funeral Home as closed on Saturday and Sunday, with hours of 8 AM to 5 PM Monday through Friday. Call (601)442-3636 to confirm the hours or ask about help at other times."
      },
      {
        "q": "How do I contact Natchez City Cemetery about a burial space?",
        "a": "You can call the cemetery at (601)445-5051 or visit it at 2 Cemetery Rd. Its website also has pages on available burial spaces and on burial procedures and regulations."
      },
      {
        "q": "Can visitors tour Natchez City Cemetery?",
        "a": "Yes. The cemetery welcomes visitors. A driving tour can also be bought through its website for $20. It is an online streaming tour of about 45 minutes that plays on a phone, tablet or computer. Confirm the cemetery's current hours by phone or online before you go."
      }
    ],
    "categorySlugs": [
      "funeral-services"
    ],
    "maxBusinesses": 12,
    "ctaLabel": "Browse Funeral Services in Natchez",
    "ctaHref": "/category/funeral-services",
    "keywords": [
      "funeral homes in Natchez MS",
      "Natchez funeral home",
      "Natchez City Cemetery",
      "funeral home open 24 hours Natchez",
      "Natchez MS cemetery",
      "Mackel Funeral Home Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://visitnatchez.org/listing/mackel-funeral-home/",
      "https://thenatchezcitycemetery.com/contact",
      "https://www.cem.va.gov/about/advisory_committee.asp"
    ]
  },
  {
    "slug": "best-gyms-fitness-natchez-ms",
    "title": "Gyms and Fitness in Natchez, MS",
    "h1": "Gyms and Fitness Centers in Natchez, Mississippi",
    "metaDescription": "Find gyms in Natchez, MS, with addresses, phones and hours for Natchez Total Fitness, Planet Fitness, MDP Fitness, LLC and Pure Strength Studio.",
    "intro": "Natchez, Mississippi, has several places to keep up a workout routine, from a fitness center listed as open around the clock to a studio with early morning hours. This guide covers four local fitness businesses, along with hotels that list a fitness center among their amenities. The gym hours below come from Google Maps and can change, so please confirm them by phone before you go.",
    "sections": [
      {
        "heading": "Open 24 Hours: Natchez Total Fitness",
        "body": "Natchez Total Fitness is a fitness center at 99 Northgate Rd, Natchez, MS 39120. Google Maps lists it as open 24 hours a day, seven days a week, which may suit travelers who arrive late or like to exercise at unusual times. The phone number shown for this address is (601)897-0243. If you are visiting for a short stay, call first to ask how access works for people who are not members."
      },
      {
        "heading": "Open Daily: Planet Fitness",
        "body": "Planet Fitness is a gym at 350 John R Junkin Dr Ste 18, Natchez, MS 39120. Check weekday opening and closing times with the gym. On Saturday and Sunday, the gym is listed as open from 7 AM to 7 PM. You can call (601)897-8720 to confirm the schedule and ask about visitor options."
      },
      {
        "heading": "Weekday Sessions: MDP Fitness, LLC and Pure Strength Studio",
        "body": "MDP Fitness, LLC is a gym at 204 Devereux Dr, Natchez, MS 39120. On Monday, Wednesday and Thursday, it is listed as open from 5 to 7 AM and again from 4:30 to 6:30 PM. Tuesday and Friday have a single morning window, from 6 to 7 AM. The business is listed as closed on Saturday and Sunday. Because the opening windows are short, it makes sense to call (601)807-5712 before heading over.\n\nPure Strength Studio-The Miss Lou Amazing 12 is listed as a physical fitness program at 108 N Union St, Natchez, MS 39120. The studio's listed morning hours are 5 to 10 AM, Monday through Friday. It also shows afternoon hours from 3:30 to 4:30 PM on Tuesday, Wednesday and Thursday. Saturday and Sunday are listed as closed. Call (601)870-2451 to confirm times and ask how the program works."
      },
      {
        "heading": "Natchez Hotels With Fitness Centers",
        "body": "Magnolia Bluffs Casino Hotel, a BW Signature Collection property at 645 S Canal Street, lists a 24-hour fitness center on its website. The hotel also mentions complimentary Wi-Fi, a free hot breakfast and a short, free shuttle ride to the casino.\n\nThe Natchez Grand Hotel and Suites, at 111 N Broadway Street, includes a fitness center and an outdoor swimming pool among its amenities. The property has 119 guestrooms, including 19 suites, and is adjacent to the Natchez Convention Center.\n\nHoliday Inn Express & Suites, at 639 South Canal Street, also has a fitness center according to its Visit Natchez listing. As with any of these hotels, check directly with the property for current details, including fitness center hours and who may use the space."
      }
    ],
    "faqs": [
      {
        "q": "Is there a 24-hour gym in Natchez, MS?",
        "a": "Natchez Total Fitness at 99 Northgate Rd is listed on Google Maps as open 24 hours every day. Call (601)897-0243 to confirm hours and access before you visit."
      },
      {
        "q": "Which Natchez gyms are open on weekends?",
        "a": "Planet Fitness is listed as open from 7 AM to 7 PM on Saturday and Sunday, and Natchez Total Fitness is listed as open 24 hours on both days. MDP Fitness, LLC and Pure Strength Studio-The Miss Lou Amazing 12 are listed as closed on weekends."
      },
      {
        "q": "Where can I work out early in the morning in Natchez?",
        "a": "Pure Strength Studio is listed as opening at 5 AM Monday through Friday. MDP Fitness, LLC is listed as opening at 5 AM on Monday, Wednesday and Thursday and at 6 AM on Tuesday and Friday. Natchez Total Fitness is listed as open 24 hours."
      },
      {
        "q": "Do any Natchez hotels have a fitness center?",
        "a": "Yes. Magnolia Bluffs Casino Hotel and The Natchez Grand Hotel and Suites both mention a fitness center on their websites. Holiday Inn Express & Suites also has a fitness center according to its Visit Natchez listing. Contact the hotel to confirm current hours before you book."
      }
    ],
    "categorySlugs": [
      "fitness-wellness"
    ],
    "maxBusinesses": 16,
    "ctaLabel": "Browse All Fitness & Wellness in Natchez",
    "ctaHref": "/category/fitness-wellness",
    "keywords": [
      "gyms in Natchez MS",
      "fitness center Natchez MS",
      "24 hour gym Natchez MS",
      "Planet Fitness Natchez MS",
      "Natchez Total Fitness",
      "Natchez hotels with fitness center"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "http://www.magnoliabluffscasino.com/",
      "http://www.natchezconventioncenter.org/explore/virtual-tour",
      "http://www.natchezgrandhotel.com/meeting-and-events"
    ]
  },
  {
    "slug": "pharmacies-natchez-ms",
    "title": "Pharmacies in Natchez, MS: Addresses, Phones and Hours",
    "h1": "Pharmacies in Natchez, MS",
    "metaDescription": "Find pharmacies in Natchez, MS: addresses, phone numbers and hours for Ernst Pharmacy, Walgreens, CVS and Walmart Pharmacy, plus a Vidalia drug store.",
    "intro": "Natchez, Mississippi has several places to fill a prescription, including Ernst Pharmacy, two Walgreens locations, a CVS and the pharmacy inside the Walmart Supercenter. This guide gives the address and phone number for each one, along with one drug store in Vidalia, Louisiana. At Walgreens, CVS and Walmart, the pharmacy counter keeps different hours from the rest of the store, so an open front door does not always mean the pharmacy is open. Hours can change, so please confirm them by phone or on the pharmacy's website before you go.",
    "sections": [
      {
        "heading": "Ernst Pharmacy on Highland Boulevard",
        "body": "Ernst Pharmacy is at 300 Highland Blvd E, Natchez, MS 39120. Google Maps lists it as open Monday through Friday from 8 AM to 5:30 PM and closed on Saturday and Sunday. If you need a refill before the weekend, plan around that weekday schedule. The phone number is (601) 442-9853, and a quick call will confirm the day's hours."
      },
      {
        "heading": "Walgreens and CVS in Natchez",
        "body": "Walgreens at 303 D'Evereux Dr, Natchez, MS 39120 is listed as open daily from 8 AM to 10 PM, but its pharmacy counter runs on a shorter schedule. From Monday through Wednesday, the counter is listed as open from 8 AM to 1:30 PM and again from 2 to 8 PM. Saturday pharmacy hours are 9 AM to 1:30 PM and 2 to 6 PM, and Sunday hours are 10 AM to 6 PM. Call (601) 446-5810 to check Thursday and Friday pharmacy hours.\n\nWalgreens also has a location at 49 Sgt Prentiss Dr, Natchez, MS 39120, where the store is listed as open daily from 7 AM to 10 PM. The pharmacy there is listed from 9 AM to 1:30 PM and 2 to 8 PM, Monday through Wednesday. On Saturday the counter is open from 9 AM to 1:30 PM and 2 to 6 PM, and on Sunday from 10 AM to 1:30 PM and 2 to 6 PM. The number is (601) 446-8275, and it is wise to call about Thursday and Friday.\n\nCVS is at 505 US-61, Natchez, MS 39120. The store is listed as open from 8 AM to 8 PM Monday through Friday, 9 AM to 8 PM on Saturday and 10 AM to 7 PM on Sunday. Its pharmacy is listed from 9 AM to 1:30 PM and 2 to 8 PM, Monday through Wednesday. Weekend pharmacy hours are 10 AM to 1:30 PM and 2 to 6 PM on both days. For Thursday and Friday hours, or any other question, call (601) 446-7167."
      },
      {
        "heading": "Walmart Pharmacy on Sgt Prentiss Drive",
        "body": "Walmart Pharmacy is inside the Walmart Supercenter at 314 Sgt Prentiss Dr, Natchez, MS 39120. The store opens daily at 6 AM, but the pharmacy keeps shorter hours. Its counter is listed from 9 AM to 7 PM on Monday, Tuesday, Wednesday and Saturday. Call the pharmacy directly at (601) 442-7878 to confirm hours for the other days.\n\nWalmart Pharmacy lets customers refill prescriptions, transfer them from another pharmacy and schedule vaccines, including those for flu and COVID-19. Its website advertises a 30-day supply of generic prescriptions starting at $4, so ask whether your medication is included. The pharmacy also handles prescriptions for pets, and Walmart offers pharmacy delivery along with groceries and essentials."
      },
      {
        "heading": "Reeves Drug Store in Vidalia, Louisiana",
        "body": "Reeves Drug Store is at 307 Carter St, Vidalia, LA 71373, so it is a Louisiana option rather than a Natchez address. Google Maps lists it as open Monday through Friday from 9 AM to 5:30 PM and closed on Saturday and Sunday. Call (318) 336-5112 before you go to confirm that it is open."
      },
      {
        "heading": "A Piece of Natchez Pharmacy History",
        "body": "Dumas Pharmacy once operated at 707-709 Franklin Street in Natchez, according to Visit Natchez. The same building housed the medical practice and sanitarium of Dr. Albert W. Dumas, Sr. In 1940, Dr. Dumas served as president of the National Medical Association, the national organization of African American doctors."
      }
    ],
    "faqs": [
      {
        "q": "Which Natchez pharmacies are listed as open on Sunday?",
        "a": "Both Walgreens pharmacies, the CVS Pharmacy and Walmart Pharmacy all list Sunday hours. Ernst Pharmacy is listed as closed on Saturday and Sunday. Call ahead, because the pharmacy counter can close before the store does."
      },
      {
        "q": "Do Natchez pharmacy counters close during the day?",
        "a": "Some do. The Walgreens and CVS pharmacies in Natchez list a break from 1:30 to 2 PM on several days of the week. If you plan to stop by in the early afternoon, call first."
      },
      {
        "q": "Where can I schedule a flu or COVID-19 vaccine in Natchez?",
        "a": "Walmart Pharmacy at 314 Sgt Prentiss Dr offers vaccine scheduling, including flu and COVID-19. You can schedule through its website or call (601) 442-7878. For other pharmacies, call and ask which vaccines they offer."
      },
      {
        "q": "Can I transfer a prescription to a pharmacy in Natchez?",
        "a": "Walmart Pharmacy says prescriptions can be transferred to any Walmart Pharmacy, and that includes the one at 314 Sgt Prentiss Dr. If you would rather use a different pharmacy, call it directly to ask about transfers."
      }
    ],
    "categorySlugs": [
      "pharmacy"
    ],
    "maxBusinesses": 12,
    "ctaLabel": "Browse All Pharmacies in Natchez",
    "ctaHref": "/category/pharmacy",
    "keywords": [
      "pharmacies in Natchez MS",
      "Natchez drug store",
      "Walgreens Natchez MS",
      "CVS Pharmacy Natchez MS",
      "Walmart Pharmacy Natchez MS",
      "Ernst Pharmacy Natchez"
    ],
    "publishedDate": "2026-05-22",
    "verifiedAt": "2026-12-28",
    "sources": [
      "Google Maps",
      "https://www.walmart.com/omniservicesplatform?intent=acc&amp;povid=StorePages_ACC_ScheduleService"
    ]
  }
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find(g => g.slug === slug)
}
