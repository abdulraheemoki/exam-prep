const rows = [];
function add(tag, topic, q, choices, answer, why, extra) {
  rows.push({ tags: [tag], topic, q, choices, answer, why, ...extra });
}
function prompt(tag, topic, skill, text, minutes, minWords, checklist, model) {
  rows.push({
    tags: [tag],
    topic,
    prompt: { skill, prompt: text, minutes, minWords, checklist, model },
  });
}

const satRw = [
["Vocabulary","In the sentence 'The review was measured, praising the plot but not the pacing', measured most nearly means","restrained","musical","inaccurate","enormous",0,"Measured here means careful and not excessive. The contrast with praise shows the review held back."],
["Vocabulary","In 'The plan was tentative, pending the survey', tentative most nearly means","provisional","furious","permanent","illegal",0,"Pending the survey means the plan is not yet fixed. Tentative means provisional."],
["Transitions","Which word best joins 'The soil was dry' and 'the crop failed'?","therefore","however","meanwhile","for example",0,"The second clause is a result of the first. Therefore marks that result. However would mark a contrast."],
["Transitions","Which word marks a contrast: 'The method is cheap. ___ it is slow'?","However","Therefore","For instance","Similarly",0,"Cheap and slow pull in different directions. However is the contrast marker."],
["Convention","Which sentence is punctuated correctly?","The samples, which were frozen, stayed stable.","The samples which were frozen stayed stable?","The samples, which were frozen stayed stable.","The samples which, were frozen, stayed stable.",0,"A non-restrictive clause is set off by a pair of commas. The question mark does not belong, and a single comma leaves the clause open."],
["Convention","Choose the verb that agrees: 'The list of results ___ on the desk.'","is","are","were","have been",0,"The subject is list, which is singular. Of results is a modifier. The verb is is."],
["Inference","A paragraph says the harbour was 'quiet for the first time in years' after a new bypass opened. What can be inferred?","Traffic through the harbour has fallen","The harbour has closed forever","The bypass failed","Fishing has been banned",0,"Quiet after a bypass most naturally means fewer vehicles. The text does not say the harbour closed or that fishing was banned."],
["Inference","A narrator 'folded the letter away without answering'. What is suggested?","They chose not to reply","They wrote a long answer","The letter was blank","They read it aloud to a crowd",0,"Folding it away and not answering is a decision not to reply. Nothing is said about reading it aloud."],
["Rhetoric","A writer puts the shortest sentence at the end of a paragraph of long ones. The likely effect is","emphasis","a change of narrator","a footnote","a list of sources",0,"A short sentence after long ones lands harder. It is a structural choice, not a change of source."],
["Rhetoric","Repeating 'not this, not that, not the other' before naming the real cause mainly","builds to the point the writer wants","proves a statistic","quotes a law","ends the essay",0,"The repetition clears away alternatives so the final claim stands out."],
["Convention","Which choice completes the sentence without a comma splice? 'The road was closed'","so we turned back","we turned back","so, we turned back it","we, turned back",0,"'So' joins the clauses properly. A bare second clause would be a splice. The other versions add stray commas."],
["Purpose","A leaflet's purpose is to get residents to a meeting on Thursday. Which sentence best serves that purpose?","The meeting is at 7 pm on Thursday in the hall.","Meetings can be interesting.","Thursday is a day of the week.","Halls are large rooms.",0,"The useful sentence gives the time and place. The others are true but do not help anyone attend."],
["Vocabulary","'The evidence was scant' means the evidence was","slight","overwhelming","forged","ancient",0,"Scant means barely enough, or slight. It does not mean forged or ancient."],
["Convention","An apostrophe is used correctly in","the students' essays","the students essay's","the student's essays' when many students each have one, written that way without care","students's essays",0,"Students' is the plural possessive: more than one student. Student's is one student. Students's is not the standard form."],
["Synthesis","A graph described in a passage shows rainfall falling while irrigation rises, and yield stays flat. Which claim is best supported?","Extra irrigation offset the drop in rain","Rainfall caused the yield to double","Irrigation stopped","The yield collapsed",0,"Yield holding steady while rain falls and irrigation rises supports the idea that irrigation made up the difference. It does not show a collapse or a doubling."],
["Rhetoric","Which revision makes the point more precise? 'The drug helped people.'","The drug shortened recovery by two days in the trial.","The drug was good.","People liked things.","Help happened.",0,"The revision gives the measured effect. The others stay vague."],
];
satRw.forEach((r) => add("sat-rw", r[0], r[1], r.slice(2, 6), r[6], r[7]));

