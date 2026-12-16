function item(tag, topic, q, choices, answer, why) {
  return { tags: [tag], topic, q, choices, answer, why };
}

function uniqueChoices(correct, wrongs) {
  const choices = [];
  for (const value of [correct, ...wrongs]) {
    const text = String(value);
    if (!choices.includes(text)) choices.push(text);
  }
  return choices.slice(0, 4);
}

export function numericMaths(tag, count, seed = 1) {
  const made = [];
  let n = seed;
  const push = (topic, q, correct, wrongs, why) => {
    const choices = uniqueChoices(correct, wrongs);
    if (choices.length < 4) return;
    made.push(item(tag, topic, q, choices, choices.indexOf(String(correct)), why));
  };
  while (made.length < count && n < seed + 5000) {
    const kind = n % 8;
    if (kind === 0) {
      const base = 20 + (n % 15) * 4;
      const pct = 5 * (2 + (n % 6));
      if ((base * pct) % 100 === 0) {
        const ans = (base * pct) / 100;
        push(
          "Number",
          `What is ${pct}% of ${base}?`,
          ans,
          [ans + base / 10, ans - 2, base - ans],
          `${pct}% means ${pct}/100. ${pct}/100 × ${base} = ${ans}.`
        );
      }
    } else if (kind === 1) {
      const part = 12 + (n % 10) * 3;
      const pct = 5 * (2 + (n % 5));
      if ((part * 100) % pct === 0) {
        const whole = (part * 100) / pct;
        push(
          "Number",
          `${part} is ${pct}% of a number. What is the number?`,
          whole,
          [part + pct, whole + 10, part * pct],
          `The number is ${part} ÷ (${pct}/100) = ${part} × 100/${pct} = ${whole}.`
        );
      }
    } else if (kind === 2) {
      const hours = 2 + (n % 4);
      const speed = 30 + (n % 5) * 10;
      const distance = speed * hours;
      push(
        "Ratio and proportion",
        `A car travels at a steady ${speed} km/h for ${hours} hours. How far does it travel?`,
        `${distance} km`,
        [`${distance + speed} km`, `${speed + hours} km`, `${distance / 2} km`],
        `Distance = speed × time = ${speed} × ${hours} = ${distance} km.`
      );
    } else if (kind === 3) {
      const a = 3 + (n % 6);
      const b = 2 + (n % 5);
      const total = a + b;
      const amount = total * (8 + (n % 5));
      if (amount % total === 0) {
        const share = (amount / total) * a;
        push(
          "Ratio and proportion",
          `Share ${amount} in the ratio ${a}:${b}. What is the larger share?`,
          share,
          [share - amount / total, amount / 2, (amount / total) * b],
          `There are ${total} parts. One part is ${amount}/${total} = ${amount / total}. The larger share has ${Math.max(a, b)} parts, so it is ${Math.max(share, (amount / total) * b)}.`
        );
      }
    } else if (kind === 4) {
      const x = 2 + (n % 9);
      const add = 3 + (n % 6);
      const right = x * 4 + add;
      push(
        "Algebra",
        `Solve 4x + ${add} = ${right}.`,
        `x = ${x}`,
        [`x = ${x + 1}`, `x = ${x - 1}`, `x = ${right}`],
        `Subtract ${add}: 4x = ${right - add}. Divide by 4: x = ${x}.`
      );
    } else if (kind === 5) {
      const scale = 1 + (n % 4);
      const triple = [3, 4, 5].map((side) => side * scale);
      const hyp = triple[2];
      push(
        "Geometry",
        `A right-angled triangle has shorter sides ${triple[0]} cm and ${triple[1]} cm. What is the hypotenuse?`,
        `${hyp} cm`,
        [`${triple[0] + triple[1]} cm`, `${hyp + scale} cm`, `${triple[1]} cm`],
        `By Pythagoras, ${triple[0]}² + ${triple[1]}² = ${triple[0] ** 2} + ${triple[1] ** 2} = ${hyp ** 2}, so the hypotenuse is ${hyp} cm.`
      );
    } else if (kind === 6) {
      const values = [4 + (n % 5), 6 + (n % 4), 8 + (n % 3), 10];
      const sum = values.reduce((a, b) => a + b, 0);
      if (sum % values.length === 0) {
        const mean = sum / values.length;
        push(
          "Statistics",
          `What is the mean of ${values.join(", ")}?`,
          mean,
          [mean + 1, values[0], sum],
          `The mean is the total divided by how many numbers there are: (${values.join(" + ")}) / ${values.length} = ${sum} / ${values.length} = ${mean}.`
        );
      }
    } else {
      const principal = 200 * (2 + (n % 6));
      const rate = 5;
      const years = 2 + (n % 3);
      const interest = (principal * rate * years) / 100;
      push(
        "Number",
        `Simple interest is charged at ${rate}% per year. How much interest is due on ${principal} after ${years} years?`,
        interest,
        [interest + principal / 10, principal * rate, interest / years],
        `Simple interest = principal × rate × time / 100 = ${principal} × ${rate} × ${years} / 100 = ${interest}.`
      );
    }
    n += 1;
  }
  return made.slice(0, count);
}

