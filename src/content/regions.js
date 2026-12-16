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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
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
    ]
  }
]

export const areaDirectory = regions.flatMap(region=>region.areas.map(name=>{
  const hub=publishedCities.find(c=>c.name===name || (name==='IMT Manesar' && c.slug==='manesar'))
  return {name,state:region.slug,slug:hub?.slug??name.toLowerCase().replaceAll(' ','-'),draft:!hub}
}))