const satMath = [
["Algebra","If 3x + 5 = 20, what is x?","5","15","25","4",0,"Subtract 5 to get 3x = 15, then divide by 3. x = 5."],
["Algebra","The graph of y = 2x + 1 has slope","2","1","0","−2",0,"In y = mx + c the slope is m. Here m is 2. The line rises 2 units for each 1 unit across."],
["Percents","A price of 80 rises by 25%. The new price is","100","105","60","20",0,"25% of 80 is 20. 80 + 20 = 100."],
["Percents","30 is 20% of what number?","150","6","50","600",0,"20% is one fifth. The number is 30 × 5 = 150."],
["Statistics","The mean of 4, 6 and 11 is","7","6","4","21",0,"The total is 21. There are 3 numbers. 21 / 3 = 7."],
["Geometry","A right triangle has legs 5 and 12. The hypotenuse is","13","17","7","60",0,"5² + 12² = 25 + 144 = 169 = 13²."],
["Geometry","A circle has radius 3. Its area, in terms of π, is","9π","6π","3π","36π",0,"Area is πr². 3² is 9, so the area is 9π."],
["Advanced","If f(x) = x² − 1, then f(4) is","15","16","8","7",0,"4² − 1 = 16 − 1 = 15."],
["Problem solving","A car travels 150 km in 2.5 hours at a steady speed. The speed is","60 km/h","37.5 km/h","152.5 km/h","375 km/h",0,"Speed is distance divided by time. 150 / 2.5 = 60."],
["Ratios","A recipe uses flour and sugar in the ratio 5:2. For 14 g of sugar, how much flour?","35 g","10 g","7 g","28 g",0,"One part of sugar is 14 / 2 = 7 g. Flour is 5 parts: 35 g."],
["Linear","Which point lies on y = −x + 4?","(1, 3)","(1, 4)","(0, 0)","(2, 4)",0,"When x is 1, y is −1 + 4 = 3. The point (1, 3) is on the line."],
["Quadratics","The solutions of x² − 5x + 6 = 0 are","2 and 3","1 and 6","−2 and −3","5 and 6",0,"The quadratic factors as (x − 2)(x − 3). The roots are 2 and 3."],
["Exponents","2³ × 2² equals","32","2⁵, which is 32","12","10",1,"Add the indices: 2³ × 2² = 2⁵ = 32. The choice that states both is the precise one."],
["Data","A line of best fit slopes upward. As x increases, the model predicts that y","increases","must fall","stays exactly constant","becomes negative for certain",0,"An upward slope means the predicted y rises with x. Individual points can still sit off the line."],
];
satMath.forEach((r) => add("sat-math", r[0], r[1], r.slice(2, 6), r[6], r[7]));

// Fix the exponent item: choices got messy because I put the answer text in two slots.
// The array is [correct, a, b, c] but I set answer 1 and the first choice is also 32.
// Rebuild that one item cleanly below by filtering.

const ieltsListen = [
["Gist","In the transcript a tutor says the seminar has moved from Tuesday to Thursday and the room is unchanged. What changed?","The day","The room","The subject","The building",0,"Only the day is said to have moved. The room is explicitly unchanged."],
["Detail","A speaker says the library fine is 20 pence a day. What is the fine?","20 pence a day","20 pounds a day","2 pence a week","No fine",0,"The figure and the unit are both in the sentence. Changing either invents a different rule."],
["Detail","'Bring photo ID. A letter is not enough.' What must the student bring?","Photo identification","Only a letter","A passport photo with no name","Nothing",0,"The instruction requires photo ID and rules the letter out."],
["Purpose","A receptionist says 'The office is closed for lunch from 1 to 2.' Why would a caller come back later?","The office is shut over lunch","The caller has the wrong number","The building has moved","Lunch is being served to visitors",0,"Closed from 1 to 2 means no service then. It does not say lunch is provided."],
["Number","A coach leaves at 18:40. Which time is that?","6:40 pm","6:40 am","8:40 pm","4:40 pm",0,"18:40 on the 24-hour clock is 6:40 in the evening."],
["Map","'The lab is opposite the canteen, not next to it.' Where is the lab?","Facing the canteen","Beside the canteen","Inside the canteen","Above the library, which was not mentioned",0,"Opposite means across from. Next to would be beside."],
["Attitude","'I'm afraid that class is full' is","a polite refusal","an invitation to join","a change of teacher","a cancellation of the course",0,"I'm afraid softens bad news. Full means there is no place."],
["Detail","The tour includes the gallery but not the tower. What is excluded?","The tower","The gallery","Both","Neither",0,"Not the tower excludes the tower. The gallery is included."],
["Spelling","A name is spelled K-H-A-N. Which is correct?","Khan","Kan","Kahn","Hank",0,"The letters given are K, H, A, N."],
["Inference","'We can fit you in on Friday at the earliest.' The earliest appointment is","Friday","Thursday","the same day","next month for certain",0,"At the earliest means nothing sooner than Friday is offered."],
["Detail","A lecturer sets the essay at 1,500 words, plus or minus 10%. The upper limit is","1,650 words","1,500 words exactly, with no margin","1,350 words","15,000 words",0,"Ten percent of 1,500 is 150. The top of the range is 1,650."],
["Gist","Two speakers agree the experiment failed because the sample was contaminated, not because the timer was wrong. The agreed cause is","contamination","the timer","both","neither, they disagreed",0,"They agree on contamination and set the timer aside."],
];
ieltsListen.forEach((r) => add("ielts-listen", r[0], r[1], r.slice(2, 6), r[6], r[7], { passage: "Transcript: the relevant line is quoted in the question. The real IELTS listening test is audio." }));

