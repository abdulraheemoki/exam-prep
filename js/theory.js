const NAMES = ["Ada", "Ben", "Chioma", "David", "Ella", "Farid", "Grace", "Hassan", "Ife", "Jonah"];

function paper(topic, stem, parts) {
  return { type: "written", topic, q: stem, parts, scored: true };
}

function part(label, prompt, marks, model, points) {
  return { label, prompt, marks, model, points };
}

const BANK = {
  biology: [
    paper("Photosynthesis", "{name} grows tomatoes in a glasshouse.", [
      part("(a)", "Name the process by which the plants make glucose, and state the gas taken in from the air.", 2, "The process is photosynthesis. The gas taken in is carbon dioxide.", [
        { text: "Photosynthesis", marks: 1, keys: ["photosynthesis"] },
        { text: "Carbon dioxide", marks: 1, keys: ["carbon dioxide", "co2"] },
      ]),
      part("(b)", "State two conditions, other than water, that could limit how fast the plants make glucose.", 2, "Light intensity and carbon dioxide concentration, or temperature.", [
        { text: "Light", marks: 1, keys: ["light"] },
        { text: "Carbon dioxide or temperature", marks: 1, keys: ["carbon dioxide", "co2", "temperature"] },
      ]),
      part("(c)", "Explain why raising the light all the way to a very high level may stop increasing the yield.", 3, "Another factor becomes limiting. The enzymes or the carbon dioxide supply cannot go any faster, so extra light is unused.", [
        { text: "Another factor becomes limiting", marks: 2, keys: ["limiting", "another factor"] },
        { text: "Extra light is then unused", marks: 1, keys: ["unused", "no further", "no more", "levels off"] },
      ]),
    ]),
    paper("Transport", "{name} compares a plant stem with a human blood vessel.", [
      part("(a)", "Name the tissue that carries water up a plant, and the tissue that carries sugars.", 2, "Xylem carries water. Phloem carries sugars.", [
        { text: "Xylem for water", marks: 1, keys: ["xylem"] },
        { text: "Phloem for sugars", marks: 1, keys: ["phloem"] },
      ]),
      part("(b)", "State one way the structure of an artery suits a high-pressure flow.", 2, "It has a thick muscular and elastic wall, so it can stretch and recoil.", [
        { text: "Thick or muscular or elastic wall", marks: 2, keys: ["thick", "muscular", "elastic"] },
      ]),
    ]),
    paper("Disease", "A village well is contaminated after flooding.", [
      part("(a)", "Name one water-borne disease and the type of pathogen that causes it.", 2, "Cholera is caused by a bacterium. Other acceptable pairs include typhoid and a bacterium.", [
        { text: "A named disease such as cholera", marks: 1, keys: ["cholera", "typhoid", "dysentery"] },
        { text: "Bacterium, or the matching pathogen", marks: 1, keys: ["bacter", "vibrio"] },
      ]),
      part("(b)", "Describe two practical steps that reduce the spread.", 4, "Boil or treat the water, and stop sewage entering the well. Washing hands also helps.", [
        { text: "Make the water safe", marks: 2, keys: ["boil", "chlorine", "treat", "filter"] },
        { text: "Separate sewage from drinking water, or wash hands", marks: 2, keys: ["sewage", "sanitation", "hand", "latrine"] },
      ]),
    ]),
    paper("Inheritance", "{name} crosses two plants that are both heterozygous for a dominant tall allele, T.", [
      part("(a)", "State the expected phenotypic ratio in the offspring.", 2, "About 3 tall : 1 short.", [
        { text: "3 tall to 1 short", marks: 2, keys: ["3:1", "3 to 1", "three", "3 tall"] },
      ]),
      part("(b)", "Explain why an individual plant from this cross can be tall and still carry the short allele.", 3, "Tall is dominant, so genotype Tt is tall and still carries t.", [
        { text: "Dominance", marks: 1, keys: ["dominant"] },
        { text: "Heterozygous genotype", marks: 2, keys: ["heterozyg", "tt", "carrier"] },
      ]),
    ]),
  ],
  chemistry: [
    paper("Quantitative", "{name} has 4.8 g of carbon. Relative atomic mass of carbon = 12.", [
      part("(a)", "Calculate the amount of carbon in moles.", 2, "Moles = 4.8 / 12 = 0.4 mol.", [
        { text: "0.4 mol", marks: 2, keys: ["0.4"] },
      ]),
      part("(b)", "State what the relative atomic mass of an element compares.", 2, "It compares the average mass of an atom with one twelfth of a carbon-12 atom.", [
        { text: "Comparison with carbon-12", marks: 2, keys: ["carbon-12", "carbon 12", "1/12"] },
      ]),
    ]),
    paper("Rates", "Marble chips react with dilute hydrochloric acid.", [
      part("(a)", "State two ways to increase the rate without changing the acid.", 2, "Use smaller chips, or warm the mixture.", [
        { text: "Increase surface area", marks: 1, keys: ["surface", "powder", "smaller", "crush"] },
        { text: "Increase temperature", marks: 1, keys: ["heat", "temperature", "warm"] },
      ]),
      part("(b)", "Explain, in terms of particles, why a higher temperature increases the rate.", 3, "Particles move faster and collide more often, and more collisions have enough energy.", [
        { text: "More frequent collisions or faster particles", marks: 2, keys: ["collid", "faster", "kinetic"] },
        { text: "More collisions reach the activation energy", marks: 1, keys: ["activation", "energy"] },
      ]),
    ]),
    paper("Bonding", "{name} is asked why sodium chloride has a high melting point.", [
      part("(a)", "Name the type of bonding.", 1, "Ionic bonding.", [{ text: "Ionic", marks: 1, keys: ["ionic"] }]),
      part("(b)", "Explain the high melting point.", 3, "Strong electrostatic attraction between oppositely charged ions takes a lot of energy to overcome.", [
        { text: "Strong attraction between ions", marks: 2, keys: ["electrostatic", "ions", "attraction"] },
        { text: "A lot of energy is needed", marks: 1, keys: ["energy", "heat"] },
      ]),
    ]),
  ],
  physics: [
    paper("Electricity", "A lamp carries 0.5 A when the potential difference is 6 V.", [
      part("(a)", "Calculate the resistance of the lamp.", 2, "R = V/I = 6 / 0.5 = 12 Ω.", [{ text: "12 ohms", marks: 2, keys: ["12"] }]),
      part("(b)", "State what happens to the current if a second identical lamp is added in series with the same battery.", 2, "The current falls, because the total resistance rises.", [
        { text: "Current decreases", marks: 1, keys: ["decrease", "falls", "less", "lower", "reduc"] },
        { text: "Resistance increases", marks: 1, keys: ["resistance"] },
      ]),
    ]),
    paper("Forces", "{name} drops a ball from rest.", [
      part("(a)", "Name the two forces on the ball after it has started to fall through air.", 2, "Weight downward and air resistance upward.", [
        { text: "Weight or gravity", marks: 1, keys: ["weight", "gravity"] },
        { text: "Air resistance or drag", marks: 1, keys: ["air resistance", "drag"] },
      ]),
      part("(b)", "Explain what is meant by terminal velocity.", 3, "The speed at which the upward drag equals the weight, so the resultant force is zero and the speed stops rising.", [
        { text: "Forces balance", marks: 2, keys: ["equal", "balance", "resultant"] },
        { text: "Speed becomes constant", marks: 1, keys: ["constant", "steady", "stops increasing"] },
      ]),
    ]),
    paper("Energy", "A kettle is rated 2000 W and runs for 2 minutes.", [
      part("(a)", "Calculate the energy transferred.", 3, "Time is 120 s. Energy = 2000 × 120 = 240000 J.", [
        { text: "240000 J or 240 kJ", marks: 3, keys: ["240000", "240 000", "240 kj", "2.4"] },
      ]),
      part("(b)", "State one reason the water gains less thermal energy than this.", 2, "Some energy heats the kettle itself or escapes to the air.", [
        { text: "Energy is wasted heating the surroundings or the kettle", marks: 2, keys: ["waste", "surround", "lost", "air", "kettle"] },
      ]),
    ]),
  ],
  maths: [
    paper("Algebra", "A rectangle has length (x + 4) cm and width x cm. The area is 45 cm².", [
      part("(a)", "Show that x² + 4x − 45 = 0.", 2, "Area is x(x + 4) = 45, so x² + 4x − 45 = 0.", [
        { text: "Expands x(x + 4) and sets it equal to 45", marks: 2, keys: ["x(x + 4)", "x^2", "45"] },
      ]),
      part("(b)", "Solve the equation and state the length.", 3, "Factors as (x + 9)(x − 5) = 0, so x = 5. Length is 9 cm. Reject the negative root.", [
        { text: "x = 5", marks: 2, keys: ["x = 5", "x=5"] },
        { text: "Length 9 cm", marks: 1, keys: ["9"] },
      ]),
    ]),
    paper("Number", "{name} invests 800 at 5% simple interest per year.", [
      part("(a)", "Calculate the interest after 3 years.", 2, "800 × 5 × 3 / 100 = 120.", [{ text: "120", marks: 2, keys: ["120"] }]),
      part("(b)", "State one way compound interest differs from this calculation.", 2, "Each year's interest is added to the principal, so later interest is paid on interest.", [
        { text: "Interest is added to the principal", marks: 2, keys: ["compound", "added", "interest on interest"] },
      ]),
    ]),
  ],
  english: [
    paper("Reading", "Read this sentence: 'The market did not sleep; it muttered, bargained and flared under a thin rain.'", [
      part("(a)", "What impression of the market does the sentence give?", 2, "It is busy, restless and alive, even in the rain.", [
        { text: "Busy or alive or restless", marks: 2, keys: ["busy", "alive", "restless", "noisy", "active"] },
      ]),
      part("(b)", "Comment on one language choice that creates that impression.", 3, "'Did not sleep' personifies the market. The list 'muttered, bargained and flared' piles up activity.", [
        { text: "Names a device or a quoted word", marks: 2, keys: ["personif", "sleep", "list", "muttered", "flared"] },
        { text: "Links it to the effect", marks: 1, keys: ["because", "so", "makes", "suggests", "shows"] },
      ]),
    ]),
    paper("Writing", "{name} has one hour to argue whether school uniforms should be compulsory.", [
      part("(a)", "Write a short plan of four points, two on each side.", 4, "For: equality, safety. Against: cost, comfort. Any balanced four points.", [
        { text: "At least one point in favour", marks: 2, keys: ["equal", "identit", "safety", "for", "should"] },
        { text: "At least one point against", marks: 2, keys: ["cost", "comfort", "against", "expensive", "freedom"] },
      ]),
      part("(b)", "Write the opening paragraph of the essay, with a clear line of argument.", 6, "A direct opening that states the writer's view and the main reason.", [
        { text: "States a view", marks: 3, keys: ["i think", "i believe", "should", "should not"] },
        { text: "Gives a reason", marks: 3, keys: ["because", "since", "so that"] },
      ]),
    ]),
  ],
  economics: [
    paper("Elasticity", "The price of rice rises and households buy much less rice.", [
      part("(a)", "State what this suggests about the price elasticity of demand.", 2, "Demand is elastic: the quantity response is proportionally large.", [
        { text: "Elastic", marks: 2, keys: ["elastic"] },
      ]),
      part("(b)", "Give one reason demand for a staple might instead be inelastic.", 3, "There may be no close substitute, or it is a necessity.", [
        { text: "Necessity or few substitutes", marks: 3, keys: ["substitute", "necess", "staple", "no alternative"] },
      ]),
    ]),
    paper("Inflation", "{name} is paid the same wage while prices rise.", [
      part("(a)", "Explain the effect on real income.", 3, "Real income falls because the same money buys less.", [
        { text: "Real income falls", marks: 2, keys: ["real", "falls", "less", "lower"] },
        { text: "Purchasing power", marks: 1, keys: ["purchas", "buys less", "cost of living"] },
      ]),
      part("(b)", "Distinguish demand-pull from cost-push inflation in one sentence each.", 4, "Demand-pull comes from spending outrunning supply. Cost-push comes from higher costs of production.", [
        { text: "Demand-pull from excess spending", marks: 2, keys: ["demand", "spending"] },
        { text: "Cost-push from higher costs", marks: 2, keys: ["cost", "wage", "oil", "push"] },
      ]),
    ]),
  ],
  government: [
    paper("Constitution", "A class is comparing a federal state with a unitary state.", [
      part("(a)", "Define a federal state.", 3, "Power is divided by a constitution between a central government and state governments.", [
        { text: "Division of power", marks: 2, keys: ["divid", "shar", "central", "state"] },
        { text: "By a constitution", marks: 1, keys: ["constitution"] },
      ]),
      part("(b)", "State two ways the legislature can check the executive.", 4, "It can refuse a bill or a budget, and it can question ministers.", [
        { text: "Control of legislation or the budget", marks: 2, keys: ["bill", "law", "budget", "money"] },
        { text: "Question or investigate ministers", marks: 2, keys: ["question", "oversight", "investigat", "impeach"] },
      ]),
    ]),
    paper("Rule of law", "{name} says a minister should be above the courts.", [
      part("(a)", "Explain why that claim conflicts with the rule of law.", 4, "The rule of law means the same law binds rulers and citizens, and disputes go to independent courts.", [
        { text: "Everyone is under the law", marks: 2, keys: ["everyone", "ruler", "minister", "equal"] },
        { text: "Independent courts", marks: 2, keys: ["court", "independen"] },
      ]),
    ]),
  ],
  accounting: [
    paper("Depreciation", "A van costs 20,000, has a residual value of 2,000 and a five-year life.", [
      part("(a)", "Calculate the annual straight-line depreciation.", 2, "(20,000 − 2,000) / 5 = 3,600.", [{ text: "3600", marks: 2, keys: ["3600", "3,600"] }]),
      part("(b)", "Explain why the van is not charged in full as an expense in the year of purchase.", 3, "It will earn revenue over several years, so the cost is matched to those years.", [
        { text: "Matching or accruals over the useful life", marks: 3, keys: ["match", "accrual", "useful life", "several year"] },
      ]),
    ]),
    paper("Controls", "{name} finds that the trial balance agrees.", [
      part("(a)", "State what that agreement proves, and name one error it would not reveal.", 4, "It proves the debit totals equal the credit totals. It would not reveal a complete omission, or an entry in the wrong account of the same type.", [
        { text: "Debits equal credits", marks: 2, keys: ["debit", "credit", "equal"] },
        { text: "An error that still balances, such as omission", marks: 2, keys: ["omission", "commission", "principle", "compensat"] },
      ]),
    ]),
  ],
  law: [
    paper("Contract", "A shop window shows a coat with a price tag.", [
      part("(a)", "Explain whether the display is an offer.", 4, "It is usually an invitation to treat. The customer offers at the till and the shop may accept or refuse.", [
        { text: "Invitation to treat, not an offer", marks: 2, keys: ["invitation"] },
        { text: "The customer makes the offer", marks: 2, keys: ["customer", "offer"] },
      ]),
      part("(b)", "State one thing that can end an offer before acceptance.", 2, "Revocation, rejection, a counter-offer, or lapse of time.", [
        { text: "A recognised way an offer ends", marks: 2, keys: ["revok", "reject", "counter", "lapse", "withdraw"] },
      ]),
    ]),
    paper("Negligence", "{name} is injured by a falling shop sign.", [
      part("(a)", "State the three things {name} must prove in negligence.", 3, "A duty of care, a breach of that duty, and damage caused by the breach.", [
        { text: "Duty", marks: 1, keys: ["duty"] },
        { text: "Breach", marks: 1, keys: ["breach"] },
        { text: "Causation or damage", marks: 1, keys: ["damage", "caus", "loss"] },
      ]),
    ]),
  ],
  computer: [
    paper("Data", "{name} stores the number 13 as an unsigned binary integer.", [
      part("(a)", "Write 13 in 8-bit binary.", 2, "00001101.", [{ text: "00001101 or 1101", marks: 2, keys: ["1101", "00001101"] }]),
      part("(b)", "Explain why a program might store the same value in hexadecimal instead.", 2, "Hexadecimal is shorter to read and maps cleanly onto groups of four bits.", [
        { text: "Shorter or groups of four bits", marks: 2, keys: ["short", "nibble", "four bit", "compact", "easier"] },
      ]),
    ]),
    paper("Networks", "A school network is slowed by many devices on one wireless point.", [
      part("(a)", "State two features of a secure password policy.", 2, "A minimum length and a ban on reused or common passwords, or multi-factor authentication.", [
        { text: "Length or complexity", marks: 1, keys: ["length", "long", "complex", "character"] },
        { text: "No reuse, or a second factor", marks: 1, keys: ["reuse", "unique", "factor", "mfa", "change"] },
      ]),
    ]),
  ],
  geography: [
    paper("Rivers", "{name} studies a river in its middle course.", [
      part("(a)", "Name one process of erosion and one process of transport.", 2, "Abrasion or hydraulic action, and suspension or saltation.", [
        { text: "An erosion process", marks: 1, keys: ["abras", "hydraulic", "attrition", "solution"] },
        { text: "A transport process", marks: 1, keys: ["suspension", "saltation", "traction", "solution"] },
      ]),
      part("(b)", "Explain how a meander may become an oxbow lake.", 4, "Erosion on the outside bend narrows the neck until the river cuts through, and deposition seals off the old bend.", [
        { text: "Erosion of the neck", marks: 2, keys: ["neck", "erod", "outside"] },
        { text: "Cut-off and deposition", marks: 2, keys: ["cut", "deposit", "seal", "oxbow"] },
      ]),
    ]),
  ],
  agriculture: [
    paper("Soils", "{name} farms a sandy soil that dries out quickly.", [
      part("(a)", "State two properties of a sandy soil.", 2, "Large particles, large air spaces, drains freely, and holds little water.", [
        { text: "Drains freely or large particles", marks: 1, keys: ["drain", "large particle", "sand"] },
        { text: "Low water or nutrient holding", marks: 1, keys: ["water", "nutrient", "leach"] },
      ]),
      part("(b)", "Suggest one way to improve it for vegetables.", 2, "Add organic matter so it holds more water.", [
        { text: "Organic matter or mulch", marks: 2, keys: ["organic", "manure", "compost", "mulch"] },
      ]),
    ]),
  ],
  health: [
    paper("Infection", "A clinic wants to cut the spread of respiratory infection.", [
      part("(a)", "State two control measures and say how each works.", 4, "Handwashing removes pathogens. A mask reduces droplets. Ventilation dilutes them.", [
        { text: "One valid measure", marks: 2, keys: ["hand", "mask", "ventilat", "distance", "vaccine"] },
        { text: "A second measure or a mechanism", marks: 2, keys: ["droplet", "pathogen", "air", "soap"] },
      ]),
    ]),
  ],
  nursing: [
    paper("Priorities", "{name} finds an adult on the floor, unresponsive and not breathing normally.", [
      part("(a)", "State the first actions, in order.", 4, "Make sure the scene is safe, call emergency help, and start chest compressions.", [
        { text: "Call for emergency help", marks: 2, keys: ["999", "112", "emergency", "help", "ambulance"] },
        { text: "Start compressions", marks: 2, keys: ["compression", "cpr"] },
      ]),
      part("(b)", "Explain why you do not stop to look for a pulse for a long time.", 2, "Delaying compressions worsens the outcome. Abnormal breathing is enough to start.", [
        { text: "Do not delay compressions", marks: 2, keys: ["delay", "time", "immediately", "straight away"] },
      ]),
    ]),
  ],
  general: [
    paper("Argument", "{name} is writing a short essay for a university module.", [
      part("(a)", "State what a paragraph needs if it is to carry one step of an argument.", 3, "A claim, a reason, and a link back to the question.", [
        { text: "A claim or point", marks: 1, keys: ["claim", "point", "argument"] },
        { text: "A reason or evidence", marks: 1, keys: ["reason", "evidence", "because"] },
        { text: "A link to the question", marks: 1, keys: ["question", "link", "therefore"] },
      ]),
      part("(b)", "Explain why a source should be questioned, not only quoted.", 3, "The author may be biased or the evidence may not fit this question.", [
        { text: "Bias, evidence, or relevance", marks: 3, keys: ["bias", "evidence", "relevant", "purpose", "who"] },
      ]),
    ]),
  ],
};

