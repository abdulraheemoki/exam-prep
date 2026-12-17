function rng(seed) {
  let state = seed >>> 0 || 1;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function irand(random, lo, hi) {
  return lo + Math.floor(random() * (hi - lo + 1));
}

function pick(random, list) {
  return list[Math.floor(random() * list.length)];
}

function mcq(topic, q, correct, wrongs, why) {
  const choices = [String(correct), ...wrongs.map(String)];
  const unique = [];
  for (const choice of choices) {
    if (!unique.includes(choice)) unique.push(choice);
  }
  if (unique.length < 4) return null;
  return { type: "mcq", topic, q, choices: unique.slice(0, 4), answer: 0, why, scored: true, generated: true };
}

function shuffleChoices(item, random) {
  const paired = item.choices.map((choice, index) => ({ choice, index }));
  for (let i = paired.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [paired[i], paired[j]] = [paired[j], paired[i]];
  }
  return {
    ...item,
    choices: paired.map((entry) => entry.choice),
    answer: paired.findIndex((entry) => entry.index === item.answer),
  };
}

const TEMPLATES = {
  maths: [
    (random) => {
      const base = irand(random, 8, 40) * 5;
      const pct = pick(random, [10, 15, 20, 25, 40, 50]);
      const ans = (base * pct) / 100;
      return mcq("Number", `What is ${pct}% of ${base}?`, ans, [ans + 5, ans - 4, base - ans], `${pct}% means ${pct}/100. ${pct}/100 × ${base} = ${ans}.`);
    },
    (random) => {
      const part = irand(random, 6, 30);
      const pct = pick(random, [10, 20, 25, 50]);
      const whole = (part * 100) / pct;
      return mcq("Number", `${part} is ${pct}% of a number. What is the number?`, whole, [part * pct, whole + pct, part + pct], `Divide by the percentage: ${part} ÷ ${pct}/100 = ${whole}.`);
    },
    (random) => {
      const speed = pick(random, [40, 48, 50, 60, 72, 80]);
      const hours = pick(random, [2, 3, 4, 5]);
      const distance = speed * hours;
      return mcq("Proportion", `A car travels at a steady ${speed} km/h for ${hours} hours. How far does it go?`, `${distance} km`, [`${distance + speed} km`, `${speed + hours} km`, `${distance / 2} km`], `Distance = speed × time = ${speed} × ${hours} = ${distance} km.`);
    },
    (random) => {
      const a = irand(random, 2, 7);
      const b = irand(random, 2, 6);
      const part = irand(random, 4, 12);
      const amount = (a + b) * part;
      const larger = Math.max(a, b) * part;
      return mcq("Ratio", `Share ${amount} in the ratio ${a}:${b}. What is the larger share?`, larger, [Math.min(a, b) * part, amount / 2, larger + part], `There are ${a + b} parts, so one part is ${part}. The larger share has ${Math.max(a, b)} parts: ${larger}.`);
    },
    (random) => {
      const x = irand(random, 2, 12);
      const add = irand(random, 2, 9);
      const coeff = pick(random, [2, 3, 4, 5]);
      const right = coeff * x + add;
      return mcq("Algebra", `Solve ${coeff}x + ${add} = ${right}.`, `x = ${x}`, [`x = ${x + 1}`, `x = ${x - 1}`, `x = ${right}`], `Subtract ${add}, then divide by ${coeff}. ${coeff}x = ${right - add}, so x = ${x}.`);
    },
    (random) => {
      const scale = irand(random, 1, 6);
      const sides = [3, 4, 5].map((side) => side * scale);
      return mcq("Geometry", `A right-angled triangle has shorter sides ${sides[0]} and ${sides[1]}. What is the hypotenuse?`, sides[2], [sides[0] + sides[1], sides[2] + scale, sides[1]], `By Pythagoras, ${sides[0]}² + ${sides[1]}² = ${sides[2]}², so the hypotenuse is ${sides[2]}.`);
    },
    (random) => {
      const values = [irand(random, 2, 9), irand(random, 4, 12), irand(random, 6, 15), irand(random, 1, 8)];
      const sum = values.reduce((total, value) => total + value, 0);
      if (sum % 4) return null;
      const mean = sum / 4;
      return mcq("Statistics", `What is the mean of ${values.join(", ")}?`, mean, [mean + 1, values[0], sum], `Add the numbers to get ${sum}, then divide by 4. The mean is ${mean}.`);
    },
    (random) => {
      const principal = pick(random, [200, 400, 500, 800, 1000, 1500]);
      const rate = pick(random, [4, 5, 8, 10]);
      const years = pick(random, [2, 3, 4]);
      const interest = (principal * rate * years) / 100;
      return mcq("Number", `Simple interest is ${rate}% a year. What interest is due on ${principal} after ${years} years?`, interest, [interest + rate, principal * rate, interest / years], `Interest = ${principal} × ${rate} × ${years} / 100 = ${interest}.`);
    },
  ],
  physics: [
    (random) => {
      const current = pick(random, [2, 3, 4, 5]);
      const resistance = pick(random, [3, 4, 6, 8]);
      const voltage = current * resistance;
      return mcq("Electricity", `A resistor of ${resistance} Ω carries a current of ${current} A. What is the potential difference?`, `${voltage} V`, [`${current + resistance} V`, `${voltage + resistance} V`, `${resistance} V`], `V = IR = ${current} × ${resistance} = ${voltage} V.`);
    },
    (random) => {
      const force = pick(random, [10, 12, 15, 20, 25]);
      const distance = pick(random, [2, 3, 4, 5]);
      return mcq("Forces", `A force of ${force} N moves an object ${distance} m in the direction of the force. How much work is done?`, `${force * distance} J`, [`${force + distance} J`, `${force * distance * 2} J`, `${distance} J`], `Work = force × distance = ${force} × ${distance} = ${force * distance} J.`);
    },
    (random) => {
      const mass = pick(random, [2, 3, 4, 5]);
      const change = pick(random, [2, 4, 5, 10]);
      const energy = mass * 4200 * change;
      return mcq("Energy", `How much energy raises the temperature of ${mass} kg of water by ${change} °C? Take the specific heat capacity of water as 4200 J/kg °C.`, `${energy} J`, [`${mass * change} J`, `${energy / 10} J`, `${4200 * change} J`], `Energy = ${mass} × 4200 × ${change} = ${energy} J.`);
    },
    (random) => {
      const waves = pick(random, [12, 16, 20, 24, 30]);
      const seconds = pick(random, [2, 4, 5, 6]);
      if (waves % seconds) return null;
      const frequency = waves / seconds;
      return mcq("Waves", `${waves} complete waves pass a point in ${seconds} seconds. What is the frequency?`, `${frequency} Hz`, [`${waves * seconds} Hz`, `${seconds} Hz`, `${frequency + 4} Hz`], `Frequency is waves per second: ${waves} / ${seconds} = ${frequency} Hz.`);
    },
    (random) => {
      const mass = pick(random, [2, 4, 5, 8]);
      const g = 10;
      const weight = mass * g;
      return mcq("Forces", `Take g as 10 N/kg. What is the weight of a ${mass} kg mass?`, `${weight} N`, [`${mass} N`, `${weight + 10} N`, `${mass + g} N`], `Weight = mass × gravitational field strength = ${mass} × 10 = ${weight} N.`);
    },
  ],
  chemistry: [
    (random) => {
      const mr = pick(random, [18, 32, 44, 40]);
      const moles = pick(random, [2, 3, 4, 5]);
      const mass = mr * moles;
      const name = { 18: "water", 32: "oxygen, O₂", 44: "carbon dioxide", 40: "a compound" }[mr];
      return mcq("Quantitative", `How many moles are there in ${mass} g of ${name}? Use a relative formula mass of ${mr}.`, `${moles} mol`, [`${mass} mol`, `${mr} mol`, `${moles + 1} mol`], `Moles = mass / relative formula mass = ${mass} / ${mr} = ${moles} mol.`);
    },
    (random) => {
      const conc = pick(random, [0.2, 0.5, 1, 2]);
      const volume = pick(random, [0.25, 0.5, 2]);
      const moles = +(conc * volume).toFixed(2);
      return mcq("Quantitative", `What amount of solute is in ${volume} dm³ of a ${conc} mol/dm³ solution?`, `${moles} mol`, [`${conc + volume} mol`, `${conc} mol`, `${volume} mol`], `Amount = concentration × volume = ${conc} × ${volume} = ${moles} mol.`);
    },
    (random) => {
      const mass = pick(random, [24, 36, 48, 60]);
      const mr = 12;
      const moles = mass / mr;
      return mcq("Quantitative", `Carbon has relative atomic mass 12. How many moles are in ${mass} g?`, `${moles} mol`, [`${mass} mol`, `${mr} mol`, `${moles / 2} mol`], `Moles of atoms = ${mass} / 12 = ${moles}.`);
    },
  ],
  accounting: [
    (random) => {
      const cost = pick(random, [8000, 12000, 20000, 24000]);
      const residual = cost / 10;
      const years = pick(random, [4, 5, 8]);
      const charge = (cost - residual) / years;
      return mcq("Depreciation", `A machine costs ${cost}, residual value ${residual}, useful life ${years} years. What is the straight-line charge each year?`, charge, [cost / years, residual, charge + residual], `Depreciable amount is ${cost - residual}. Divide by ${years}: ${charge} a year.`);
    },
    (random) => {
      const sales = pick(random, [40000, 60000, 80000]);
      const opening = pick(random, [4000, 6000, 8000]);
      const purchases = sales / 2;
      const closing = opening;
      const cost = opening + purchases - closing;
      const gross = sales - cost;
      return mcq("Gross profit", `Sales ${sales}, opening inventory ${opening}, purchases ${purchases}, closing inventory ${closing}. What is gross profit?`, gross, [cost, sales - purchases, gross + opening], `Cost of sales is ${opening} + ${purchases} − ${closing} = ${cost}. Gross profit is ${sales} − ${cost} = ${gross}.`);
    },
    (random) => {
      const current = pick(random, [20000, 30000, 45000]);
      const liabilities = current / 2;
      const working = current - liabilities;
      return mcq("Working capital", `Current assets are ${current} and current liabilities are ${liabilities}. What is working capital?`, working, [current + liabilities, current, liabilities], `Working capital = current assets − current liabilities = ${working}.`);
    },
    (random) => {
      const price = pick(random, [40, 50, 80, 100]);
      const units = pick(random, [200, 400, 500]);
      const variable = price / 2;
      const fixed = (price - variable) * (units / 2);
      const breakeven = fixed / (price - variable);
      return mcq("Break-even", `Price ${price}, variable cost ${variable} a unit, fixed costs ${fixed}. What is the break-even number of units?`, breakeven, [breakeven * 2, fixed / price, units], `Contribution is ${price - variable} a unit. Break-even is ${fixed} / ${price - variable} = ${breakeven} units.`);
    },
  ],
  stats: [
    (random) => {
      const p = pick(random, [0.1, 0.2, 0.25, 0.4, 0.5]);
      const n = pick(random, [10, 20, 30, 40, 50, 80]);
      const expected = p * n;
      if (!Number.isInteger(expected)) return null;
      return mcq("Probability", `A trial succeeds with probability ${p}. In ${n} independent trials, what is the expected number of successes?`, expected, [expected + 5, n - expected, p], `Expected value is n × p = ${n} × ${p} = ${expected}.`);
    },
    (random) => {
      const faces = pick(random, [1, 2, 3, 4]);
      const good = 6 - faces;
      return mcq("Probability", `A fair six-sided die is rolled once. What is the probability of a number greater than ${faces}?`, `${good}/6`, ["1/6", "6/6", `${faces}/6`], `${good} outcomes are greater than ${faces}, out of 6.`);
    },
    (random) => {
      const values = [irand(random, 2, 9), irand(random, 10, 18), irand(random, 3, 12), irand(random, 1, 7)];
      const sum = values.reduce((total, value) => total + value, 0);
      if (sum % 4) return null;
      const mean = sum / 4;
      return mcq("Averages", `What is the mean of ${values.join(", ")}?`, mean, [mean + 2, values[1], sum], `The total is ${sum}. Divide by 4 to get ${mean}.`);
    },
    (random) => {
      const low = irand(random, 2, 8);
      const high = low + irand(random, 6, 20);
      return mcq("Averages", `A data set runs from ${low} to ${high}. What is the range?`, high - low, [high + low, high, low], `Range = largest − smallest = ${high} − ${low} = ${high - low}.`);
    },
  ],
  economics: [
    (random) => {
      const p0 = pick(random, [10, 20, 25, 40]);
      const p1 = p0 + pick(random, [5, 10]);
      const q0 = pick(random, [80, 100, 200]);
      const q1 = q0 - pick(random, [20, 40]);
      const ped = Math.abs((q1 - q0) / q0) / ((p1 - p0) / p0);
      const shown = +ped.toFixed(2);
      const decoys = [+(shown / 2).toFixed(2), +(shown + 1).toFixed(2), 1].filter((value) => value !== shown);
      if (decoys.length < 3) decoys.push(shown + 2);
      return mcq("Elasticity", `Price rises from ${p0} to ${p1} and quantity demanded falls from ${q0} to ${q1}, measured from the original values. What is the price elasticity of demand, as a positive number?`, shown, decoys, `Percentage change in quantity is ${(((q0 - q1) / q0) * 100).toFixed(0)}%. Percentage change in price is ${(((p1 - p0) / p0) * 100).toFixed(0)}%. Elasticity is ${shown}.`);
    },
    (random) => {
      const income = pick(random, [200, 250, 400, 500, 800]);
      const change = pick(random, [5, 10, 20, 25]);
      const ans = (income * change) / 100;
      return mcq("National income", `A household's money income rises by ${change}% from ${income}. By how many currency units does the money income rise?`, ans, [ans + change, income + change, change], `${change}% of ${income} is ${ans}. This is a money rise, not a real rise.`);
    },
    (random) => {
      const giveUp = irand(random, 2, 8);
      const gain = irand(random, 3, 9);
      return mcq("Opportunity cost", `A worker who makes ${gain} more units of cloth must give up ${giveUp} units of food. What is the opportunity cost of one unit of cloth, in units of food?`, +(giveUp / gain).toFixed(2), [giveUp, gain, +(gain / giveUp).toFixed(2)], `Opportunity cost is what is given up divided by what is gained: ${giveUp} / ${gain}.`);
    },
  ],
  english: [
    (random) => {
      const name = pick(random, ["Ada", "Ben", "Chioma", "David", "Ella", "Farid", "Grace", "Hassan"]);
      const verb = pick(random, [
        ["go", "goes"],
        ["write", "writes"],
        ["study", "studies"],
        ["watch", "watches"],
      ]);
      return mcq(
        "Grammar",
        `Which sentence is correct for ${name}?`,
        `${name} ${verb[1]} every evening.`,
        [`${name} ${verb[0]} every evening.`, `${name} ${verb[1]} every evenings.`, `${name} are ${verb[0]} every evening.`],
        `${name} is singular, so the verb is ${verb[1]}.`
      );
    },
    (random) => {
      const noun = pick(random, ["advice", "information", "furniture", "luggage", "equipment"]);
      return mcq(
        "Grammar",
        `Which sentence uses “${noun}” correctly?`,
        `The ${noun} is useful.`,
        [`The ${noun} are useful.`, `An ${noun} are useful.`, `Those ${noun} is useful.`],
        `${noun} is an uncountable noun, so it takes a singular verb.`
      );
    },
    (random) => {
      const pair = pick(random, [
        ["success", "successful", "successfully"],
        ["care", "careful", "carefully"],
        ["hope", "hopeful", "hopefully"],
        ["quiet", "quiet", "quietly"],
      ]);
      const adverb = pair[2];
      const wrongs = [pair[0], pair[1], pair[0] === "quiet" ? "quietness" : `${adverb}ly`].filter((value, index, list) => value !== adverb && list.indexOf(value) === index);
      while (wrongs.length < 3) wrongs.push(`${adverb}ness`);
      return mcq(
        "Word class",
        `Choose the word that completes this sentence: “She spoke ___ about the ${pair[0]}.”`,
        adverb,
        wrongs.slice(0, 3),
        `The blank modifies the verb “spoke”, so the adverb “${adverb}” is needed.`
      );
    },
    (random) => {
      const time = pick(random, ["yesterday", "last night", "in 2019", "this morning"]);
      const verb = pick(random, [
        ["finish", "finished"],
        ["start", "started"],
        ["arrive", "arrived"],
        ["call", "called"],
      ]);
      return mcq(
        "Tense",
        `Choose the sentence that fits the time word “${time}”.`,
        `They ${verb[1]} the work ${time}.`,
        [`They ${verb[0]} the work ${time}.`, `They will ${verb[0]} the work ${time}.`, `They ${verb[1]} the work tomorrow.`],
        `${time} marks a finished time, so the past form “${verb[1]}” is used.`
      );
    },
  ],
};

export const GENERATOR_ESTIMATE = {
  maths: 8000,
  physics: 5000,
  chemistry: 4000,
  accounting: 3000,
  stats: 3000,
  economics: 2000,
  english: 2500,
};

export function familyFor(pack) {
  const id = String(pack.id || "").toLowerCase();
  const title = String(pack.title || "").toLowerCase();
  const blob = `${id} ${title}`;
  if (/acca-bt|acca-sbl|acca-lw|cima-ba4|cima-e1|cima-e2|cima-e3|icaew-bl|icaew-se|icaew-bst|icaew-sbm|cipd|cim-/.test(id)) return null;
  if (/ethic|government|history|geograph|biolog|nurs|market|relig|literat|\blaw\b|sociolog|psycholog|health|agric|computer|ict|civic/.test(title) && !/math/.test(title)) return null;
  if ((/english|grammar/.test(title) || /ielts-|toefl-|pte-|duolingo-|b2-|c1-/.test(id)) && !/literat|speak/.test(blob)) return "english";
  if (/statistic/.test(blob)) return "stats";
  if (/math|algebra|calculus|quant|further math/.test(blob) && !/account/.test(title)) return "maths";
  if (/physic|mechanics|electromag/.test(blob)) return "physics";
  if (/chem/.test(blob) && !/biochem/.test(blob)) return "chemistry";
  if (/econom/.test(blob) && !/account/.test(title)) return "economics";
  if (/account|finance|acca-|cima-|cfa-l1-fsa|cfa-l1-equity|cfa-l1-fixed|ican-|aat-|cpa-|icaew-/.test(blob)) return "accounting";
  if (/gmat-quant|gre-quant|sat-math|act-math|ucat-qr|dat-qr|gmat-di/.test(id)) return "maths";
  return null;
}

export function generateQuestion(family, seed) {
  const templates = TEMPLATES[family];
  if (!templates) return null;
  const random = rng(seed);
  const order = templates.map((_, index) => index);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (const index of order) {
    const made = templates[index](random);
    if (made && made.choices.length >= 4) {
      const mixed = shuffleChoices(made, random);
      mixed.id = `gen-${family}-${seed}`;
      mixed.generated = true;
      return mixed;
    }
  }
  return null;
}

export function freshQuestions(family, count, avoid) {
  const made = [];
  const seen = new Set(avoid || []);
  let seed = (Date.now() ^ (Math.floor(Math.random() * 1e9))) >>> 0;
  let guard = 0;
  while (made.length < count && guard < count * 30) {
    guard += 1;
    seed = (seed + 104729) >>> 0;
    const item = generateQuestion(family, seed);
    if (!item || seen.has(item.id)) continue;
    if (made.some((other) => other.q === item.q)) continue;
    seen.add(item.id);
    made.push(item);
  }
  return made;
}