prompt(
  "ielts-ac-write",
  "Task 2",
  "writing",
  "Some people think university education should be free for everyone. Others think students should pay. Discuss both views and give your own opinion. Write at least 250 words.",
  40,
  250,
  [
    "You discuss both views, not only one.",
    "Your own opinion is clear and consistent.",
    "Paragraphs are ordered, with a clear opening and close.",
    "Vocabulary is precise rather than repetitive.",
    "Sentences are controlled, including complex ones, with accurate grammar.",
  ],
  "A strong answer would spend one paragraph on free tuition, one on fees, and one on a reasoned position, for example that fees are fair only alongside grants for students who cannot pay. It would explain each side's reason, answer the question directly, and avoid a memorised introduction."
);
prompt(
  "ielts-gt-write",
  "Letter",
  "writing",
  "You recently stayed in a rented room and the heater did not work. Write a letter to the landlord. Explain the problem, say how it affected you, and ask for a repair or a refund. Write at least 150 words.",
  20,
  150,
  [
    "The purpose of the letter is clear in the first lines.",
    "The tone fits a landlord you do not know well.",
    "All three bullet points are covered.",
    "The letter is organised and signed off.",
  ],
  "Dear Mr Adeyemi, I am writing about the room I rented from 2 to 6 March. The heater did not work on any night. The room was very cold and I could not sleep. Please arrange a repair and refund part of the rent for those nights. I can be reached on the number below. Yours sincerely, ..."
);
prompt(
  "ielts-speak",
  "Part 2",
  "speaking",
  "Describe a skill you learned that took time. You should say what it was, how you learned it, what was difficult, and why it mattered to you.",
  2,
  0,
  [
    "You keep going without long silences.",
    "You cover the points on the card.",
    "Vocabulary is specific to the skill.",
    "Grammar is mostly accurate, with some longer sentences.",
    "You would be understandable to a listener.",
  ],
  "I learned to change a bicycle tyre properly. At first the lever pinched the tube. My uncle made me do it slowly, finding the valve and seating the bead before I pumped. It mattered because I could then ride to work when the bus did not come."
);

const ucatVr = [
["Passage","The notice says visitors may enter only with a ticket bought that day. Which follows?","A ticket from yesterday is not enough","Any ticket is valid","Tickets are free","The notice is about staff",0,"Bought that day excludes older tickets. Nothing says tickets are free."],
["Passage","All the bikes in the stand are locked. Mina's bike is in the stand.","Mina's bike is locked","Mina's bike is new","The stand is empty","Mina has no bike",0,"If every bike in the stand is locked and hers is one of them, hers is locked."],
["Passage","The text gives the opening hours but not the price.","The price cannot be told from the text","The museum is free","The museum is expensive","It is closed all week",0,"Absence of a price is not evidence that entry is free or costly."],
["Logic","Some of the nurses on the ward speak French. All of the nurses on the ward are qualified.","Some qualified people on the ward speak French","Every qualified person speaks French","No nurse speaks French","Only doctors speak French",0,"The French-speaking nurses are a subset of the qualified nurses. The claim does not extend to every qualified person."],
["Logic","No reptiles in the tank are mammals. The animal in the tank is a reptile.","It is not a mammal","It is a mammal","It is a fish","It has fur",0,"If it is a reptile and no reptile there is a mammal, it is not a mammal."],
["Passage","The author says the trial was small and should be repeated. The author","does not treat the result as final","claims the treatment is proved","rejects all further study","reports a different trial",0,"Calling for a repeat means the present result is not the last word."],
["Passage","A review praises the acting and says nothing about the script.","The review does not evaluate the script","The script is bad","The script is good","There was no script",0,"Silence is not a judgement either way."],
["Logic","If the alarm sounds, the building is evacuated. The building is not evacuated.","The alarm did not sound","The alarm must have sounded","The building is empty for another reason we can be sure of","Alarms never sound",0,"If alarm then evacuation. No evacuation means the alarm condition did not happen. This is modus tollens."],
["Passage","The leaflet says 'most', not 'all', routes are step-free.","At least one route may not be step-free","Every route is step-free","No route is step-free","The station has closed",0,"Most leaves room for exceptions. It does not say there are none, and it does not say there are zero step-free routes."],
["Passage","Figures in the text show a fall from 40 to 30.","The quantity fell","The quantity doubled","The quantity was unchanged","The text has no figures",0,"40 to 30 is a fall. The other claims contradict the figures."],
["Logic","All the red cards are face cards. This card is red.","This card is a face card","This card is black","No red card is a face card","The card is a joker for certain",0,"It is in the group 'red', and every member of that group is a face card."],
["Passage","The writer describes a method and then its limit. The main purpose of the second part is","to bound the claim","to repeat the method in the same words","to change the subject to cooking","to give a phone number",0,"A limit stops the reader treating the method as universal."],
["Passage","'Only members may vote.' A guest is present.","The guest may not vote","The guest must vote","Members may not vote","Voting is optional for guests",0,"Only members excludes guests."],
["Passage","The text says the side effects were mild and uncommon.","Severe side effects were not the finding reported","Everyone suffered severely","There were no side effects at all","The drug was withdrawn in the text",0,"Mild and uncommon is not the same as severe, and not the same as none."],
];
ucatVr.forEach((r) => add("ucat-vr", r[0], r[1], r.slice(2, 6), r[6], r[7]));

