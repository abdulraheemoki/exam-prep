function C(row) {
  return {
    code: row[0],
    name: row[1],
    region: row[2],
    also: row[3],
    side: row[4],
    unit: row[5],
    emergency: row[6],
    capital: row[7],
    currency: row[8],
    language: row[9],
    system: row[10],
    headState: row[11],
    headGov: row[12],
    legislature: row[13],
    org: row[14],
    since: row[15],
    extra: row[16] || [],
  };
}

const E = (q, correct, wrongs, why) => ({ q, choices: [correct, ...wrongs], answer: 0, why, topic: "Institutions" });

export const COUNTRIES = [
  C(["GB","United Kingdom","Europe",["UK","Britain","England","Scotland","Wales"],"left","mph","999 or 112","London","the pound sterling","English","a parliamentary democracy and a constitutional monarchy","the monarch","the Prime Minister","the UK Parliament at Westminster","the Commonwealth","Parliament can sit for up to five years, and the monarch is head of state.",[]]),
  C(["NG","Nigeria","West Africa",["NG"],"right","km/h","112","Abuja","the naira","English","a federal presidential republic","the President","the President","the National Assembly","the African Union and ECOWAS","Nigeria became independent in 1960. The current constitution is the 1999 Constitution.",[
    E("Which city is the commercial centre most people mean when they say the old capital?","Lagos",["Abuja","Kano","Enugu"],"Lagos was the capital until 1991. Abuja is now the capital. Lagos remains the largest city."),
    E("What kind of legislature does Nigeria have?","A bicameral National Assembly: a Senate and a House of Representatives",["A single hereditary house","A parliament of chiefs only","No legislature"],"The National Assembly has two elected houses. The President is both head of state and head of government."),
  ]]),
  C(["GH","Ghana","West Africa",["GH"],"right","km/h","112","Accra","the cedi","English","a unitary presidential republic","the President","the President","Parliament","the African Union and ECOWAS","Ghana became independent in 1957.",[]]),
  C(["KE","Kenya","East Africa",["KE"],"left","km/h","999 or 112","Nairobi","the Kenyan shilling","English and Kiswahili","a presidential republic","the President","the President","Parliament","the African Union and the East African Community","Kenya became independent in 1963. The current constitution was adopted in 2010.",[]]),
  C(["ZA","South Africa","Southern Africa",["ZA"],"left","km/h","10111 for the police","Pretoria is the administrative capital","the rand","The country has 11 official languages, including Zulu, Xhosa, Afrikaans and English","a constitutional democracy","the President","the President","Parliament","the African Union and SADC","The first democratic election was in 1994, and the current constitution dates from 1996.",[
    E("Which statement about South Africa's capitals is correct?","Pretoria is the administrative capital, Cape Town the legislative capital, and Bloemfontein the judicial capital",["Johannesburg is the only capital","Cape Town is the administrative capital and Pretoria has no official role","The country has no capital"],"South Africa divides the capital functions among three cities. Johannesburg is the largest city, not a capital."),
  ]]),
  C(["US","United States","North America",["USA","US","America"],"right","mph","911","Washington, D.C.","the US dollar","English, with no single official language at federal level","a federal republic","the President","the President","Congress","the United Nations, as a founding member","The Declaration of Independence was in 1776 and the Constitution was drafted in 1787.",[
    E("What are the two houses of Congress?","The Senate and the House of Representatives",["The Lords and the Commons","The Bundesrat and the Bundestag","The Senate only"],"Congress is bicameral. The President is both head of state and head of government."),
  ]]),
  C(["CA","Canada","North America",["CA"],"right","km/h","911","Ottawa","the Canadian dollar","English and French","a federal parliamentary democracy and a constitutional monarchy","the monarch, represented by a Governor General","the Prime Minister","Parliament","the Commonwealth","Confederation dates from 1867.",[
    E("Which city is the capital of Canada?","Ottawa",["Toronto","Montreal","Vancouver"],"Ottawa is the capital. Toronto and Montreal are larger."),
  ]]),
  C(["IE","Ireland","Europe",["Eire","Republic of Ireland"],"left","km/h","112 or 999","Dublin","the euro","Irish and English","a parliamentary republic","the President","the Taoiseach","the Oireachtas","the European Union","The state is a republic. The Oireachtas is made up of the Dáil and the Seanad.",[]]),
  C(["IN","India","South Asia",["IN"],"left","km/h","112","New Delhi","the Indian rupee","Hindi and English are used for Union purposes, alongside the state languages","a federal parliamentary republic","the President","the Prime Minister","Parliament","the Commonwealth","India became independent in 1947. The Constitution took effect in 1950.",[
    E("What are the two houses of the Indian Parliament?","The Lok Sabha and the Rajya Sabha",["The Senate and the House only, under those names","A single appointed house","The Dáil and the Seanad"],"The Lok Sabha is the directly elected house. The President is head of state and the Prime Minister is head of government."),
  ]]),
  C(["AU","Australia","Oceania",["AU"],"left","km/h","000","Canberra","the Australian dollar","English","a federal parliamentary democracy and a constitutional monarchy","the monarch, represented by a Governor-General","the Prime Minister","Parliament","the Commonwealth","The Commonwealth of Australia was federated in 1901.",[
    E("Is voting compulsory in Australian federal elections?","Yes, for enrolled citizens",["No. It is optional, as in the UK","Only in Tasmania","Only for the Senate"],"Australia requires enrolled citizens to vote in federal elections. Canberra, not Sydney, is the capital."),
  ]]),
  C(["AE","United Arab Emirates","Middle East",["UAE","Emirates"],"right","km/h","999","Abu Dhabi","the UAE dirham","Arabic","a federation of seven emirates","the President","the Prime Minister","the Federal National Council","the Arab League and the Gulf Cooperation Council","Abu Dhabi is the capital of the federation. Dubai is the largest city by many measures.",[]]),
  C(["SA","Saudi Arabia","Middle East",["KSA","Saudi"],"right","km/h",null,"Riyadh","the Saudi riyal","Arabic","a monarchy","the King","the King","the Shura Council advises; there is no elected lower house on the British model","the Arab League and the Gulf Cooperation Council","Riyadh is the capital.",[]]),
  C(["KW","Kuwait","Middle East",["KW"],"right","km/h","112","Kuwait City","the Kuwaiti dinar","Arabic","a constitutional emirate with an elected National Assembly","the Emir","the Prime Minister","the National Assembly","the Arab League and the Gulf Cooperation Council","Kuwait City is the capital.",[]]),
  C(["QA","Qatar","Middle East",["QA"],"right","km/h","999","Doha","the Qatari riyal","Arabic","an emirate","the Emir","the Prime Minister","the Shura Council","the Arab League and the Gulf Cooperation Council","Doha is the capital.",[]]),
  C(["NZ","New Zealand","Oceania",["NZ"],"left","km/h","111","Wellington","the New Zealand dollar","English and te reo Māori","a parliamentary democracy and a constitutional monarchy","the monarch, represented by a Governor-General","the Prime Minister","Parliament","the Commonwealth","Wellington is the capital. Auckland is larger.",[]]),
  C(["PK","Pakistan","South Asia",["PK"],"left","km/h",null,"Islamabad","the Pakistani rupee","Urdu and English","an Islamic federal republic","the President","the Prime Minister","Parliament","the South Asian Association for Regional Cooperation","Islamabad is the capital. Karachi is the largest city.",[]]),
  C(["BD","Bangladesh","South Asia",["BD"],"left","km/h","999","Dhaka","the taka","Bangla","a parliamentary republic","the President","the Prime Minister","the Jatiya Sangsad","the South Asian Association for Regional Cooperation","Dhaka is the capital.",[]]),
  C(["MY","Malaysia","Southeast Asia",["MY"],"left","km/h","999","Kuala Lumpur","the ringgit","Malay","a federal constitutional monarchy","the Yang di-Pertuan Agong","the Prime Minister","Parliament","ASEAN","Kuala Lumpur is the capital. Putrajaya is the administrative centre.",[]]),
  C(["SG","Singapore","Southeast Asia",["SG"],"left","km/h","999","Singapore","the Singapore dollar","English, Malay, Mandarin and Tamil","a parliamentary republic and a city-state","the President","the Prime Minister","Parliament","ASEAN","Singapore is both a city and a state. Malay is the national language, and English is the main language of government and education.",[]]),
  C(["JM","Jamaica","Caribbean",["JM"],"left","km/h","119","Kingston","the Jamaican dollar","English","a parliamentary democracy and a constitutional monarchy","the monarch, represented by a Governor-General","the Prime Minister","Parliament","the Commonwealth and CARICOM","Kingston is the capital.",[]]),
  C(["TT","Trinidad and Tobago","Caribbean",["Trinidad"],"left","km/h","999","Port of Spain","the Trinidad and Tobago dollar","English","a parliamentary republic","the President","the Prime Minister","Parliament","the Commonwealth and CARICOM","Port of Spain is the capital.",[]]),
  C(["SL","Sierra Leone","West Africa",["SL"],"right","km/h",null,"Freetown","the leone","English","a presidential republic","the President","the President","Parliament","the African Union and ECOWAS","Sierra Leone became independent in 1961. Freetown is the capital.",[]]),
  C(["UG","Uganda","East Africa",["UG"],"left","km/h","999","Kampala","the Ugandan shilling","English and Swahili","a presidential republic","the President","the President","Parliament","the African Union and the East African Community","Uganda became independent in 1962. Kampala is the capital.",[]]),
  C(["TZ","Tanzania","East Africa",["TZ"],"left","km/h","112","Dodoma","the Tanzanian shilling","Swahili and English","a presidential republic","the President","the President","the National Assembly","the African Union and the East African Community","Dodoma is the official capital. Dar es Salaam is the largest city.",[]]),
  C(["EG","Egypt","North Africa",["EG"],"right","km/h",null,"Cairo","the Egyptian pound","Arabic","a presidential republic","the President","the Prime Minister","the House of Representatives","the African Union and the Arab League","Cairo is the capital.",[]]),
  C(["DE","Germany","Europe",["DE"],"right","km/h","112","Berlin","the euro","German","a federal parliamentary republic","the Federal President","the Federal Chancellor","the Bundestag","the European Union","The Basic Law dates from 1949. Germany was reunified in 1990, and Berlin is the capital.",[]]),
  C(["FR","France","Europe",["FR"],"right","km/h","112","Paris","the euro","French","a semi-presidential republic","the President","the Prime Minister","Parliament","the European Union","The current republic, the Fifth Republic, dates from 1958. Paris is the capital.",[]]),
  C(["NL","Netherlands","Europe",["Holland","NL"],"right","km/h","112","Amsterdam","the euro","Dutch","a parliamentary constitutional monarchy","the monarch","the Prime Minister","the States General","the European Union","Amsterdam is the constitutional capital. The Hague is the seat of government.",[]]),
  C(["ES","Spain","Europe",["ES"],"right","km/h","112","Madrid","the euro","Spanish","a parliamentary constitutional monarchy","the monarch","the Prime Minister","the Cortes Generales","the European Union","Madrid is the capital.",[]]),
  C(["PH","Philippines","Southeast Asia",["PH"],"right","km/h","911","Manila","the Philippine peso","Filipino and English","a presidential republic","the President","the President","Congress","ASEAN","Manila is the capital.",[]]),
  C(["LK","Sri Lanka","South Asia",["LK"],"left","km/h",null,"Sri Jayawardenepura Kotte","the Sri Lankan rupee","Sinhala and Tamil","a presidential republic","the President","the Prime Minister","Parliament","the South Asian Association for Regional Cooperation","Sri Jayawardenepura Kotte is the official capital. Colombo is the commercial capital.",[]]),
  C(["NP","Nepal","South Asia",["NP"],"left","km/h",null,"Kathmandu","the Nepalese rupee","Nepali","a federal republic","the President","the Prime Minister","the Federal Parliament","the South Asian Association for Regional Cooperation","Nepal abolished the monarchy and became a federal republic. Kathmandu is the capital.",[]]),
  C(["OM","Oman","Middle East",["OM"],"right","km/h","9999","Muscat","the Omani rial","Arabic","a sultanate","the Sultan","the Sultan","the Council of Oman","the Arab League and the Gulf Cooperation Council","Muscat is the capital.",[]]),
  C(["BH","Bahrain","Middle East",["BH"],"right","km/h","999","Manama","the Bahraini dinar","Arabic","a kingdom","the King","the Prime Minister","the National Assembly","the Arab League and the Gulf Cooperation Council","Manama is the capital.",[]]),
  C(["JO","Jordan","Middle East",["JO"],"right","km/h","911","Amman","the Jordanian dinar","Arabic","a constitutional monarchy","the King","the Prime Minister","the National Assembly","the Arab League","Amman is the capital.",[]]),
  C(["ZW","Zimbabwe","Southern Africa",["ZW"],"left","km/h","999","Harare","the Zimbabwe Gold (ZiG)","English, Shona and Ndebele","a presidential republic","the President","the President","Parliament","the African Union and SADC","Zimbabwe became independent in 1980. Harare is the capital.",[
    E("What was the colonial name of Harare?","Salisbury",["Lagos","Pretoria","Lusaka"],"Harare was called Salisbury before independence in 1980. Use the current name unless a history question says otherwise."),
  ]]),
  C(["BW","Botswana","Southern Africa",["BW"],"left","km/h","999","Gaborone","the pula","English and Setswana","a parliamentary republic","the President","the President","Parliament","the African Union and SADC","Botswana became independent in 1966. Gaborone is the capital.",[]]),
  C(["RW","Rwanda","East Africa",["RW"],"right","km/h","112","Kigali","the Rwandan franc","Kinyarwanda, French, English and Swahili","a presidential republic","the President","the Prime Minister","Parliament","the African Union and the East African Community","Kigali is the capital. Traffic keeps to the right.",[]]),
  C(["CM","Cameroon","Central Africa",["CM"],"right","km/h",null,"Yaoundé","the Central African CFA franc","French and English","a presidential republic","the President","the Prime Minister","Parliament","the African Union","Yaoundé is the capital. Douala is the largest city. Both French and English are official.",[]]),
  C(["ET","Ethiopia","East Africa",["ET"],"right","km/h","911","Addis Ababa","the birr","Amharic","a federal parliamentary republic","the President","the Prime Minister","the House of Peoples' Representatives","the African Union, whose headquarters are in Addis Ababa","Addis Ababa is the capital and the seat of the African Union.",[]]),
  C(["ZM","Zambia","Southern Africa",["ZM"],"left","km/h","999","Lusaka","the Zambian kwacha","English","a presidential republic","the President","the President","the National Assembly","the African Union and SADC","Zambia became independent in 1964. Lusaka is the capital.",[]]),
  C(["MW","Malawi","Southern Africa",["MW"],"left","km/h",null,"Lilongwe","the Malawian kwacha","English and Chichewa","a presidential republic","the President","the President","the National Assembly","the African Union and SADC","Malawi became independent in 1964. Lilongwe is the capital.",[]]),
];

