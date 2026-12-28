export const projects=[
  {
    slug:'rewind',group:'software',title:'Rewind · A memory aid in a pair of glasses', category:'LA Hacks 2026',
    award:{track:'Best Team Empowerment',sponsor:'CREAO AI'},
    interview:{
      outlet:'CREAO',author:'Jen Watters',
      title:'A Thoughtful Approach to Building AI for Caregiving: An LA Hacks Story',
      url:'https://creao.ai/blog/building-ai-for-caregiving-la-hacks-story'
    },
    facts:[['4 agents','for care teams']],
    tags:['Claude','CREAO','ElevenLabs'], name:'Rewind',mark:'la.png',topic:'Memory Care',cover:'rewind.webp',
    subtitle:'When a person with early dementia repeats a question, the glasses display the answer a family member gave them earlier.',
    tech:'Even Realities G2 · Claude · CREAO · ElevenLabs',
    story:['I worked on speech-to-text for Rewind. We use the transcript to check whether a family member has already answered the wearer’s question. If we find a confident match, the glasses show the family member’s own words and who said them. Otherwise, the display stays blank.',
      'We kept the live answers separate from the AI agents that prepare summaries for caregivers. That way, the wearer only sees words someone actually said. We won CREAO AI’s Best Team Empowerment prize at LA Hacks in 2026.'],
    media:[['rewind.webp','Award presentation at LA Hacks'],['sensors.webp','The Rewind glasses viewed from the sensor side'],['glasses.webp','Smart glasses prototype at LA Hacks'],['demo.webp','Our demo setup with the team'],['ucla.webp','Our team with the Canadian flag at UCLA']],
    links:[['Devpost','https://devpost.com/software/rewind-aqgw32'],['GitHub','https://github.com/nam-m/la-ai-hackathon-2026']]
  },{
    slug:'vision-os',group:'software',title:'Vision OS · Finding objects by touch',category:'Cal Hacks 13.0',
    youtubeId:'mNStIDeKZyg',
    award:{track:'Trust the Process',sponsor:'Notability'},
    facts:[['5–9 sec','to locate an object in tests']],
    tags:['SwiftUI','Core ML','Arduino'],name:'Vision OS',mark:'cal.png',topic:'Assistive Tech',cover:'hardware-1728-1280.webp',
    subtitle:'An iPhone tracks an object while spoken directions and a wearable guide a blind user’s hand toward it.',
    tech:'SwiftUI · Core ML · Gemini · Arduino',
    story:['A blind or low-vision user asks for an object by name. Our iPhone prototype tracks the object and uses speech and a small servo to guide the user’s hand toward it.',
      'After listening to blind creators describe the limits of audio directions, we added physical cues. Running detection locally brought the time to find an object down to about five to nine seconds in our tests. We won the “Trust the Process” track sponsored by Notability at Cal Hacks 13.0.'],
    media:[['hardware-1728-1280.webp','Vision OS prototype and wearable actuator'],['hardware-1730-1280.webp','Servos and actuators on the wearable band'],['vision.webp','Vision OS team at Cal Hacks'],['calhacks.webp','The team on stage at Cal Hacks 13.0'],['palace.webp','Our team at the Palace of Fine Arts']],
    links:[['Devpost','https://devpost.com/software/vision-os-4ckmq3'],['GitHub','https://github.com/yukevindai/VisionOS']]
  },{
    slug:'expecta',group:'software',title:'Expecta · Reading labels during pregnancy',category:'Cursor Toronto',
    name:'Expecta',mark:'cursor.svg',topic:'Ingredient Scanning',cover:'expecta-team.jpg',
    award:{placement:'2nd place',event:'Cursor Hackathon'},
    facts:[['2 ways to search','barcode or typed ingredients']],
    tags:['Next.js','TypeScript','ZXing'],tech:'Next.js · TypeScript · ZXing · Open Food Facts',
    subtitle:'Scan a barcode or type in a label to see what’s known about each ingredient during pregnancy or breastfeeding.',
    story:['We built Expecta for the moment you’re standing in a store, trying to make sense of a long ingredient list. Our team took 2nd place at the Cursor Hackathon in Toronto in July 2026.',
      'The camera reads the barcode. Expecta checks a local catalog first, then searches Open Food Facts. If neither has the product, you can type in the ingredients yourself.',
      'We wanted people to see where the data stops. The app compares each ingredient with a set of rules for the selected stage, explains the matches, and lists anything it couldn’t identify. It’s an informational prototype without clinical validation.'],
    media:[
      ['expecta-team.jpg','Our Expecta team at the Cursor Hackathon in Toronto'],
      ['expecta-demo.jpg','Demonstrating the barcode scanner with a product box'],
      ['expecta-build.jpg','Working on the prototype with the team'],
      ['expecta-prototype.jpg','Showing Expecta on the hackathon floor']
    ],
    links:[['GitHub','https://github.com/yukevindai/Cursor-Hackathon-July-2026']]
  },{
    slug:'colattice',group:'agents',title:'Colattice · An AI workspace for researchers',category:'Colattice / Open source',
    facts:[['Dataset audits','before model training'],['Source links','for checking results']],
    tags:['FastAPI','Next.js','LangGraph'],name:'Colattice',mark:'colattice.webp',topic:'Scientific AI',cover:'workflows.jpg',
    subtitle:'I built an open-source workspace where researchers can inspect a dataset, evaluate a model, and trace results back to evidence.',
    tech:'FastAPI · Next.js · LangGraph · PostgreSQL',
    story:['I built Colattice to help researchers see where an analysis went wrong. It brings dataset checks, model evaluation, source review, and a record of failed experiments into one workspace.',
      'A coordinator delegates tasks to specialist agents. Researchers can inspect the steps, pause a run, or ask a separate group of agents to challenge the conclusion before exporting a report.'],
    media:[['workflows.jpg','Designing a research workflow in Colattice'],['colattice.jpg','Choosing an agent and asking a research question'],['review.jpg','Setting up independent review of a research result']],
    links:[['Try the demo','https://www.colattice.ca/demo'],['GitHub','https://github.com/yukevindai/colattice']]
  },{
    slug:'coflow',group:'agents',title:'CoFlow · Multiplayer AI for teams',category:'HackRice 16 / Houston',
    name:'CoFlow',mark:'coflow.svg',topic:'Multiplayer AI',cover:'hackrice-team.jpg',youtubeId:'kfppvnwa91I',
    subtitle:'Teammates edit a document together, give AI agents a task, and review each proposed change before it goes into the shared file.',
    facts:[['Live editing','with shared cursors'],['Git diffs','for reviewing agent changes']],
    tags:['Gemini','Yjs','TypeScript','Git'],
    tech:'React · Fastify · Supabase · Monaco Editor',
    story:['At HackRice 16 in Houston, we kept running into the problem we’d come to solve. Each of us was working with AI in a separate conversation, so it was easy to lose track of what someone else had already changed.',
      'We built CoFlow around a shared task. Everyone can discuss the goal, edit the draft, and see what the agents are working on. A Gemini coordinator splits the task into assignments that can run in parallel.',
      'We kept the agents’ changes on separate Git branches. That lets the team compare a proposed edit with the current draft, resolve conflicts, and decide what to merge.'],
    media:[
      ['coflow-live.png','The live CoFlow homepage and sample workspace'],
      ['hackrice-team.jpg','Our CoFlow team at HackRice 16 in Houston'],
      ['hackrice-terminal.jpg','A look at the terminal during HackRice'],
      ['coflow.jpg','Reviewing a proposed edit in the HackRice demo']
    ],
    links:[['Try CoFlow','https://try-coflow.us/'],['Devpost','https://devpost.com/software/coflow-ckxe2h'],['GitHub','https://github.com/WoodyPython/hackrice-multiplayer-agents']]
  },{
    slug:'swarm',group:'agents',title:'Swarm · Rerouting waste collection in Toronto',category:'NVIDIA Spark Hacks / Toronto',
    name:'Swarm',mark:'nvidia.svg',topic:'Urban Operations',cover:'spark-team.jpg',
    subtitle:'We deployed a multi-agent system locally to help dispatchers reroute garbage trucks when roads close, pickups fall behind, or 311 reports spike.',
    facts:[['Local inference','with NVIDIA NIM'],['OR-Tools','for vehicle routing']],
    tags:['Python','NVIDIA NIM','OR-Tools'],tech:'Team RouteWise · Toronto open data',
    story:['A holiday delays collection by a day. Then a street closes and missed pickup reports start coming in. Which stops should move to another truck, and what should the driver do next?',
      'For the Urban Operations track at NVIDIA Spark Hacks Toronto, our team, RouteWise, built Swarm to test those decisions with City of Toronto open data and simulated disruptions.',
      'A locally deployed AI coordinator interprets each event and calls tools that turn it into routing constraints. OR-Tools calculates the routes. The system then explains the changes to dispatchers and prepares updated instructions for drivers.'],
    media:[
      ['spark-team.jpg','Team RouteWise at NVIDIA Spark Hacks Toronto'],
      ['toronto-block.svg','Pickup demand around the John Street depot in our Toronto simulation'],
      ['spark-build.jpg','Building Swarm at NVIDIA Spark Hacks'],
      ['spark-table.jpg','Our workspace, complete with snacks'],
      ['spark-break.jpg','A quick break on the hackathon couch'],
      ['marks/swarm.png','Our bee logo for Swarm']
    ],
    links:[['GitHub','https://github.com/zhechengyin/Nvidia_Spark_Hack'],['Toronto open data','https://open.toronto.ca/']]
  },{
    slug:'socialeyes',group:'hardware',title:'SocialEYES · Meeting people through smart glasses',category:'Immerse the Bay 2026',
    name:'SocialEYES',mark:'socialeyes.png',topic:'Social Wearables',cover:'socialeyes.svg',youtubeId:'iWN_FGatQrU',
    subtitle:'A swipe on your glasses signals interest in someone nearby. You only see each other’s profiles if you both opt in within 15 seconds.',
    facts:[['15 seconds','before an unmatched swipe expires'],['Two signals','to open a conversation']],
    tags:['MentraOS','TypeScript','Supabase','Claude'],tech:'Mentra Live · Next.js · PostgreSQL',
    story:['We built SocialEYES at Immerse the Bay to make it a little easier to say hello to someone in the same room. You choose which parts of your profile to share and turn on Encounter mode.',
      'A backward swipe on the arm of the glasses sends a private signal. Mentra Live has no display, so we used sound to confirm a swipe and let you know when you have a match.',
      'The prototype pairs the closest two people who signal in time. In a crowd that can be the wrong person, so either person can end the match. If you do want to chat, Claude can suggest an opening question based on interests you’ve both agreed to share.'],
    media:[],
    links:[['Devpost','https://devpost.com/software/socialeyes-lkw3nq'],['GitHub','https://github.com/yukevindai/SocialEyes']]
  },{
    slug:'chem-e-car',group:'hardware',title:'Chem-E-Car · A 19.54 m target',category:'AIChE 2025 World Finals · Boston',
    standings:true,facts:[['2nd worldwide','Poster pitch'],['6th worldwide','Car performance']],
    tags:['Zinc–air batteries','Electrode fabrication','Cell testing'],name:'Chem-E-Car',mark:'aiche.png',topic:'Battery Design',cover:'vehicle.webp',
    subtitle:'As Power Division Lead, I was responsible for the 12 V zinc–air battery that powered U of T’s car. A separate colour-changing reaction signalled when to stop.',
    tech:'University of Toronto Chemical Vehicles · Power Division Lead',
    story:[
      {heading:'How the competition works',text:'In Boston, 53 teams competed in the AIChE Chem-E-Car finals. Before we could take the track, we had to pass a safety inspection and pitch our design to judges. We explained the chemistry behind the motor, how we calibrated the stopping reaction and how we tested the car. Our poster pitch placed second worldwide.'},
      'We knew the target would be between 15 and 30 metres. One hour before the first run, we learned the exact distance was 19.54 metres. We had two attempts and two minutes per run. Judges measured the gap between the front of the car and the line, whether we stopped short or overshot. Our closest stop earned sixth place worldwide.',
      {heading:'Building the zinc–air battery',text:'I led electrode fabrication and cell testing, and trained teammates to build and test cells. We compared zinc–manganese dioxide, aluminum–silver oxide and zinc–air. I was responsible for the zinc–air pack we used in Boston.'},
      'In each cell, zinc at the anode releases electrons. They flow through the motor to a carbon-coated mesh cathode, where oxygen from the air takes them up. A porous separator holds the potassium hydroxide electrolyte and keeps the electrodes apart.',
      'We connected cells in series to reach 12 V, then wired two strings in parallel to supply the motor with 0.3 A.',
      {heading:'How the car knew when to stop',text:'The rules require chemistry to control both propulsion and stopping. We couldn’t use a timer, remote control or mechanical brakes. We used the chemical chameleon reaction, which changes colour as dextrose reacts with permanganate. A sensor tracked the colour, and an Arduino cut power to the motor when the reaction reached its endpoint.'},
      'That made consistent battery output important. Even if the reaction finished at exactly the right time, a change in motor speed would move our stopping point.'
    ],
    media:[['run.mp4','Our finals run in Boston · 19.54 m target (silent)'],['vehicle.webp','Our car and second-place poster at the AIChE finals'],['cells.webp','Stack of test cells'],['bench.webp','Electrode sheets and testing setup'],['lab.webp','In the lab wearing protective equipment'],['aiche.webp','At the AIChE conference'],['team.webp','The University of Toronto team on competition day']],
    links:[['Team results','https://www.engineering.utoronto.ca/student-group/university-of-toronto-chemical-vehicles/'],['AIChE finals','https://chenected.aiche.org/2025/11/national-technical-university-athens-wins-h-scott-fogler-1st-place-award-2025']]
  },{
    slug:'battery-aging',group:'energy',lab:true,title:'Predicting how lithium-ion batteries age',category:'ATOMS Lab / Summer 2025',
    name:'Battery aging',topic:'Battery Modeling',mark:'atoms.png',cover:'atoms-poster.jpg',
    poster:{file:'atoms-poster.pdf',caption:'ATOMS Lab poster on electrolyte composition and lithium-ion battery aging'},
    subtitle:'I compared models that predict how changes in the electrolyte affect capacity loss and resistance.',
    tech:'ATOMS Laboratory · University of Toronto',
    facts:[['3 model families','compared on held-out data'],['SHAP','for interpreting predictions']],
    tags:['Python','XGBoost','scikit-learn'],
    story:['I wanted to understand how solvents, salts, and additives influence battery aging. I compared random forests, XGBoost, and neural networks, then used SHAP to see which ingredients influenced their predictions.',
      'Some formulations appeared more than once in data extracted from the literature. I rebuilt the train and test sets to keep repeated formulations together. That gave us a clearer picture of how the models performed on unfamiliar mixtures.'],
    media:[['cell.svg','Conceptual diagram of ion transport inside a battery']],
    links:[['Research notes','https://www.linkedin.com/posts/kevin-dai-b72952281_machinelearning-batteryresearch-energystorage-activity-7372746689595518976-4kDF'],['ATOMS Lab','https://atoms.mie.utoronto.ca/']]
  },{
    slug:'biochar',group:'energy',lab:true,title:'Making electrodes from birch wood',category:'Green Technology Lab / NSERC USRA 2025',
    name:'Biochar electrodes',topic:'Carbon Materials',mark:'uoft.png',cover:'biochar-poster.jpg',
    poster:{file:'biochar-poster.jpg',caption:'Green Technology Lab poster on birch biochar electrodes for supercapacitors'},
    subtitle:'I tested how treating wood with garlic peels and urea changes the performance of carbon electrodes in a supercapacitor.',
    tech:'Green Technology Laboratory · University of Toronto',
    facts:[['2 treatments','compared with untreated wood'],['SEM/EDS','to study the electrode surface']],
    tags:['Biochar','Supercapacitors','CV / GCD'],
    story:['Birch wood has a network of channels that remains after the wood is converted to carbon. I explored whether adding nitrogen and sulfur could improve how that carbon stores charge.',
      'I treated the wood with garlic peels and urea or sodium bisulfite and urea. After heating it in an inert atmosphere, I compared the electrodes with untreated controls. I measured capacitance, resistance, and cycling stability and examined the material with electron microscopy.'],
    media:[
      ['biochar-bench.jpg','Preparing materials at the Green Technology Lab'],
      ['biochar-sample.jpg','A birch wood sample after carbonization'],
      ['biochar-cell-side.jpg','Side view of the electrode assembly'],
      ['biochar-cell-front.jpg','A closer look at the mesh and electrical contacts'],
      ['biochar-testing.jpg','Our electrochemical testing setup'],
      ['biochar-sem-sample.jpg','Samples mounted for scanning electron microscopy'],
      ['biochar-sem.jpg','Inspecting the carbon surface under the electron microscope'],
      ['biochar-team.jpg','At the lab bench with a teammate'],
      ['biochar.svg','Illustration of channels in a wood-derived carbon electrode']
    ],
    links:[]
  }
]