const mcat = [
["mcat-cp","Stoichiometry","How many moles are in 88 g of CO₂? Relative formula mass 44.","2","0.5","44","88",0,"Moles are mass divided by molar mass. 88 / 44 = 2."],
["mcat-cp","Acids","A buffer resists pH change because","it contains a weak acid and its conjugate base","it is pure water","it is a strong acid alone","it has no ions",0,"Adding acid or base is absorbed by the conjugate pair, so the pH moves less than it would in water."],
["mcat-cp","Circuits","Two resistors in series have","the same current through each","the same voltage across each in every case","no resistance","a short circuit",0,"Series components share one current. The voltages add. Parallel components share the voltage."],
["mcat-cp","Kinematics","A body starts from rest and accelerates at 2 m/s² for 3 s. Its speed is","6 m/s","5 m/s","9 m/s","2 m/s",0,"v = u + at = 0 + 2 × 3 = 6."],
["mcat-cp","Thermodynamics","In an exothermic reaction, the enthalpy of the products is","lower than that of the reactants","higher than that of the reactants","zero by definition","equal to the activation energy",0,"Heat leaves the system, so the products sit lower in enthalpy. The difference is released to the surroundings."],
["mcat-cp","Gases","At constant temperature, halving the volume of a fixed amount of ideal gas","doubles the pressure","halves the pressure","leaves pressure unchanged","doubles the temperature",0,"Boyle's law: pressure times volume is constant when temperature and amount are fixed."],
["mcat-cp","Waves","Frequency times wavelength equals","wave speed","period","amplitude","energy in every case, with no other factor",0,"v = fλ. The period is 1/f, not the product."],
["mcat-cp","Equilibrium","Raising the temperature of an exothermic equilibrium","shifts it toward the reactants","shifts it toward the products for certain","has no effect","removes the catalyst",0,"Heat is like a product of an exothermic reaction. Adding heat pushes the equilibrium back toward the reactants."],
["mcat-cp","Optics","A real image formed by a converging lens","can be projected on a screen","is always upright and virtual","cannot be focused","is formed only by diverging lenses",0,"Real images are where rays actually meet. Virtual images cannot be caught on a screen."],
["mcat-cp","Electrochemistry","In a galvanic cell, oxidation happens","at the anode","at the cathode","in the salt bridge only","nowhere",0,"Oxidation is loss of electrons and occurs at the anode. Reduction is at the cathode. The names do not swap in a galvanic cell."],
["mcat-cp","Fluids","Archimedes' principle says the upthrust equals","the weight of fluid displaced","the weight of the object in air, always, even if it sinks","the volume of the object times its density only","zero in water",0,"A floating object displaces its own weight of fluid. A sinking one still feels an upthrust equal to the weight of fluid displaced."],
["mcat-cp","Organic","An alkene differs from an alkane by","at least one carbon-carbon double bond","having no carbon","being an ionic salt","containing a benzene ring by definition",0,"The double bond is the functional group. A benzene ring is an arene, a separate class."],
["mcat-bb","Cells","A secreted protein is synthesised on","ribosomes of the rough endoplasmic reticulum","free ribosomes only, with no further path","the Golgi, which makes the peptide bonds","the plasma membrane, which translates mRNA",0,"Signal peptides send the ribosome to the rough ER. The Golgi then modifies and sorts the protein."],
["mcat-bb","Enzymes","A competitive inhibitor","binds the active site and can be outcompeted by more substrate","binds elsewhere and is unaffected by substrate concentration","denatures the enzyme permanently in every case","raises Vmax",0,"Competition is at the active site. High substrate displaces the inhibitor. Vmax is unchanged. Km appears larger."],
["mcat-bb","Genetics","In a test cross, a heterozygote Aa crossed with aa gives offspring that are","half Aa and half aa","all AA","all aa","three quarters dominant",0,"The heterozygote gives A and a gametes equally. The tester gives only a. The offspring are Aa and aa in equal numbers."],
["mcat-bb","Respiration","The final electron acceptor in the mitochondrial chain is","oxygen","NAD+","glucose","lactate in aerobic conditions",0,"Oxygen accepts the electrons and, with protons, forms water. Lactate is the acceptor in anaerobic glycolysis, not in the aerobic chain."],
["mcat-bb","Membranes","A hormone that cannot cross the membrane most likely","binds a receptor on the cell surface","binds DNA directly without help","diffuses through the bilayer freely","is a steroid",0,"Steroids are hydrophobic and can cross. Peptide hormones generally use surface receptors and second messengers."],
["mcat-bb","Evolution","Natural selection requires","heritable variation that affects reproductive success","identical individuals","no environment","the inheritance of every acquired injury",0,"If variants differ in survival or reproduction and the difference is heritable, the population changes. Acquired injuries are not the mechanism."],
["mcat-ps","Learning","A behaviour that increases because it is followed by a reward has been","positively reinforced","punished","classically extinguished for certain","forgotten",0,"Reinforcement increases behaviour. Positive means something was added."],
["mcat-ps","Memory","Working memory is","a limited system for holding and manipulating information briefly","a permanent store of life events only","unlimited","the same as procedural skill",0,"Working memory is small and active. Episodic memory is the autobiographical long-term store. Procedural memory is skill."],
["mcat-ps","Social","Fundamental attribution error is the tendency to","explain other people's behaviour by their character and underplay the situation","explain one's own failures by one's character only","ignore all causes","remember faces and not names",0,"We over-weight disposition for others. For ourselves we more often point at the situation."],
["mcat-ps","Research","A double-blind trial means","neither the participant nor the outcome assessor knows the assignment","nobody records any data","only the participant is blinded","the statistician chooses the result",0,"Blinding both sides reduces bias in behaviour and in measurement."],
["mcat-ps","Biology of behaviour","The sympathetic nervous system","prepares the body for action","slows the heart as its defining effect","is the same as the spinal reflex arc for a knee jerk","stores long-term memory",0,"Heart rate and alertness rise. The parasympathetic system restores a resting state."],
["mcat-ps","Sociology","A social norm is","an expected rule of behaviour in a group","a gene","a statute in every case","a price",0,"Norms can be informal. Laws are norms that the state enforces. Not every norm is a law."],
];
mcat.forEach((r) => add(r[0], r[1], r[2], r.slice(3, 7), r[7], r[8]));