const SYSTEM_WRONG = [
  "an absolute monarchy with no constitution",
  "a military junta",
  "a one-party state that bans elections",
  "a federation of emirates",
  "a semi-presidential republic on the French model",
  "a constitutional monarchy with no elected parliament",
];

function pickWrong(correct, pool, n) {
  const out = [];
  for (const item of pool) {
    if (!item || item === correct) continue;
    if (out.includes(item)) continue;
    out.push(item);
    if (out.length === n) break;
  }
  while (out.length < n) out.push(`None of the public facts used here (${out.length + 1})`);
  return out;
}

function q(topic, stem, correct, wrongs, why) {
  const choices = [correct, ...pickWrong(correct, wrongs, 3)];
  return { topic, q: stem, choices, answer: 0, why };
}

export function civicsQuestions(country) {
  const others = COUNTRIES.filter((item) => item.code !== country.code);
  const made = [];
  made.push(q("State", `What is the capital of ${country.name}?`, country.capital, others.map((item) => item.capital), `${country.capital} is the capital of ${country.name}.`));
  made.push(q("State", `What is the currency of ${country.name}?`, country.currency, others.map((item) => item.currency), `${country.name} uses ${country.currency}.`));
  made.push(q("State", `Which description best fits ${country.name}?`, country.system, SYSTEM_WRONG, country.system.charAt(0).toUpperCase() + country.system.slice(1) + "."));
  made.push(q("State", `Which language is an official or main national language of ${country.name}?`, country.language, others.map((item) => item.language), country.language + "."));
  made.push(q("World", `Which of these is ${country.name} a member of, or closely part of?`, country.org, others.map((item) => item.org), `${country.name} is linked with ${country.org}.`));
  made.push(q("State", `Who is the head of state of ${country.name}?`, country.headState, ["a rotating council of mayors", "the Speaker of a foreign parliament", "a governor appointed by the United Nations"], `${country.name}: the head of state is ${country.headState}.`));
  made.push(q("State", `Who is the head of government of ${country.name}?`, country.headGov, ["a hereditary council that also tries criminal cases", "the central bank governor", "the chief of the capital's police"], `The head of government is ${country.headGov}.`));
  made.push(q("State", `What is the national legislature of ${country.name} called?`, country.legislature, others.map((item) => item.legislature), `The legislature is ${country.legislature}.`));
  made.push(q("State", `Where is ${country.name}?`, country.region, ["Antarctica", "Central America only, with no other description", "Oceania, if it is in Europe"], `${country.name} is in ${country.region}.`));
  made.push(q("History", `Which statement about ${country.name} is accurate?`, country.since, ["It has never had a capital", "It uses no official or widely spoken language", "It has no government"], country.since));
  made.push(q("State", `On a form, which currency do you name for ${country.name}?`, country.currency, others.map((item) => item.currency), `${country.name} uses ${country.currency}.`));
  made.push(q("State", `Which institution passes national laws in ${country.name}?`, country.legislature, others.map((item) => item.legislature), `National laws are passed by ${country.legislature}.`));
  made.push(q("State", `A report names the head of government of ${country.name}. Which office is that?`, country.headGov, ["the governor of the central bank", "the chief justice, sitting as a minister", "a mayor chosen by the United Nations"], `The head of government is ${country.headGov}.`));
  made.push(q("State", `Which one-line description of government in ${country.name} is fair?`, country.system, SYSTEM_WRONG, country.system.charAt(0).toUpperCase() + country.system.slice(1) + "."));
  made.push(q("State", `Which language belongs in a short description of ${country.name}?`, country.language, others.map((item) => item.language), country.language + "."));
  made.push(q("World", `Which regional or international link is right for ${country.name}?`, country.org, others.map((item) => item.org), `${country.name} is linked with ${country.org}.`));
  for (const extra of country.extra) {
    made.push({ topic: extra.topic || "Institutions", q: extra.q, choices: extra.choices, answer: extra.answer, why: extra.why });
  }
  const unique = [];
  const seen = new Set();
  for (const item of made) {
    if (seen.has(item.q)) continue;
    seen.add(item.q);
    unique.push(item);
  }
  return unique;
}