const MORE = {
  chemistry: [
    paper("Acids", "{name} adds dilute hydrochloric acid to sodium hydroxide.", [
      part("(a)", "Name the salt formed.", 1, "Sodium chloride.", [{ text: "Sodium chloride", marks: 1, keys: ["sodium chloride", "nacl"] }]),
      part("(b)", "State the ionic equation for neutralisation and explain what it shows.", 3, "H+ + OH− → H2O. The spectator ions are left out, and water is the product.", [
        { text: "Hydrogen ion plus hydroxide gives water", marks: 2, keys: ["h+", "oh", "water", "h2o"] },
        { text: "Spectator ions are omitted", marks: 1, keys: ["spectator", "omitted", "left out"] },
      ]),
    ]),
  ],
  physics: [
    paper("Radioactivity", "A source has a half-life of 4 hours. It starts with 80 counts per second.", [
      part("(a)", "What count rate remains after 12 hours?", 2, "Three half-lives, so 80 → 40 → 20 → 10 counts per second.", [{ text: "10", marks: 2, keys: ["10"] }]),
      part("(b)", "Explain why the activity falls but the half-life does not.", 3, "Fewer nuclei remain, so fewer decay each second. The chance that any one nucleus decays stays the same.", [
        { text: "Fewer nuclei left", marks: 2, keys: ["fewer", "less", "remain"] },
        { text: "The chance for each nucleus is unchanged", marks: 1, keys: ["chance", "probability", "same", "unchanged"] },
      ]),
    ]),
  ],
  maths: [
    paper("Geometry", "A circle has radius 7 cm. Use π as 22/7.", [
      part("(a)", "Calculate the circumference.", 2, "2 × 22/7 × 7 = 44 cm.", [{ text: "44 cm", marks: 2, keys: ["44"] }]),
      part("(b)", "Calculate the area.", 2, "22/7 × 7 × 7 = 154 cm².", [{ text: "154", marks: 2, keys: ["154"] }]),
    ]),
    paper("Sequences", "A sequence starts 3, 7, 11, 15.", [
      part("(a)", "Write the next two terms and the rule.", 2, "19 and 23. Add 4 each time.", [
        { text: "19 and 23", marks: 1, keys: ["19", "23"] },
        { text: "Add 4", marks: 1, keys: ["add 4", "+4", "plus 4"] },
      ]),
      part("(b)", "Write an expression for the nth term.", 3, "4n − 1.", [{ text: "4n − 1", marks: 3, keys: ["4n", "4n-1", "4n − 1"] }]),
    ]),
  ],
  english: [
    paper("Grammar", "The sentence is: 'Each of the candidates have brought their own pen.'", [
      part("(a)", "Identify the agreement error and rewrite the sentence.", 3, "'Each' is singular, so the verb should be 'has'. 'Each of the candidates has brought a pen.'", [
        { text: "Singular verb with each", marks: 2, keys: ["has", "singular", "each"] },
        { text: "A corrected sentence", marks: 1, keys: ["has brought"] },
      ]),
      part("(b)", "Explain the difference between a phrase and a clause, with one example of each.", 3, "A clause has a finite verb. A phrase does not. 'Before the exam' is a phrase. 'Before the exam started' is a clause.", [
        { text: "A clause has a verb", marks: 2, keys: ["verb", "clause"] },
        { text: "A phrase does not", marks: 1, keys: ["phrase"] },
      ]),
    ]),
    paper("Summary", "{name} must summarise a passage in their own words.", [
      part("(a)", "State two things a summary must do, and one thing it must not do.", 3, "It selects the main ideas and keeps them in order. It does not add opinion or copy long quotations.", [
        { text: "Main ideas", marks: 1, keys: ["main", "key point"] },
        { text: "Own words or no long copying", marks: 2, keys: ["own word", "not copy", "paraphrase"] },
      ]),
    ]),
  ],
  economics: [
    paper("Costs", "A firm has fixed costs of 200 and variable cost of 5 a unit. It sells at 9.", [
      part("(a)", "Calculate the break-even output.", 2, "Contribution is 4. Break-even is 200 / 4 = 50 units.", [{ text: "50", marks: 2, keys: ["50"] }]),
      part("(b)", "Explain one reason a firm might still produce below that output for a short time.", 3, "It may cover its variable costs and some fixed costs, or it may be entering a market.", [
        { text: "Contribution toward fixed costs, or a short-run reason", marks: 3, keys: ["fixed", "short", "variable", "enter", "contribution"] },
      ]),
    ]),
    paper("Trade", "{name} is asked why a country might specialise.", [
      part("(a)", "Explain comparative advantage.", 4, "A country specialises in the good it can make at a lower opportunity cost than its trading partner, even if it is not absolutely better at it.", [
        { text: "Lower opportunity cost", marks: 3, keys: ["opportunity", "comparative"] },
        { text: "Trade follows specialisation", marks: 1, keys: ["trade", "special"] },
      ]),
    ]),
  ],
  government: [
    paper("Elections", "A country uses a first-past-the-post ballot.", [
      part("(a)", "Explain how the winner is chosen in one constituency.", 2, "The candidate with the most votes wins, even without a majority.", [
        { text: "Most votes wins", marks: 2, keys: ["most", "plurality", "highest"] },
      ]),
      part("(b)", "State one advantage and one disadvantage of this system.", 4, "It usually produces a single-party government. It can give a party many seats from a minority of votes.", [
        { text: "An advantage", marks: 2, keys: ["strong", "simple", "stable", "clear"] },
        { text: "A disadvantage", marks: 2, keys: ["wasted", "minority", "unfair", "disproportion"] },
      ]),
    ]),
    paper("Rights", "{name} says a right is of little use without a way to enforce it.", [
      part("(a)", "Explain that claim with one example.", 4, "A right to a fair hearing needs independent courts. Without them, the right exists only on paper.", [
        { text: "Enforcement or a court", marks: 2, keys: ["court", "enforce", "remedy"] },
        { text: "An example", marks: 2, keys: ["fair", "speech", "vote", "example"] },
      ]),
    ]),
  ],
  accounting: [
    paper("Ratios", "A business has current assets of 30,000, inventory of 12,000 and current liabilities of 10,000.", [
      part("(a)", "Calculate the current ratio and the acid-test ratio.", 4, "Current ratio is 3:1. Acid test is (30,000 − 12,000) / 10,000 = 1.8:1.", [
        { text: "Current ratio 3", marks: 2, keys: ["3", "3:1"] },
        { text: "Acid test 1.8", marks: 2, keys: ["1.8", "1.80"] },
      ]),
    ]),
    paper("Users", "{name} asks who reads financial statements.", [
      part("(a)", "Name two users and state what each is looking for.", 4, "A lender looks at the ability to repay. An owner looks at profit and how the business is doing.", [
        { text: "Two users", marks: 2, keys: ["lender", "investor", "owner", "supplier", "government", "manager"] },
        { text: "What they need", marks: 2, keys: ["profit", "repay", "cash", "tax", "decision"] },
      ]),
    ]),
  ],
  law: [
    paper("Crime", "{name} takes a phone from a bag, meaning to keep it.", [
      part("(a)", "Name the offence this describes in ordinary English, and the two elements a prosecutor must prove.", 4, "Theft. The prosecutor must prove a dishonest act and the required state of mind.", [
        { text: "Theft or stealing", marks: 2, keys: ["theft", "steal"] },
        { text: "Act and mental element", marks: 2, keys: ["dishonest", "intent", "mens", "actus", "appropriat"] },
      ]),
    ]),
    paper("Precedent", "A lower court is deciding a case similar to an earlier decision of a higher court.", [
      part("(a)", "Explain what the lower court must do, and one way the earlier case might be distinguished.", 4, "It must follow the binding part of the earlier decision. It can distinguish the case if the material facts differ.", [
        { text: "Follow the binding decision", marks: 2, keys: ["follow", "bound", "precedent", "ratio"] },
        { text: "Distinguish on the facts", marks: 2, keys: ["distinguish", "facts differ", "different fact"] },
      ]),
    ]),
  ],
  computer: [
    paper("Algorithms", "{name} searches a sorted list of 1,000 names.", [
      part("(a)", "Explain why a binary search is suitable, and what would make it unsuitable.", 4, "The list is sorted, so the search can halve the range. It is unsuitable if the list is unsorted.", [
        { text: "The list is sorted", marks: 2, keys: ["sorted", "order"] },
        { text: "Unsorted data breaks it", marks: 2, keys: ["unsorted", "not sorted"] },
      ]),
    ]),
    paper("Security", "A user reuses one password on many sites.", [
      part("(a)", "Explain the risk and one safer practice.", 4, "A leak on one site opens the others. Use a unique password, or a manager, and a second factor.", [
        { text: "One leak opens other accounts", marks: 2, keys: ["reuse", "other", "leak", "breach"] },
        { text: "Unique passwords or a second factor", marks: 2, keys: ["unique", "manager", "factor", "different password"] },
      ]),
    ]),
  ],
  geography: [
    paper("Population", "{name} compares a youthful population with an ageing one.", [
      part("(a)", "State one advantage and one pressure of a youthful population.", 4, "A large future workforce is an advantage. Pressure falls on schools and, later, on jobs.", [
        { text: "An advantage", marks: 2, keys: ["workforce", "labour", "young", "advantage"] },
        { text: "A pressure", marks: 2, keys: ["school", "job", "depend", "pressure", "housing"] },
      ]),
    ]),
    paper("Climate", "A coastal town has milder winters than a town inland at the same latitude.", [
      part("(a)", "Explain why.", 4, "The sea heats and cools slowly, so it warms the coast in winter.", [
        { text: "The sea moderates temperature", marks: 4, keys: ["sea", "ocean", "maritime", "moder"] },
      ]),
    ]),
    paper("Settlements", "A new road is built around a town.", [
      part("(a)", "Suggest one benefit and one problem for the town centre.", 4, "Through traffic falls, which can make the centre safer. Shops that relied on passing trade may lose customers.", [
        { text: "Less through traffic", marks: 2, keys: ["traffic", "congestion", "safer"] },
        { text: "A cost to trade or a community", marks: 2, keys: ["shop", "trade", "business", "bypass"] },
      ]),
    ]),
  ],
  agriculture: [
    paper("Crops", "{name} rotates maize with a legume.", [
      part("(a)", "Explain one benefit of the rotation.", 3, "The legume adds nitrogen, so the next maize crop has a better supply.", [
        { text: "Nitrogen from the legume", marks: 3, keys: ["nitrogen", "legume", "fertil"] },
      ]),
      part("(b)", "Name one pest-control benefit of not growing the same crop every year.", 2, "Pests and diseases that specialise in that crop do not build up as fast.", [
        { text: "Breaks the pest or disease cycle", marks: 2, keys: ["pest", "disease", "cycle", "build"] },
      ]),
    ]),
    paper("Animals", "A herd is losing weight in the dry season.", [
      part("(a)", "State two possible causes and one practical response.", 4, "Poor pasture and parasites are common causes. Supplementary feed, or treating parasites, is a response.", [
        { text: "A feed or health cause", marks: 2, keys: ["feed", "pasture", "parasite", "water", "disease"] },
        { text: "A practical response", marks: 2, keys: ["supplement", "treat", "hay", "deworm", "water"] },
      ]),
    ]),
    paper("Farm records", "{name} keeps no record of costs.", [
      part("(a)", "Explain why a simple record of costs and yields matters.", 3, "Without it, the farmer cannot tell which crop made a surplus or which cost is too high.", [
        { text: "You cannot judge profit or cost", marks: 3, keys: ["profit", "cost", "surplus", "loss", "yield"] },
      ]),
    ]),
  ],
  health: [
    paper("Nutrition", "{name} eats little fruit or vegetable.", [
      part("(a)", "Name one vitamin likely to be short, and one effect of that shortage.", 3, "Vitamin C may be short. Scurvy, or poor healing, can follow.", [
        { text: "A named vitamin", marks: 1, keys: ["vitamin"] },
        { text: "An effect", marks: 2, keys: ["scurvy", "healing", "night", "anaemia", "bone"] },
      ]),
    ]),
    paper("First aid", "A classmate is bleeding from a small cut.", [
      part("(a)", "State two things to do, and one thing not to do.", 4, "Wear protection if you can, press on the cut with a clean cloth, and do not use an unclean dressing.", [
        { text: "Pressure or a clean dressing", marks: 2, keys: ["press", "dress", "cloth", "clean"] },
        { text: "Something to avoid", marks: 2, keys: ["not", "dirty", "tourniquet", "avoid"] },
      ]),
    ]),
    paper("Drugs", "A friend offers a substance and says it is safe because it is common.", [
      part("(a)", "Give two reasons that claim is weak.", 4, "Common use does not remove harm. Dose, mixing, and the person's health all change the risk.", [
        { text: "Common is not the same as safe", marks: 2, keys: ["common", "safe", "harm"] },
        { text: "Dose, mixing, or health", marks: 2, keys: ["dose", "mix", "health", "depend"] },
      ]),
    ]),
  ],
  nursing: [
    paper("Observations", "{name} records a respiratory rate of 28 breaths a minute in a resting adult.", [
      part("(a)", "State why this matters and one other observation you would take.", 4, "The rate is high for a resting adult, so it may signal illness. Take oxygen saturation or temperature as well.", [
        { text: "The rate is high", marks: 2, keys: ["high", "raised", "tachyp", "abnormal"] },
        { text: "Another observation", marks: 2, keys: ["oxygen", "saturation", "temperature", "pulse", "blood pressure"] },
      ]),
    ]),
    paper("Medicines", "A patient asks why a course of antibiotics should be finished.", [
      part("(a)", "Explain the reason in plain language.", 3, "Stopping early can leave the harder-to-kill bacteria alive, so the infection returns and resistance is more likely.", [
        { text: "Infection may return or bacteria survive", marks: 2, keys: ["return", "survive", "bacteria", "infection"] },
        { text: "Resistance", marks: 1, keys: ["resist"] },
      ]),
    ]),
  ],
  general: [
    paper("Evidence", "{name} cites one blog as proof of a scientific claim.", [
      part("(a)", "Explain what else you would want before accepting the claim.", 4, "The method, the data, and a source that can be checked. One unnamed blog is not enough.", [
        { text: "A checkable source or method", marks: 4, keys: ["source", "method", "data", "evidence", "study"] },
      ]),
    ]),
    paper("Structure", "An exam essay has a conclusion that introduces a new argument.", [
      part("(a)", "Explain what is wrong and how to fix it.", 3, "The conclusion should close the argument already made, not open a new one. Move the new point into the body or cut it.", [
        { text: "Do not add a new point at the end", marks: 3, keys: ["new", "conclusion", "already", "body"] },
      ]),
    ]),
    paper("Terms", "{name} uses a technical word without defining it.", [
      part("(a)", "Explain why a definition belongs early in the answer.", 3, "The marker needs to know the sense you are using, and the rest of the answer depends on it.", [
        { text: "The reader must know your meaning", marks: 3, keys: ["defin", "meaning", "clear", "marker"] },
      ]),
    ]),
  ],
};