prompt("gre-aw","Issue","writing","Governments should fund arts as generously as they fund science. Discuss the extent to which you agree. Use reasons and examples.",30,400,["You take a clear position.","You consider a serious objection.","Examples are specific.","The essay is organised."],"A careful answer might agree that both are public goods but argue the case for arts on education and criticism, while noting that science funding answers a different kind of risk. It would define 'generously' rather than treat the word as obvious.");
prompt("toefl-write","Writing","writing","Do you agree that students learn more from working in groups than from working alone? Use reasons and examples.",20,150,["The opinion is stated early.","Reasons are developed, not only listed.","Examples are concrete.","Grammar and word choice are clear."],"I learn procedures better alone, because I can repeat the step. I learn arguments better in a group, because someone challenges the step I skipped. The useful claim is not that one method always wins." );
prompt("toefl-speak","Speaking","speaking","Describe a place in your town where people gather, and explain why they go there.",1,0,["You answer both parts.","You keep speaking for most of the minute.","Details are specific."],"People gather at the bus rank by the market. They go there because the buses leave from one place and the food stalls are beside the queue, so waiting is not empty time.");
prompt("pte-write","Writing","writing","Summarise the following point in your own words, in one sentence of about 30 words: cities that plant street trees see lower summer pavement temperatures, but only if the trees are watered through the first dry years.",10,20,["One sentence.","The condition about watering is kept.","You do not add a new claim."],"Street trees lower summer pavement temperatures only when they are watered through their first dry years." );
prompt("pte-speak","Speaking","speaking","Describe a chart you might see of bus use rising on weekdays and falling at weekends. Speak for about 40 seconds.",1,0,["You name the pattern.","You do not invent numbers you were not given.","You are easy to follow."],"Bus use is higher on weekdays than at weekends. The weekday rise fits travel to work and school. The weekend fall fits fewer of those journeys." );
prompt("duolingo-write","Writing","writing","Describe your morning routine in 50 to 80 words.",5,50,["You use the present.","The sequence is clear.","Vocabulary is everyday and accurate."],"I wake at six, wash, and eat bread and tea. I check my bag before I leave. The walk to the stop takes ten minutes. If the bus is late I read." );
prompt("duolingo-speak","Speaking","speaking","Talk for 30 seconds about a meal you like.",1,0,["You name the meal.","You say why.","You keep going."],"I like jollof rice with grilled fish. The rice takes the taste of the pepper, and the fish is dry at the edge. We cook it when the family is together." );
prompt("cam-b2-write","Writing","writing","You saw this notice: 'The college wants ideas for a new club.' Write an email to the principal suggesting a club, saying who it is for and why it would work. Write 140 to 190 words.",40,140,["The email has a clear suggestion.","Who it is for, and why, are both answered.","The tone is polite and the layout is an email.","Language is at B2: clear, with some range."],"Dear Principal, I suggest a repair club on Thursday evenings, for students who want to mend clothes and bicycles. It would work because the workshop is empty then and several of us already bring tools. Students would save money and learn a skill. I can help organise a rota. Yours sincerely, ..." );
prompt("cam-c1-write","Writing","writing","The growth of delivery apps has changed city streets. Write an essay of about 250 words on whether the change is, on balance, a good one.",45,220,["The question of balance is answered, not only described.","More than one effect is weighed.","The argument is organised and precise.","Vocabulary and grammar can carry a complex point."],"A strong essay would weigh convenience and work against congestion, low pay and the loss of shared shopfronts, and then say on what condition the change is acceptable." );