const UNIVERSAL = [
  ["Safety","What does a red traffic light mean?","Stop","Speed up if the junction looks empty","Sound the horn and go","It applies only to lorries",0,"A red light means stop and wait. Going through it is a serious offence in every country that uses this signal."],
  ["Safety","Why wear a seat belt?","It is the most effective way to stay in your seat in a crash, and the law requires it where a belt is fitted","It is optional at any speed under 30","It replaces the need to watch the road","Rear passengers are never required to wear one",0,"A belt holds you in the vehicle. Unbelted passengers are also a danger to everyone else in the car."],
  ["Safety","What is the safe rule about alcohol and driving?","Do not drive if you have been drinking. Limits differ by country, and the only certain way to be under every limit is not to drink","Two drinks are legal everywhere","Coffee cancels alcohol","The limit applies only at night",0,"Alcohol slows reactions. National limits are not identical, so this practice item does not invent a figure. If you have drunk, do not drive."],
  ["Safety","May you hold a phone to your ear while you are moving in traffic?","No. Use of a hand-held phone while driving is banned or heavily restricted in the countries this site covers","Yes, if you drive slowly","Yes, at red lights, in every country","Only texting is banned",0,"A hand-held phone takes a hand and your eyes off the road. Even where a hands-free set is allowed, you must stay in control."],
  ["Safety","What is a speed limit?","The maximum, not a target. You go slower when the road, the weather or the traffic requires it","A minimum you must reach","A suggestion that applies only to visitors","A limit that disappears at night",0,"Conditions can make the posted limit unsafe. You are responsible for the speed you choose."],
  ["Safety","What should you do before you move off from the kerb?","Check the mirrors and the blind spot, signal if it will help, and move when it is safe","Sound the horn and pull out","Rely on the driver behind to stop","Open the door and then accelerate",0,"Mirrors, a shoulder check and a signal are the basic routine. Do not assume the road is empty."],
  ["Safety","How should you treat pedestrians?","As vulnerable road users. Give them time and space, especially children and older people","As obstacles that must hurry","They must always give way to cars, even on a crossing","Sound the horn if they are on a crossing",0,"People walking have no shell around them. Slow down where they are likely to step out."],
  ["Safety","What is true of tyres?","They need a legal tread depth and the pressure the manufacturer specifies","Bald tyres grip better in the rain","Pressure should be checked only when the tyre is very hot","A spare is a legal substitute for three bald tyres",0,"Low tread and wrong pressure lengthen stopping distances and can cause a blow-out. Check them before a long trip."],
  ["Safety","You are involved in a collision. What should you do?","Stop, help anyone who is hurt, and exchange details","Drive on if the damage looks small","Leave the car in a live lane and walk away","Argue about blame before anyone is helped",0,"Leaving the scene when someone is hurt or when details should be exchanged is an offence in the systems this site describes."],
  ["Safety","You are too tired to concentrate. What should you do?","Stop in a safe place and rest","Open the window and carry on","Drive faster to arrive sooner","Follow the car in front more closely",0,"Tiredness kills. A break is the remedy. Caffeine is only a short help, and only if you then rest."],
  ["Safety","How should children travel in a car?","In a restraint that fits their size, properly fitted","On an adult's lap in the front","Standing between the front seats","In the boot, if the seats are full",0,"A restraint that matches the child protects them. An adult belt is the wrong shape for a small child."],
  ["Safety","At a roundabout, unless the signs say something else, who should you give way to?","Traffic already on the roundabout","Nobody, if you arrived first at the line","Only pedestrians on the pavement twenty metres away","The vehicle leaving at the next exit, wherever it is",0,"Priority is given to vehicles already circulating. The side they approach from depends on whether traffic keeps left or right. Watch the signs and the road arrows."],
  ["Safety","An emergency vehicle is behind you with its lights and siren on. What should you do?","Pull over when you can do so safely, without mounting a pavement into pedestrians","Brake hard in the live lane","Accelerate so you are not in the way","Follow it through a red light",0,"Make a gap without creating a new crash. Do not follow an emergency vehicle through a red signal."],
  ["Safety","What are hazard warning lights for?","To warn others that your vehicle is a temporary obstruction","To thank another driver","To park on a crossing","To claim priority at a junction",0,"Use them for a breakdown or the tail of a sudden queue, not as a courtesy signal or an excuse to stop where stopping is forbidden."],
];

