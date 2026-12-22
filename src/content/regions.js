import {publishedCities} from "./cities"

export const regions = [
  {
    "slug": "rajasthan",
    "name": "Rajasthan",
    "areas": [
      "Bhiwadi",
      "Chopanki",
      "Khushkhera",
      "Tapukara",
      "Neemrana",
      "Behror",
      "Alwar",
      "Jaipur",
      "Kota",
      "Jodhpur"
    ],
    "intro": "For a Bhiwadi or Neemrana factory extension, split the purchase schedule into foundations, the floor pour and work after handover. Mark the RIICO plot and the correct gate on the enquiry.",
    "choices": [
      [
        "shuttering-plywood",
        "Compare shutter dimensions against beam and column drawings before ordering sheets."
      ],
      [
        "industrial-flooring",
        "Give the concrete pour area and traffic conditions so the team can check the hardener."
      ]
    ],
    "industry": "Bhiwadi, Neemrana and Tapukara have automotive manufacturing clusters. For a component plant, separate hardener quantities for forklift aisles from the general floor area.",
    "source": "https://rising.rajasthan.gov.in/auto-and-auto-components"
  },
  {
    "slug": "haryana",
    "name": "Haryana",
    "areas": [
      "IMT Manesar",
      "Gurugram",
      "Bawal",
      "Dharuhera",
      "Rewari",
      "Faridabad",
      "Bahadurgarh",
      "Kundli",
      "Sonipat",
      "Panipat"
    ],
    "intro": "When ordering for a site near the Haryana–Rajasthan border, the billing city can be different from the receiving site. Distinguish IMT Manesar from Gurugram and give the unloading pin for each shed.",
    "choices": [
      [
        "tmt-steel",
        "Split the steel schedule by diameter and delivery lot for each structure."
      ],
      [
        "grouts-repair",
        "Include machine foundation drawings so the team can review the baseplate gap."
      ]
    ],
    "industry": "Gurugram has a long-established automobile industry. Include machinery pad dimensions separately from general slab quantities.",
    "source": "https://gurugram.gov.in/about-district/"
  },
  {
    "slug": "delhi-uttar-pradesh",
    "name": "Delhi and Uttar Pradesh",
    "areas": [
      "Delhi",
      "Noida",
      "Greater Noida",
      "Ghaziabad",
      "Kanpur",
      "Lucknow"
    ],
    "intro": "For a multi-tower job in Noida or a Delhi refurbishment, list each receiving entrance. Tell us about entry permits, vehicle restrictions and any material that needs to be taken up by lift.",
    "choices": [
      [
        "pipes-plumbing",
        "Separate risers and drainage by tower, size and joint type."
      ],
      [
        "waterproofing",
        "List wet areas and exposed terraces separately to distinguish the different substrates."
      ]
    ],
    "industry": "Noida and Greater Noida have electronics clusters. Share any specified antistatic floor system and its acceptance criteria before requesting alternatives.",
    "source": "https://invest.up.gov.in/wp-content/uploads/2026/05/up-electronuc-componentpolicy_200526.pdf#page=1"
  },
  {
    "slug": "punjab-himachal-uttarakhand",
    "name": "Punjab, Himachal and Uttarakhand",
    "areas": [
      "Ludhiana",
      "Baddi",
      "Haridwar",
      "Rudrapur"
    ],
    "intro": "Separate a Ludhiana workshop order from hill-route deliveries to Baddi. For a restricted approach, send the turning space, vehicle limit and whether a smaller last-mile load is needed.",
    "choices": [
      [
        "cement",
        "Specify grade and bag count for each drop so storage capacity can be checked."
      ],
      [
        "pinewood",
        "Match the required runner lengths to the access and unloading space at site."
      ]
    ],
    "industry": "Ludhiana has hosiery manufacturing units. For a production hall, distinguish machine foundations from pedestrian and trolley routes.",
    "source": "https://mospi.gov.in/sites/default/files/economic-census/Directories_of_Establishment/punjab_u.pdf#page=446"
  },
  {
    "slug": "gujarat",
    "name": "Gujarat",
    "areas": [
      "Ahmedabad",
      "Sanand",
      "Vadodara",
      "Halol",
      "Bharuch",
      "Dahej",
      "Ankleshwar",
      "Surat",
      "Vapi",
      "Rajkot",
      "Mundra"
    ],
    "intro": "For a coastal site at Mundra or Dahej, give the exposure conditions specified by the consultant. Include any product approval list and the inspection documents the gate team expects.",
    "choices": [
      [
        "sealants-joints",
        "Joint width, movement and exposure help identify a suitable sealant."
      ],
      [
        "grouts-repair",
        "Separate machine installations from damaged concrete so repairs and bedding are quoted independently."
      ]
    ],
    "industry": "Surat is a synthetic textile centre. Separate wet process areas from dry storage and identify the chemicals used during cleaning.",
    "source": "https://www.texmin.gov.in/static/uploads/2026/10/66d92760d370869bba1e4f392cecba2c.pdf#page=19"
  },
  {
    "slug": "maharashtra-goa",
    "name": "Maharashtra and Goa",
    "areas": [
      "Pune",
      "Chakan",
      "Talegaon",
      "Ranjangaon",
      "Pimpri-Chinchwad",
      "Mumbai",
      "Navi Mumbai",
      "Bhiwandi",
      "Nashik",
      "Waluj",
      "Nagpur",
      "Goa"
    ],
    "intro": "For a shutdown near Pune or Chakan, identify the bay being handed over and when it can accept materials. Split any Mumbai or Goa deliveries into separate lines with their own vehicle access notes.",
    "choices": [
      [
        "industrial-flooring",
        "Describe wheel traffic, washdown and the floor condition before comparing systems."
      ],
      [
        "admixtures-curing",
        "Send the mix reference and pour sequence so curing and mix requirements stay separate."
      ]
    ],
    "industry": "Chakan has an automotive cluster. For a line extension, identify anchor positions and grout depths on the equipment drawings.",
    "source": "https://www.hcinicosia.gov.in/page/maharashtra-travel-guide/"
  },
  {
    "slug": "madhya-pradesh-chhattisgarh",
    "name": "Madhya Pradesh and Chhattisgarh",
    "areas": [
      "Indore",
      "Pithampur",
      "Bhopal",
      "Mandideep",
      "Raipur"
    ],
    "intro": "For orders split between Pithampur and Raipur, reference the individual work packages on your BOQ. Identify which materials are needed for civil work before equipment arrives.",
    "choices": [
      [
        "steel-fibre",
        "Include the approved reinforcement design and slab volume for each bay."
      ],
      [
        "grouts-repair",
        "Give the number of equipment bases and the void dimensions for a comparable grout quote."
      ]
    ],
    "industry": "Pithampur has an automotive cluster. For plant work, send the loading schedule for vehicle bays along with the finish specification.",
    "source": "https://invest.mp.gov.in/automobile-auto-components/"
  },
  {
    "slug": "tamil-nadu-kerala",
    "name": "Tamil Nadu and Kerala",
    "areas": [
      "Chennai",
      "Sriperumbudur",
      "Oragadam",
      "Hosur",
      "Coimbatore",
      "Kochi"
    ],
    "intro": "For a shed roof near Chennai or a service building in Kochi, share the drainage layout and areas exposed to rain. Note whether the delivery point has dry storage for bagged materials.",
    "choices": [
      [
        "waterproofing",
        "Describe the roof substrate, upstands and penetrations to allow for detailing."
      ],
      [
        "pipes-plumbing",
        "Send outlet sizes and fitting counts alongside the drain lengths."
      ]
    ],
    "industry": "Sriperumbudur hosts electronics and hardware activity. For assembly rooms, include substrate and cleanliness requirements for the floor finish.",
    "source": "https://www.sezindia.gov.in/notifications-for-establishments/64"
  },
  {
    "slug": "karnataka",
    "name": "Karnataka",
    "areas": [
      "Bengaluru",
      "Peenya",
      "Bidadi",
      "Narasapura"
    ],
    "intro": "A factory fit-out in Peenya may need separate deliveries for occupied and unfinished bays. Give a site contact for each gate and flag restrictions on material handling during production.",
    "choices": [
      [
        "industrial-flooring",
        "Identify existing coatings and surface defects before choosing a treatment."
      ],
      [
        "wall-finishes",
        "Separate wall preparation from top coats and state the area of each substrate."
      ]
    ],
    "industry": "Bengaluru has aerospace manufacturing facilities. For specialist workshops, attach the approved material schedule and testing requirements.",
    "source": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2270899&lang=2&reg=48"
  },
  {
    "slug": "telangana-andhra-pradesh",
    "name": "Telangana and Andhra Pradesh",
    "areas": [
      "Hyderabad",
      "Patancheru",
      "Sri City",
      "Visakhapatnam"
    ],
    "intro": "If one procurement team is buying for Hyderabad and Sri City, mark the receiving state against every line. Include the approved make and any inspection hold point before dispatch.",
    "choices": [
      [
        "ready-mix-concrete",
        "The exact pour location is needed to check plant coverage."
      ],
      [
        "tile-adhesives",
        "Tile dimensions, backing and cleaning conditions affect the adhesive and grout selection."
      ]
    ],
    "industry": "Hyderabad has pharmaceutical manufacturing sites. Specify washdown conditions and cleaning agents for each room before selecting a floor finish.",
    "source": "https://invest.telangana.gov.in/ciro-pharma-opens-integrated-oncology-manufacturing-facility-in-hyderabad/"
  },
  {
    "slug": "east-northeast-india",
    "name": "East and Northeast India",
    "areas": [
      "Kolkata",
      "Haldia",
      "Jamshedpur",
      "Bhubaneswar",
      "Guwahati"
    ],
    "intro": "For a consolidated enquiry covering Haldia and Guwahati, identify any onward transfer point. Record who receives the goods there and whether the final leg needs a separate freight estimate.",
    "choices": [
      [
        "shuttering-plywood",
        "Use the shutter layout to separate different sheet thicknesses."
      ],
      [
        "sealants-joints",
        "List joint lengths and sections so pack requirements can be checked before consolidation."
      ]
    ],
    "industry": "Jamshedpur has steel and tinplate manufacturing. For a mill repair, include vibration, temperature and shutdown constraints in the enquiry.",
    "source": "https://cm.jharkhand.gov.in/sites/default/files/press-release/2026-02/Press_Release-3-03-02-2026%28English%29.pdf#page=3"
  }
]

export const areaDirectory = regions.flatMap(region=>region.areas.map(name=>{
  const hub=publishedCities.find(c=>c.name===name || (name==='IMT Manesar' && c.slug==='manesar'))
  return {name,state:region.slug,slug:hub?.slug??name.toLowerCase().replaceAll(' ','-'),draft:!hub}
}))