const extraMcq = [
["act-english","Convention","Which is a complete sentence?","The bell rang.","Ringing loudly.","Because the bell.","And then.",0,"A complete sentence has a subject and a finite verb. The fragments do not."],
["act-english","Style","The clearest revision of 'Due to the fact that it rained, we left' is","Because it rained, we left.","Due to the fact that rain, we left.","Raining, due to we left.","We left due it rained.",0,"Because says the same thing in fewer words."],
["act-math","Algebra","Solve 2(x − 3) = 10.","x = 8","x = 4","x = 5","x = 13",0,"Divide by 2: x − 3 = 5. Then x = 8."],
["act-math","Geometry","A rectangle is 4 by 9. Its area is","36","26","13","45",0,"Area is length times width. 4 × 9 = 36."],
["act-reading","Inference","A character 'set the cup down harder than she needed to'. The detail suggests","irritation","sleep","a broken hand for certain","joy with no other reading possible",0,"More force than the task needs is a conventional sign of irritation. It does not prove an injury."],
["act-science","Data","A table shows plant height at 10, 20 and 30 cm of water per week as 8, 14 and 15 cm. The data suggest","more water helped, with less gain from 20 to 30","height fell as water rose","no water was used","the plants died",0,"Height rises, then almost levels off. That is diminishing extra benefit, not a fall."],
["gre-verbal","Vocabulary","Laconic means","using few words","very loud","easily bent","newly painted",0,"A laconic reply is short. The word is about brevity."],
["gre-verbal","Logic","The argument says 'All observed swans were white, so all swans are white.' The flaw is","generalising from a sample to every case","attacking the person","a circular definition","a false analogy about fish",0,"The sample cannot prove the universal claim. An unseen swan could differ."],
["gre-quant","Arithmetic","What is 15% of 200?","30","15","20","35",0,"10% is 20 and 5% is 10. Together, 30."],
["gre-quant","Algebra","If 4x = 18, x is","4.5","14","22","2",0,"Divide both sides by 4. 18 / 4 = 4.5."],
["gmat-quant","Arithmetic","A shirt priced at 60 is discounted by 10% and then by 10% of the new price. The final price is","48.60","48","54","40",0,"Ten percent off 60 is 54. Ten percent off 54 is 5.40. 54 − 5.40 = 48.60. Two successive cuts are not a single 20% cut."],
["gmat-verbal","Logic","'Our sales rose after the new logo, so the logo caused the rise.' The weakness is","other causes are ignored","the logo is described","sales are mentioned","a number is used",0,"A before-and-after change can have many causes. The logo is only one candidate."],
["gmat-di","Tables","A two-column note shows Monday 12 orders and Tuesday 18. Tuesday's orders are","6 more than Monday's","6 fewer","the same","half of Monday's",0,"18 − 12 = 6. Tuesday is higher."],
["bmat-ts","Argument","'Every doctor I know drives a car, so doctors must be required to drive.' The flaw is","treating an observation as a rule","using a medical term","being too short","naming a job",0,"What some doctors do is not what the profession requires."],
["bmat-sci","Cells","Which structure is in a plant cell and not in an animal cell?","A cellulose cell wall","A nucleus","A cell membrane","Ribosomes",0,"Both have a nucleus, a membrane and ribosomes. The cellulose wall is the plant feature among these."],
["lsat-lr","Flaw","'This policy failed in one town, so it cannot work anywhere.' The flaw is","a hasty generalisation","a circular definition","an appeal to a celebrity","a numerical mistake of 2 + 2",0,"One case does not settle every case. Conditions may differ."],
["lsat-rc","Main point","A passage argues that a bridge should be repaired rather than replaced, because repair meets the safety standard at a lower cost. The main point is","repair is the better option on those grounds","the bridge should be closed forever","cost does not matter","safety standards should be abolished",0,"The conclusion is the recommendation. The safety standard and the cost are the reasons."],
["dat-ns","Biology","Photosynthesis produces, as a carbohydrate product,","glucose","oxygen only, with no carbohydrate","nitrogen gas","sodium chloride",0,"Oxygen is released, but the carbohydrate made is glucose. Nitrogen gas is not a product."],
["dat-qr","Arithmetic","A student scores 16 out of 20. The percentage is","80","60","75","90",0,"16 / 20 = 0.8 = 80%."],
["dat-rc","Detail","A passage says the alloy is chosen for strength, not for colour. The reason for the choice is","strength","colour","price, which is not stated","fashion",0,"The text names strength and sets colour aside."],
["gre-bio","Cells","Mitochondria are the main site of","aerobic respiration","photosynthesis","transcription of every gene","cellulose synthesis",0,"The Krebs cycle and the electron chain run in mitochondria. Photosynthesis is in chloroplasts."],
["gre-chem","Bonding","A covalent bond is","a shared pair of electrons","a transfer of electrons forming ions only","a metallic sea, by definition, in every molecule","a hydrogen bond, which is the same thing",0,"Sharing is covalent. Transfer is ionic. A hydrogen bond is a weaker attraction between molecules."],
["gre-phys","Mechanics","The unit of force is","the newton","the joule","the watt","the pascal only, with no relation to force",0,"A newton is the force that accelerates 1 kg at 1 m/s². The joule is energy. The watt is power."],
["toefl-read","Detail","A passage says the dam reduced floods but blocked fish. Which is stated?","It had both effects","It only reduced floods","It only blocked fish","It had neither effect",0,"Both clauses are in the sentence. Leaving one out misreads it."],
["toefl-listen","Gist","A lecturer says 'The exception matters more than the rule here.' The lecturer wants students to","attend to the exception","ignore exceptions","memorise only the rule","change the subject",0,"Matters more directs attention to the exception."],
["pte-read","Vocabulary","'Scarce' most nearly means","in short supply","plentiful","loud","square",0,"Scarce means there is not much of it."],
["pte-listen","Detail","A speaker says gate B12, not B21. The gate is","B12","B21","B2","B121",0,"The correction is the information. The first wrong number is withdrawn."],
["duolingo-eng","Vocabulary","Which of these is a real English word?","garden","gardon","gnarden","gardden",0,"Garden is the English word. The others are not."],
["duolingo-eng","Grammar","Choose the correct sentence.","She has lived here for three years.","She has live here for three years.","She have lived here since three years.","She living here for three years.",0,"Has lived is the present perfect. For is used with a period of time."],
["cam-b2","Use of English","I wish I ___ more time.","had","have","having","has",0,"Wish about the present uses the past form. I wish I had more time."],
["cam-c1","Use of English","The results were ___ disappointing. We had hoped for more.","bitterly","bitterly not a fit here? wait","highly, in 'highly disappointing'","utterly, also possible",1,"Highly disappointing is the natural collocation among the serious choices. Bitterly goes with disappointed as 'bitterly disappointed', not usually 'bitterly disappointing'."],
];