export function drivingQuestions(country) {
  const made = UNIVERSAL.map((row) => ({
    topic: row[0],
    q: row[1],
    choices: [row[2], row[3], row[4], row[5]],
    answer: row[6],
    why: row[7],
  }));
  const side = country.side === "left" ? "the left" : "the right";
  const other = country.side === "left" ? "the right" : "the left";
  made.unshift({
    topic: "Rules of the road",
    q: `Which side of the road do drivers keep to in ${country.name}?`,
    choices: [side, other, "either side in towns", "the left in the day and the right at night"],
    answer: 0,
    why: `In ${country.name}, traffic keeps to ${side}.`,
  });
  made.splice(1, 0, {
    topic: "Rules of the road",
    q: `Speed limits in ${country.name} are usually shown in which unit?`,
    choices: [country.unit, country.unit === "mph" ? "km/h" : "mph", "metres per second on every sign", "knots"],
    answer: 0,
    why: `Signs in ${country.name} use ${country.unit}. Do not assume a figure from another country.`,
  });
  if (country.emergency) {
    made.splice(2, 0, {
      topic: "Incidents",
      q: `Which emergency number should you use in ${country.name}?`,
      choices: [country.emergency, "The number used only by a different region, printed here as a distractor", "Directory enquiries", "There is no emergency number"],
      answer: 0,
      why: `For the emergency services in ${country.name}, use ${country.emergency}.`,
    });
  }
  return made.slice(0, 18);
}

export const CATEGORIES = [
  { id: "education", name: "Education", blurb: "School, college and university exams." },
  { id: "driving", name: "Driving licence theory", blurb: "Multiple-choice theory. No hazard-perception clips." },
  { id: "citizenship", name: "Citizenship or residency", blurb: "Tests such as Life in the UK, and the public facts of other countries." },
  { id: "professional", name: "Professional and certification", blurb: "Accountancy, projects, IT, law, health and other licences." },
  { id: "admissions", name: "Admissions and language", blurb: "SAT, IELTS, UCAT and the other tests people sit to get in." },
  { id: "other", name: "Something else", blurb: "A paper that is not in the list. Bring your own notes." },
];