export function familyForTheory(pack) {
  const blob = `${pack.id || ""} ${pack.title || ""}`.toLowerCase();
  if (/biolog/.test(blob)) return "biology";
  if (/chem/.test(blob)) return "chemistry";
  if (/physic|mechanics|electromag/.test(blob)) return "physics";
  if (/math|algebra|calculus|statistic|quant/.test(blob)) return "maths";
  if (/english|ielts|toefl|literature/.test(blob)) return "english";
  if (/econom/.test(blob)) return "economics";
  if (/government|civic|politic|citizenship|life/.test(blob) && !/gb-life|drv-/.test(blob)) return "government";
  if (/account|finance|acca|cima|ican|cpa|aat|icaew|cfa/.test(blob)) return "accounting";
  if (/law|sqe/.test(blob)) return "law";
  if (/computer|ict|network|cyber/.test(blob)) return "computer";
  if (/geograph/.test(blob)) return "geography";
  if (/agric|farm|soil/.test(blob)) return "agriculture";
  if (/health/.test(blob)) return "health";
  if (/nurs|anatomy|pharmac|medic/.test(blob)) return "nursing";
  return "general";
}

export function theoryQuestions(pack) {
  const family = familyForTheory(pack);
  const chosen = BANK[family] ? [...BANK[family], ...(MORE[family] || [])] : [...BANK.general, ...MORE.general];
  return chosen.map((item, index) => ({
    ...item,
    id: `theory-${family}-${index + 1}`,
    family,
  }));
}

export function castTheory(item, salt) {
  const name = NAMES[salt % NAMES.length];
  const clone = JSON.parse(JSON.stringify(item));
  clone.variantOf = item.id;
  clone.id = `${item.id}#${salt}`;
  clone.q = clone.q.replaceAll("{name}", name);
  clone.parts = clone.parts.map((bit) => ({
    ...bit,
    prompt: bit.prompt.replaceAll("{name}", name),
    model: bit.model.replaceAll("{name}", name),
  }));
  return clone;
}