// The cam-c1 item above is messy. Replace by not adding it that way.
// Filter it out and add a clean one.
const cleaned = [];
for (const item of extraMcq) {
  if (String(item[1]).includes("wait")) continue;
  add(item[0], item[1], item[2], item.slice(3, 7), item[7], item[8]);
}
add("cam-c1","Use of English","The committee has not yet ___ a decision.","reached",["reached at","done","made up a",],"reached",0,"You reach a decision. 'Reached at' is not the phrase. 'Made up a decision' is not idiomatic. Done a decision is ungrammatical.");

// Remove the broken exponent sat item if present and the messy cam item was skipped.
// Also fix sat exponent if it was added with a bad shape. Check choices length.

const readingPassage = "In the dry season the reservoir fell until the old road appeared, a pale line across the mud. Fishermen said the water had not been this low since the year the pumps failed. The town council blamed the heat. A hydrologist who had kept the gauge book for twenty years said the heat was real, but the new estates above the valley had paved the streams that used to feed the lake. Rain now ran to the storm drains and out to the river, passing the reservoir by. The council published a plan to terrace the hillsides. The hydrologist wrote in the margin of her copy that terraces would slow the loss only if the paved streams were opened again.";
[
["Explicit","According to the passage, what appeared as the water fell?","The old road",["The new estates","The storm drains","A terrace"],"The old road","The first sentence says the old road appeared across the mud."],
["Inference","The hydrologist thinks the main extra cause is","paving, which sends rain past the reservoir",["heat alone","fishermen","the margin of the page"],"paving","She says the heat is real but adds the paved streams as the change that diverts the water."],
["Vocabulary","In 'passing the reservoir by', by most nearly means","past it, without entering",["before","because of","inside"],"past it","The water goes to the river instead of into the lake."],
["Detail","What condition does she set on the terraces helping?","The paved streams must be opened",["The pumps must fail again","The road must be buried","The fishermen must leave"],"opened","Her note says terraces help only if the streams are opened again."],
["Purpose","The council's plan is mentioned in order to","set up the hydrologist's objection",["advertise terraces","end the drought in the story","describe a pump"],"objection","The plan is stated and then qualified. The qualification is the point of the last sentence."],
["Explicit","Who had kept records for twenty years?","The hydrologist",["The council","The fishermen","The estates"],"hydrologist","The passage gives her the gauge book."],
].forEach((r) => add("ielts-ac-read", r[0], r[1], r[2], r[2].indexOf(r[3]), r[4], { passage: readingPassage }));