export function numericScience(tag, count, seed = 20) {
  const made = [];
  let n = seed;
  const push = (topic, q, correct, wrongs, why) => {
    const choices = uniqueChoices(correct, wrongs);
    if (choices.length < 4) return;
    made.push(item(tag, topic, q, choices, choices.indexOf(String(correct)), why));
  };
  while (made.length < count && n < seed + 4000) {
    const kind = n % 5;
    if (kind === 0) {
      const voltage = 6 + (n % 5) * 2;
      const current = 2;
      const resistance = voltage / current;
      push(
        "Electricity",
        `A resistor has a potential difference of ${voltage} V across it and a current of ${current} A through it. What is its resistance?`,
        `${resistance} Ω`,
        [`${voltage * current} Ω`, `${resistance + 2} Ω`, `${voltage} Ω`],
        `Resistance = potential difference / current = ${voltage} / ${current} = ${resistance} Ω.`
      );
    } else if (kind === 1) {
      const mass = 2 + (n % 6);
      const specific = 4200;
      const change = 5;
      const energy = mass * specific * change;
      push(
        "Energy",
        `How much energy is needed to raise the temperature of ${mass} kg of water by ${change} °C? Take the specific heat capacity of water as 4200 J/kg °C.`,
        `${energy} J`,
        [`${mass * change} J`, `${energy / 10} J`, `${specific * change} J`],
        `Energy = mass × specific heat capacity × temperature change = ${mass} × 4200 × ${change} = ${energy} J.`
      );
    } else if (kind === 2) {
      const force = 10 * (1 + (n % 5));
      const distance = 2 + (n % 4);
      push(
        "Forces",
        `A force of ${force} N moves an object ${distance} m in the direction of the force. How much work is done?`,
        `${force * distance} J`,
        [`${force + distance} J`, `${force * distance * 2} J`, `${distance} J`],
        `Work done = force × distance moved in the direction of the force = ${force} × ${distance} = ${force * distance} J.`
      );
    } else if (kind === 3) {
      const mr = 18;
      const mass = 36;
      const moles = mass / mr;
      push(
        "Quantitative chemistry",
        `How many moles are there in ${mass} g of water, H₂O? Use a relative formula mass of 18.`,
        `${moles} mol`,
        [`${mass * mr} mol`, `${mr / mass} mol`, `${mass} mol`],
        `Moles = mass / relative formula mass = ${mass} / 18 = ${moles} mol.`
      );
    } else {
      const waves = 20;
      const seconds = 4;
      const frequency = waves / seconds;
      push(
        "Waves",
        `${waves} complete waves pass a point in ${seconds} seconds. What is the frequency?`,
        `${frequency} Hz`,
        [`${waves * seconds} Hz`, `${seconds} Hz`, `${frequency + 5} Hz`],
        `Frequency is the number of waves per second: ${waves} / ${seconds} = ${frequency} Hz.`
      );
    }
    n += 1;
  }
  return made.slice(0, count);
}