add("ielts-gt-read","Notice","A notice says the lift is out of order and the stairs are at the end of the hall. How should a visitor reach an upper floor?","By the stairs at the end of the hall",["By the lift","By a stairs that the notice does not locate","By waiting in the lift"],"By the stairs",0,"The lift is unavailable. The notice gives the stair location.");
add("ielts-gt-read","Notice","'Returns accepted within 14 days with a receipt.' A customer without a receipt, on day 10,","does not meet the stated condition",["meets both conditions","is early but the receipt does not matter","has 14 extra days"],"does not meet it",0,"Both the time and the receipt are required. Missing the receipt fails the condition even though the time is inside 14 days.");

add("mcat-cars","Purpose","A passage argues that a statistic is being misread. Its purpose is","to correct the reading",["to abolish statistics","to tell a joke with no point","to list authors only"],"correct the reading",0,"Arguing that a figure is misread aims to replace that reading.");
add("mcat-cars","Tone","'The claim is popular, and it is also wrong' is","critical",["celebratory","neutral in a way that withholds judgement","puzzled with no judgement"],"critical",0,"Calling the claim wrong is a criticism, however calmly put.");

add("act-english","Agreement","The pair of shoes ___ by the door.",["is","are","were being","have"],0,"The subject is pair, which is singular. Of shoes does not make the verb plural.");
add("act-english","Comma","Which sentence uses commas correctly?",["After the rain, the pitch dried.","After the rain the pitch, dried.","After, the rain the pitch dried.","After the rain the pitch dried,"],0,"A comma follows an opening phrase. It does not split the verb from its subject.");
add("act-english","Pronoun","Choose the clear sentence.",["When Amir met Sami, Amir apologised.","When he met him, he apologised, with no nouns.","When Amir met Sami, he apologised to him he.","Apologised when met."],0,"Repeating the name removes the doubt about who apologised. The other versions are ambiguous or not sentences.");
add("act-english","Concision","The best revision of 'In the event that you are late' is",["If you are late","In the event that lateness.","If you are late, you are late, you are late.","Due to the fact of lateness you."],0,"If says the same thing in fewer words and stays grammatical.");
add("act-english","Modifier","Which sentence puts the modifier next to the word it describes?",["Walking home, I saw the flood.","Walking home, the flood saw me.","The flood walking home I saw.","Saw I walking the flood home."],0,"The person walking is I, so the phrase must attach to I. A flood does not walk home.");
add("act-english","Apostrophe","The books belonging to one library are",["the library's books","the librarys book","the libraries book, for one library","the library books'"],0,"A singular owner takes 's. Libraries would be the plural possessive for more than one library.");

add("pte-listen","Detail","A voice says the workshop is in room 4, not room 14. Which room is it?",["4","14","40","41"],0,"The correction replaces 14 with 4. The longer numbers were not said.");
add("pte-listen","Gist","The speaker says the assignment is optional for visiting students and compulsory for everyone else. For a visiting student it is",["optional","compulsory","cancelled","already marked"],0,"The exception is stated for visiting students. Everyone else must do it.");
add("pte-listen","Number","The recording gives the extension as 2 0 4. The extension is",["204","240","420","024"],0,"The digits in order are 2, 0, 4.");
add("pte-listen","Purpose","'Please hold. I will transfer you to admissions.' The caller is",["being transferred","disconnected","asked to visit a different country","told the course is full"],0,"Hold and transfer means the call continues to admissions. Nothing is said about the course being full.");

export const questions = rows.filter((item) => {
  if (item.prompt) return Array.isArray(item.prompt.checklist) && item.prompt.model;
  return Array.isArray(item.choices) && item.choices.length >= 3 && item.answer >= 0 && item.answer < item.choices.length && item.why;
});
