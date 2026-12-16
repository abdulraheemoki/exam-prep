export const questions = [
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Number",
    q: "What is 64000 written in standard form?",
    choices: ["6.4 × 10³", "6.4 × 10⁴", "64 × 10³", "6.4 × 10⁵"],
    answer: 1,
    why: "Standard form uses a number between 1 and 10 multiplied by a power of ten. 64000 = 6.4 × 10000 = 6.4 × 10⁴."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Number",
    q: "What is (3 × 10²) × (2 × 10³) in standard form?",
    choices: ["6 × 10⁵", "6 × 10⁶", "5 × 10⁵", "6 × 10⁴"],
    answer: 0,
    why: "Multiply the coefficients and add the indices: 3 × 2 = 6 and 10² × 10³ = 10⁵. The product 6 × 10⁵ is already in standard form."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Number",
    q: "What is 7.2 × 10⁻³ written as an ordinary number?",
    choices: ["0.0072", "0.072", "0.72", "7200"],
    answer: 0,
    why: "A negative power of ten moves the decimal point to the left. Moving it three places changes 7.2 into 0.0072."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Number",
    q: "What is three fifths of 80?",
    choices: ["16", "48", "53", "64"],
    answer: 1,
    why: "One fifth of 80 is 80 ÷ 5 = 16. Three fifths is 3 × 16 = 48."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Ratio",
    q: "A prize of £90 is shared in the ratio 2 : 3. How much is the larger share?",
    choices: ["£36", "£45", "£54", "£60"],
    answer: 2,
    why: "The shares have 2 + 3 = 5 parts, so one part is £90 ÷ 5 = £18. The larger share is 3 × £18 = £54."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Percentages",
    q: "What is 15% of 240?",
    choices: ["24", "36", "48", "60"],
    answer: 1,
    why: "Ten percent of 240 is 24 and five percent is half of that, 12. Adding them gives 15% = 36."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Percentages",
    q: "A jacket costs £72 after a 20% reduction. What was the original price?",
    choices: ["£86.40", "£90", "£92", "£96"],
    answer: 1,
    why: "A 20% reduction leaves 80% of the original price, so £72 represents 80%. The original price is 72 ÷ 0.8 = £90."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Percentages",
    q: "A plant grows from 40 cm to 50 cm. What is the percentage increase?",
    choices: ["10%", "20%", "25%", "50%"],
    answer: 2,
    why: "The increase is 50 − 40 = 10 cm. The percentage increase is (10 ÷ 40) × 100 = 25%."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "Which expression is equivalent to 3(x + 4)?",
    choices: ["3x + 4", "3x + 12", "x + 12", "3x + 7"],
    answer: 1,
    why: "Each term inside the bracket is multiplied by 3. That gives 3x + 12."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "Which expression is equivalent to (x + 2)(x + 5)?",
    choices: ["x² + 7x + 10", "x² + 10x + 7", "x² + 7x + 7", "x² + 3x + 10"],
    answer: 0,
    why: "Expanding gives x² + 5x + 2x + 10. Combining the like terms 5x and 2x produces x² + 7x + 10."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "Which expression is a correct factorisation of 6x + 9?",
    choices: ["3(2x + 3)", "3(2x + 9)", "6(x + 9)", "2(3x + 9)"],
    answer: 0,
    why: "The highest common factor of 6x and 9 is 3. Dividing both terms by 3 leaves 2x + 3, so the factorisation is 3(2x + 3)."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "Which factorisation is correct for x² + 5x + 6?",
    choices: ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "(x + 5)(x + 1)", "(x − 2)(x − 3)"],
    answer: 0,
    why: "The pair 2 and 3 multiplies to 6 and adds to 5. Therefore x² + 5x + 6 = (x + 2)(x + 3)."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "What is the solution of 2x + 5 = 17?",
    choices: ["x = 6", "x = 11", "x = 12", "x = 7"],
    answer: 0,
    why: "Subtract 5 from both sides to obtain 2x = 12. Dividing by 2 gives x = 6."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "What is the solution of 3(x − 2) = 12?",
    choices: ["x = 2", "x = 4", "x = 6", "x = 8"],
    answer: 2,
    why: "Dividing both sides by 3 gives x − 2 = 4. Adding 2 gives x = 6."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Algebra",
    q: "What are the solutions of x² − 5x + 6 = 0?",
    choices: ["x = 2 or x = 3", "x = −2 or x = −3", "x = 1 or x = 6", "x = 5 or x = 6"],
    answer: 0,
    why: "The quadratic factorises as (x − 2)(x − 3) = 0. A product is zero when x − 2 = 0 or x − 3 = 0, so x = 2 or x = 3."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Sequences",
    q: "What is the nth term of the sequence 3, 7, 11, 15, …?",
    choices: ["4n − 1", "4n + 1", "3n + 4", "n + 4"],
    answer: 0,
    why: "The common difference is 4, so the nth term is of the form 4n + c. The first term is 3, and 4 × 1 − 1 = 3, so the nth term is 4n − 1."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Graphs",
    q: "A straight line has gradient 2 and crosses the y-axis at −3. What is its equation?",
    choices: ["y = 2x − 3", "y = −3x + 2", "y = 2x + 3", "y = −2x − 3"],
    answer: 0,
    why: "The equation of a straight line is y = mx + c, where m is the gradient and c is the y-intercept. Here m = 2 and c = −3, so y = 2x − 3."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Graphs",
    q: "What is the gradient of the line through the points (1, 2) and (3, 8)?",
    choices: ["2", "3", "4", "6"],
    answer: 1,
    why: "Gradient equals change in y divided by change in x. (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Geometry",
    q: "Two angles of a triangle are 47° and 63°. What is the third angle?",
    choices: ["70°", "80°", "90°", "110°"],
    answer: 0,
    why: "The interior angles of a triangle add to 180°. The missing angle is 180 − 47 − 63 = 70°."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Geometry",
    q: "Angles of 2x and 3x lie on a straight line. What is the value of x?",
    choices: ["18", "30", "36", "45"],
    answer: 2,
    why: "Angles on a straight line add to 180°, so 5x = 180. Therefore x = 36."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Geometry",
    q: "What is the area of a triangle with base 10 cm and perpendicular height 6 cm?",
    choices: ["16 cm²", "30 cm²", "60 cm²", "32 cm²"],
    answer: 1,
    why: "The area of a triangle is half of base times perpendicular height. Half of 10 × 6 is 30 cm²."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Geometry",
    q: "What is the area of a circle of radius 4 cm, leaving the answer in terms of π?",
    choices: ["8π cm²", "16π cm²", "32π cm²", "64π cm²"],
    answer: 1,
    why: "The area of a circle is πr². Substituting r = 4 gives π × 16 = 16π cm²."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Geometry",
    q: "A right-angled triangle has shorter sides of 6 cm and 8 cm. What is the hypotenuse?",
    choices: ["10 cm", "12 cm", "14 cm", "48 cm"],
    answer: 0,
    why: "Pythagoras theorem gives the hypotenuse as the square root of 6² + 8². That is √(36 + 64) = √100 = 10 cm."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Trigonometry",
    q: "In a right-angled triangle, the side opposite an angle is 3 cm and the hypotenuse is 5 cm. What is the sine of the angle?",
    choices: ["3/5", "4/5", "3/4", "5/3"],
    answer: 0,
    why: "Sine equals opposite divided by hypotenuse. The ratio here is 3/5."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Trigonometry",
    q: "A right-angled triangle has a 30° angle and a hypotenuse of 10 cm. What is the length of the side opposite the 30° angle?",
    choices: ["5 cm", "5√3 cm", "10 cm", "√3 cm"],
    answer: 0,
    why: "The sine of 30° is 1/2, and opposite = hypotenuse × sine. The opposite side is 10 × 1/2 = 5 cm."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Probability",
    q: "A fair six-sided dice is rolled once. What is the probability of a score greater than 4?",
    choices: ["1/6", "1/3", "1/2", "2/3"],
    answer: 1,
    why: "The scores greater than 4 are 5 and 6, so 2 of the 6 equally likely outcomes are favourable. The probability is 2/6 = 1/3."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Probability",
    q: "The probability that it rains tomorrow is 0.3. What is the probability that it does not rain?",
    choices: ["0.3", "0.6", "0.7", "1.3"],
    answer: 2,
    why: "An event and its complement have probabilities that add to 1. The probability of no rain is 1 − 0.3 = 0.7."
  },
  {
    tags: ["gcse-maths", "upper-maths"],
    topic: "Statistics",
    q: "What is the mean of the numbers 4, 7, 9 and 12?",
    choices: ["7", "8", "9", "32"],
    answer: 1,
    why: "The sum is 4 + 7 + 9 + 12 = 32. The mean is 32 ÷ 4 = 8."
  },
  {
    tags: ["gcse-maths"],
    topic: "Statistics",
    q: "What is the median of 3, 8, 5, 1 and 9?",
    choices: ["3", "5", "8", "9"],
    answer: 1,
    why: "In order the numbers are 1, 3, 5, 8 and 9. The median is the middle value, 5."
  },
  {
    tags: ["gcse-maths"],
    topic: "Probability",
    q: "A fair coin is flipped and a fair six-sided dice is rolled. What is the probability of heads and a six?",
    choices: ["1/2", "1/6", "1/8", "1/12"],
    answer: 3,
    why: "The events are independent, so the probabilities are multiplied. (1/2) × (1/6) = 1/12."
  },
  {
    tags: ["gcse-maths"],
    topic: "Fractions",
    q: "What is 1/4 + 1/2?",
    choices: ["1/6", "2/6", "3/4", "1/8"],
    answer: 2,
    why: "Write one half as two quarters so the denominators match. One quarter plus two quarters is three quarters."
  },
  {
    tags: ["gcse-maths"],
    topic: "Ratio",
    q: "What is the ratio 18 : 24 written in its simplest form?",
    choices: ["2 : 3", "3 : 4", "6 : 8", "9 : 16"],
    answer: 1,
    why: "The highest common factor of 18 and 24 is 6. Dividing both parts by 6 gives 3 : 4."
  },
  {
    tags: ["gcse-maths"],
    topic: "Percentages",
    q: "A fare of £200 is increased by 10%. What is the new fare?",
    choices: ["£180", "£210", "£220", "£240"],
    answer: 2,
    why: "Ten percent of £200 is £20. Adding the increase gives £220."
  },
  {
    tags: ["gcse-maths"],
    topic: "Algebra",
    q: "What is the solution of 5x − 3 = 2x + 9?",
    choices: ["x = 2", "x = 3", "x = 4", "x = 6"],
    answer: 2,
    why: "Subtract 2x from both sides to get 3x − 3 = 9, then add 3 to get 3x = 12. Dividing by 3 gives x = 4."
  },
  {
    tags: ["gcse-maths"],
    topic: "Sequences",
    q: "What is the nth term of the sequence 2, 5, 8, 11, …?",
    choices: ["3n − 1", "3n + 1", "2n + 3", "n + 3"],
    answer: 0,
    why: "The common difference is 3, so the expression begins with 3n. Because 3 × 1 − 1 = 2, the nth term is 3n − 1."
  },
  {
    tags: ["gcse-maths"],
    topic: "Geometry",
    q: "What is the area of a rectangle measuring 7 cm by 5 cm?",
    choices: ["12 cm²", "24 cm²", "35 cm²", "70 cm²"],
    answer: 2,
    why: "The area of a rectangle is length multiplied by width. 7 × 5 = 35 cm²."
  },
  {
    tags: ["gcse-maths"],
    topic: "Geometry",
    q: "A pair of parallel lines is crossed by a transversal. One angle is 65°. What is the co-interior angle on the same side of the transversal?",
    choices: ["25°", "65°", "115°", "125°"],
    answer: 2,
    why: "Co-interior angles between parallel lines add to 180°. The required angle is 180 − 65 = 115°."
  },
  {
    tags: ["gcse-maths"],
    topic: "Probability",
    q: "A bag contains 3 red counters, 2 blue counters and 5 green counters. One counter is taken at random. What is the probability that it is blue?",
    choices: ["1/10", "1/5", "2/5", "1/2"],
    answer: 1,
    why: "There are 3 + 2 + 5 = 10 counters, of which 2 are blue. The probability is 2/10 = 1/5."
  },
  {
    tags: ["gcse-maths"],
    topic: "Statistics",
    q: "What is the range of the data set 2, 9, 4, 7?",
    choices: ["5", "6", "7", "9"],
    answer: 2,
    why: "The range is the largest value minus the smallest value. 9 − 2 = 7."
  },
  {
    tags: ["gcse-maths"],
    topic: "Number",
    q: "What is (8 × 10⁶) ÷ (2 × 10²) in standard form?",
    choices: ["4 × 10³", "4 × 10⁴", "6 × 10⁴", "4 × 10⁸"],
    answer: 1,
    why: "Divide the coefficients and subtract the indices: 8 ÷ 2 = 4 and 10⁶ ÷ 10² = 10⁴. The result is 4 × 10⁴."
  },
  {
    tags: ["gcse-maths"],
    topic: "Fractions",
    q: "What is 3/4 written as a percentage?",
    choices: ["34%", "43%", "75%", "80%"],
    answer: 2,
    why: "Three quarters of 100 is 75. So 3/4 = 75%."
  },
  {
    tags: ["gcse-maths"],
    topic: "Geometry",
    q: "Both shorter sides of a right-angled triangle are 5 cm. What is the exact length of the hypotenuse?",
    choices: ["5√2 cm", "10 cm", "√10 cm", "25 cm"],
    answer: 0,
    why: "Pythagoras theorem gives √(5² + 5²) = √50. Simplifying √50 = √(25 × 2) = 5√2 cm."
  },

  {
    tags: ["waec-maths"],
    topic: "Sets",
    q: "If A = {1, 2, 3} and B = {3, 4}, what is A ∩ B?",
    choices: ["{3}", "{1, 2, 3, 4}", "{1, 2}", "{4}"],
    answer: 0,
    why: "The intersection contains only the elements that belong to both sets. The only shared element is 3."
  },
  {
    tags: ["waec-maths"],
    topic: "Sets",
    q: "If A = {1, 2, 3} and B = {3, 4}, what is A ∪ B?",
    choices: ["{3}", "{1, 2, 3, 4}", "{1, 2, 4}", "{4}"],
    answer: 1,
    why: "The union contains every element that is in A, in B, or in both, listed once. That set is {1, 2, 3, 4}."
  },
  {
    tags: ["waec-maths"],
    topic: "Sets",
    q: "The universal set is {1, 2, 3, 4, 5} and A = {1, 2}. What is the complement of A?",
    choices: ["{1, 2}", "{3, 4, 5}", "{1, 2, 3}", "{5}"],
    answer: 1,
    why: "The complement of A contains the members of the universal set that are not in A. Removing 1 and 2 leaves {3, 4, 5}."
  },
  {
    tags: ["waec-maths"],
    topic: "Sets",
    q: "n(A) = 10, n(B) = 7 and n(A ∩ B) = 3. What is n(A ∪ B)?",
    choices: ["14", "17", "20", "13"],
    answer: 0,
    why: "The size of a union is n(A) + n(B) − n(A ∩ B), because the overlap would otherwise be counted twice. 10 + 7 − 3 = 14."
  },
  {
    tags: ["waec-maths"],
    topic: "Indices",
    q: "Which statement is the correct index law for multiplying powers of the same base?",
    choices: ["a^m × a^n = a^(m + n)", "a^m × a^n = a^(mn)", "a^m × a^n = a^(m − n)", "a^m × a^n = a^(m/n)"],
    answer: 0,
    why: "When powers of the same base are multiplied, the indices are added. The product is a raised to the power m + n."
  },
  {
    tags: ["waec-maths"],
    topic: "Indices",
    q: "Which statement is correct for a non-zero number a?",
    choices: ["a^0 = 0", "a^0 = 1", "a^0 = a", "a^0 = 10"],
    answer: 1,
    why: "Any non-zero number raised to the power zero equals 1. This follows from the division law, since a^n ÷ a^n = a^0 = 1."
  },
  {
    tags: ["waec-maths"],
    topic: "Indices",
    q: "Which expression is equal to a^(−n), where a is not zero?",
    choices: ["−a^n", "1/a^n", "a^(1/n)", "n/a"],
    answer: 1,
    why: "A negative index means the reciprocal of the corresponding positive power. So a^(−n) = 1/a^n."
  },
  {
    tags: ["waec-maths"],
    topic: "Indices",
    q: "Which statement is the correct law for a power of a power?",
    choices: ["(a^m)^n = a^(m + n)", "(a^m)^n = a^(mn)", "(a^m)^n = a^(m − n)", "(a^m)^n = a^(m/n)"],
    answer: 1,
    why: "Raising a power to another power multiplies the indices. (a^m)^n equals a^(mn)."
  },
  {
    tags: ["waec-maths"],
    topic: "Logarithms",
    q: "Which identity is correct for logarithms in the same base?",
    choices: ["log(xy) = log x + log y", "log(xy) = log x × log y", "log(xy) = log x − log y", "log(xy) = log x / log y"],
    answer: 0,
    why: "The logarithm of a product is the sum of the logarithms. This matches the index law that adds powers when numbers are multiplied."
  },
  {
    tags: ["waec-maths"],
    topic: "Logarithms",
    q: "Which identity is correct?",
    choices: ["log(x^n) = n + log x", "log(x^n) = n log x", "log(x^n) = log n + log x", "log(x^n) = log x / n"],
    answer: 1,
    why: "The logarithm of a power brings the index down as a multiplier. So log(x^n) = n log x, in a fixed base."
  },
  {
    tags: ["waec-maths"],
    topic: "Logarithms",
    q: "What is log₁₀ 100?",
    choices: ["1", "2", "10", "100"],
    answer: 1,
    why: "The logarithm asks which power of the base gives the number. Because 10² = 100, log₁₀ 100 = 2."
  },
  {
    tags: ["waec-maths"],
    topic: "Logarithms",
    q: "If log₁₀ x = 3, what is x?",
    choices: ["30", "100", "300", "1000"],
    answer: 3,
    why: "The statement log₁₀ x = 3 means that 10³ = x. Therefore x = 1000."
  },
  {
    tags: ["waec-maths"],
    topic: "Variation",
    q: "y varies directly as x, and y = 12 when x = 3. What is y when x = 5?",
    choices: ["15", "20", "36", "4"],
    answer: 1,
    why: "Direct variation means y = kx. Here 12 = 3k, so k = 4, and when x = 5 the value of y is 4 × 5 = 20."
  },
  {
    tags: ["waec-maths"],
    topic: "Variation",
    q: "y varies inversely as x, and y = 6 when x = 2. What is y when x = 4?",
    choices: ["12", "8", "3", "24"],
    answer: 2,
    why: "Inverse variation means y = k/x. Then 6 = k/2, so k = 12, and when x = 4 the value of y is 12/4 = 3."
  },
  {
    tags: ["waec-maths"],
    topic: "Variation",
    q: "Which equation shows that y varies jointly as x and z?",
    choices: ["y = kx + z", "y = kxz", "y = k/xz", "y = kx − z"],
    answer: 1,
    why: "Joint variation with two quantities uses one constant multiplied by both of them. The model is y = kxz."
  },
  {
    tags: ["waec-maths"],
    topic: "Mensuration",
    q: "Which expression gives the area of a circle of radius r?",
    choices: ["2πr", "πr²", "πd", "2πr²"],
    answer: 1,
    why: "The area of a circle is π multiplied by the square of the radius. The expression 2πr is the circumference, not the area."
  },
  {
    tags: ["waec-maths"],
    topic: "Mensuration",
    q: "Which expression gives the volume of a cylinder of radius r and height h?",
    choices: ["2πrh", "πr²h", "πrh", "(1/3)πr²h"],
    answer: 1,
    why: "A cylinder has a circular cross-section of area πr². Multiplying that area by the height h gives the volume πr²h."
  },
  {
    tags: ["waec-maths"],
    topic: "Mensuration",
    q: "Which expression gives the area of a trapezium with parallel sides a and b and perpendicular height h?",
    choices: ["(a + b)h", "½(a + b)h", "½abh", "ab + h"],
    answer: 1,
    why: "The area of a trapezium is the mean of the parallel sides multiplied by the perpendicular height. That expression is ½(a + b)h."
  },
  {
    tags: ["waec-maths"],
    topic: "Trigonometry",
    q: "In a right-angled triangle, which ratio equals the tangent of an acute angle?",
    choices: ["opposite/hypotenuse", "adjacent/hypotenuse", "opposite/adjacent", "hypotenuse/opposite"],
    answer: 2,
    why: "Sine uses the opposite and the hypotenuse, and cosine uses the adjacent and the hypotenuse. Tangent is opposite divided by adjacent."
  },
  {
    tags: ["waec-maths"],
    topic: "Trigonometry",
    q: "Which identity is correct for an acute angle θ?",
    choices: ["sin(90° − θ) = cos θ", "sin(90° − θ) = sin θ", "sin(90° − θ) = tan θ", "sin(90° − θ) = 1/cos θ"],
    answer: 0,
    why: "The two acute angles in a right-angled triangle add to 90°, so each is the complement of the other. The sine of one equals the cosine of its complement."
  },
  {
    tags: ["waec-maths"],
    topic: "Trigonometry",
    q: "In which quadrant of the coordinate plane are sine positive and cosine negative?",
    choices: ["First", "Second", "Third", "Fourth"],
    answer: 1,
    why: "In the second quadrant the horizontal coordinate is negative and the vertical coordinate is positive. Sine, linked to the vertical coordinate, is positive, while cosine is negative."
  },
  {
    tags: ["waec-maths"],
    topic: "Statistics",
    q: "Which average is the value that occurs most often in a data set?",
    choices: ["Mean", "Median", "Mode", "Range"],
    answer: 2,
    why: "The mode is the most frequent value. The mean is the arithmetic average, and the median is the middle value when the data are ordered."
  },
  {
    tags: ["waec-maths"],
    topic: "Statistics",
    q: "Why can the mean be affected by one unusually large value?",
    choices: ["The mean uses every value in the calculation", "The mean ignores the largest value", "The mean is always the middle value", "The mean counts only frequencies"],
    answer: 0,
    why: "The mean is the total of all the data divided by how many there are. A single extreme value changes the total and therefore moves the mean."
  },
  {
    tags: ["waec-maths"],
    topic: "Probability",
    q: "A and B are mutually exclusive. Which rule gives the probability that A or B occurs?",
    choices: ["P(A) + P(B)", "P(A) × P(B)", "P(A) − P(B)", "P(A) + P(B) − P(A)P(B)"],
    answer: 0,
    why: "Mutually exclusive events cannot happen together, so their overlap is zero. The probability of one or the other is the sum of the separate probabilities."
  },
  {
    tags: ["waec-maths"],
    topic: "Probability",
    q: "Independent events A and B have probabilities 1/2 and 1/5. What is the probability that both occur?",
    choices: ["7/10", "1/10", "3/10", "2/5"],
    answer: 1,
    why: "For independent events, multiply the probabilities. (1/2) × (1/5) = 1/10."
  },
  {
    tags: ["waec-maths"],
    topic: "Algebra",
    q: "Make x the subject of y = 3x + 6.",
    choices: ["x = y − 6", "x = (y − 6)/3", "x = 3y − 6", "x = (y + 6)/3"],
    answer: 1,
    why: "Subtract 6 from both sides to get y − 6 = 3x. Dividing by 3 gives x = (y − 6)/3."
  },
  {
    tags: ["waec-maths"],
    topic: "Algebra",
    q: "What are the solutions of (x − 1)(x + 4) = 0?",
    choices: ["x = 1 or x = −4", "x = −1 or x = 4", "x = 1 or x = 4", "x = −1 or x = −4"],
    answer: 0,
    why: "A product of factors is zero when at least one factor is zero. So x − 1 = 0 or x + 4 = 0, giving x = 1 or x = −4."
  },
  {
    tags: ["waec-maths"],
    topic: "Mensuration",
    q: "Which statement is Pythagoras theorem for a right-angled triangle with shorter sides a and b and hypotenuse c?",
    choices: ["a + b = c", "a² + b² = c²", "a² + b² = c", "ab = c²"],
    answer: 1,
    why: "In a right-angled triangle the square of the hypotenuse equals the sum of the squares of the other two sides. The relation is a² + b² = c²."
  },
  {
    tags: ["waec-maths"],
    topic: "Probability",
    q: "A fair coin is tossed twice. What is the probability of two heads?",
    choices: ["1/2", "1/3", "1/4", "3/4"],
    answer: 2,
    why: "Each toss has probability 1/2 of heads, and the tosses are independent. The probability of heads then heads is (1/2) × (1/2) = 1/4."
  },

  {
    tags: ["jamb-maths"],
    topic: "Sets",
    q: "How many subsets does a set of 3 distinct elements have?",
    choices: ["3", "6", "8", "9"],
    answer: 2,
    why: "Each element can either belong to a subset or not, so there are 2³ subsets. That total, 8, includes the empty set and the set itself."
  },
  {
    tags: ["jamb-maths"],
    topic: "Sets",
    q: "A set contains 4 distinct elements. How many subsets does it have?",
    choices: ["8", "12", "16", "24"],
    answer: 2,
    why: "A set with n elements has 2ⁿ subsets. Here 2⁴ = 16."
  },
  {
    tags: ["jamb-maths"],
    topic: "Indices",
    q: "What is the value of 9^(1/2)?",
    choices: ["3", "4.5", "18", "81"],
    answer: 0,
    why: "An index of one half means the positive square root. The square root of 9 is 3."
  },
  {
    tags: ["jamb-maths"],
    topic: "Indices",
    q: "What is the value of 8^(2/3)?",
    choices: ["2", "4", "6", "16"],
    answer: 1,
    why: "The cube root of 8 is 2, and that result is then squared. 2² = 4, so 8^(2/3) = 4."
  },
  {
    tags: ["jamb-maths"],
    topic: "Logarithms",
    q: "What is log₂ 8?",
    choices: ["2", "3", "4", "8"],
    answer: 1,
    why: "The question asks for the power of 2 that gives 8. Because 2³ = 8, the logarithm is 3."
  },
  {
    tags: ["jamb-maths"],
    topic: "Logarithms",
    q: "If log₃ 81 = x, what is x?",
    choices: ["3", "4", "9", "27"],
    answer: 1,
    why: "The equation means 3ˣ = 81. Since 3⁴ = 81, x = 4."
  },
  {
    tags: ["jamb-maths"],
    topic: "Algebra",
    q: "Which factorisation is correct for x² − 9?",
    choices: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)²", "(x + 9)(x − 1)"],
    answer: 0,
    why: "This is a difference of squares, x² − 3². It factorises as (x − 3)(x + 3)."
  },
  {
    tags: ["jamb-maths"],
    topic: "Algebra",
    q: "Which equation has the solution x = −2?",
    choices: ["3x + 6 = 0", "3x − 6 = 0", "x + 2 = 4", "2x = 2"],
    answer: 0,
    why: "Substituting x = −2 into 3x + 6 gives 3(−2) + 6 = 0, so the equation holds. The other equations give x = 2, x = 2 and x = 1."
  },
  {
    tags: ["jamb-maths"],
    topic: "Variation",
    q: "y varies directly as the square of x, and y = 12 when x = 2. What is y when x = 4?",
    choices: ["24", "36", "48", "96"],
    answer: 2,
    why: "The model is y = kx². Then 12 = k × 4, so k = 3, and when x = 4 the value is 3 × 16 = 48."
  },
  {
    tags: ["jamb-maths"],
    topic: "Variation",
    q: "Which equation shows that y varies inversely as the square of x?",
    choices: ["y = kx²", "y = k/x", "y = k/x²", "y = kx"],
    answer: 2,
    why: "Inverse variation uses the reciprocal of the stated power of x. Inverse variation as the square is y = k/x²."
  },
  {
    tags: ["jamb-maths"],
    topic: "Mensuration",
    q: "Which expression gives the circumference of a circle of radius r?",
    choices: ["πr²", "2πr", "πr", "4πr²"],
    answer: 1,
    why: "The circumference is the distance around the circle, equal to π times the diameter. Because the diameter is 2r, the circumference is 2πr."
  },
  {
    tags: ["jamb-maths"],
    topic: "Mensuration",
    q: "Which expression gives the volume of a cone of radius r and height h?",
    choices: ["πr²h", "(1/3)πr²h", "2πrh", "(1/2)πr²h"],
    answer: 1,
    why: "A cone has one third of the volume of a cylinder with the same radius and height. Its volume is (1/3)πr²h."
  },
  {
    tags: ["jamb-maths"],
    topic: "Mensuration",
    q: "Which expression gives the surface area of a sphere of radius r?",
    choices: ["4πr²", "(4/3)πr³", "2πr²", "πr²"],
    answer: 0,
    why: "The surface area of a sphere is 4πr². The expression (4/3)πr³ is the volume, not the surface area."
  },
  {
    tags: ["jamb-maths"],
    topic: "Trigonometry",
    q: "What is the exact value of cos 60°?",
    choices: ["1/2", "√3/2", "1", "0"],
    answer: 0,
    why: "In a standard 30°-60°-90° triangle, the side adjacent to 60° is half the hypotenuse. Cosine of 60° is therefore 1/2."
  },
  {
    tags: ["jamb-maths"],
    topic: "Trigonometry",
    q: "What is the exact value of tan 45°?",
    choices: ["0", "1/2", "1", "√3"],
    answer: 2,
    why: "At 45° the opposite and adjacent sides of a right-angled triangle are equal. Their ratio, the tangent, is 1."
  },
  {
    tags: ["jamb-maths"],
    topic: "Trigonometry",
    q: "What is sin 0°?",
    choices: ["0", "1", "1/2", "undefined"],
    answer: 0,
    why: "An angle of 0° has no opposite rise on the unit circle. Its sine is 0."
  },
  {
    tags: ["jamb-maths"],
    topic: "Statistics",
    q: "What is the median of 2, 4, 6 and 8?",
    choices: ["4", "5", "6", "8"],
    answer: 1,
    why: "With an even number of ordered values, the median is the mean of the two middle ones. (4 + 6) ÷ 2 = 5."
  },
  {
    tags: ["jamb-maths"],
    topic: "Probability",
    q: "What is the probability of an impossible event?",
    choices: ["0", "1/2", "1", "2"],
    answer: 0,
    why: "An impossible event has no favourable outcomes. Its probability is 0."
  },
  {
    tags: ["jamb-maths"],
    topic: "Probability",
    q: "What is the probability of an event that is certain to happen?",
    choices: ["0", "1/2", "1", "100"],
    answer: 2,
    why: "A certain event happens in every possible outcome. Its probability is 1."
  },
  {
    tags: ["jamb-maths"],
    topic: "Sets",
    q: "Every element of set P is also an element of set Q. Which statement must be true?",
    choices: ["P is a subset of Q", "Q is a subset of P", "P and Q are disjoint", "P equals the complement of Q"],
    answer: 0,
    why: "If nothing in P lies outside Q, then P is contained in Q. That is the definition of P being a subset of Q."
  },
  {
    tags: ["jamb-maths"],
    topic: "Indices",
    q: "Which law is correct when dividing powers of the same non-zero base?",
    choices: ["a^m ÷ a^n = a^(m − n)", "a^m ÷ a^n = a^(m + n)", "a^m ÷ a^n = a^(mn)", "a^m ÷ a^n = a^(n − m) for all cases"],
    answer: 0,
    why: "Dividing powers of the same base subtracts the indices. The quotient is a^(m − n)."
  },
  {
    tags: ["jamb-maths"],
    topic: "Logarithms",
    q: "What is log₅ 1?",
    choices: ["0", "1", "5", "undefined"],
    answer: 0,
    why: "Any allowed base raised to the power 0 equals 1. Therefore the logarithm of 1 is 0."
  },
  {
    tags: ["jamb-maths"],
    topic: "Algebra",
    q: "A quadratic equation ax² + bx + c = 0 has discriminant b² − 4ac greater than zero. What does that tell you about the roots?",
    choices: ["Two distinct real roots", "No real roots", "Exactly one real root", "Two equal imaginary roots only"],
    answer: 0,
    why: "The discriminant is the value under the square root in the quadratic formula. When it is positive there are two different real roots."
  },
  {
    tags: ["jamb-maths"],
    topic: "Algebra",
    q: "What is the discriminant of x² − 4x + 4 = 0, and what does it imply?",
    choices: ["0, so there is one repeated real root", "4, so there are two distinct real roots", "−4, so there are no real roots", "16, so there are two distinct real roots"],
    answer: 0,
    why: "The discriminant is b² − 4ac = (−4)² − 4(1)(4) = 16 − 16 = 0. A zero discriminant means the two real roots are equal."
  },
  {
    tags: ["jamb-maths"],
    topic: "Sequences",
    q: "Which feature shows that a sequence is an arithmetic progression?",
    choices: ["A constant difference between consecutive terms", "A constant ratio of consecutive terms", "Terms that always double", "A first term of zero"],
    answer: 0,
    why: "An arithmetic progression adds the same number, the common difference, each time. A constant ratio would indicate a geometric progression."
  },
  {
    tags: ["jamb-maths"],
    topic: "Sequences",
    q: "Which feature shows that a sequence is a geometric progression?",
    choices: ["A constant common ratio", "A constant common difference", "Terms that increase by 1", "An even number of terms"],
    answer: 0,
    why: "In a geometric progression each term is the previous term multiplied by the same number. That number is the common ratio."
  },
  {
    tags: ["jamb-maths"],
    topic: "Trigonometry",
    q: "Which angle is the three-figure bearing of north-east?",
    choices: ["045°", "090°", "135°", "315°"],
    answer: 0,
    why: "Bearings are measured clockwise from north. North-east lies halfway from north towards east, so its bearing is 045°."
  },
  {
    tags: ["jamb-maths"],
    topic: "Geometry",
    q: "What is the size of the angle in a semicircle subtended by the diameter?",
    choices: ["45°", "60°", "90°", "180°"],
    answer: 2,
    why: "The angle subtended by a diameter at a point on the remaining circumference is a right angle. That circle theorem gives 90°."
  },

  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the derivative of 4x³ − 5x?",
    choices: ["12x² − 5", "12x² − 5x", "4x² − 5", "12x³ − 5"],
    answer: 0,
    why: "Differentiate term by term: the derivative of 4x³ is 12x² and the derivative of −5x is −5. The derivative is 12x² − 5."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the derivative of sin x, with x in radians?",
    choices: ["cos x", "−cos x", "sin x", "−sin x"],
    answer: 0,
    why: "The standard derivative of sine, measured in radians, is cosine. The derivative of cos x would be −sin x."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the indefinite integral of 6x?",
    choices: ["3x² + c", "6x² + c", "3x + c", "6 + c"],
    answer: 0,
    why: "The integral of x is x²/2, so the integral of 6x is 6 × x²/2 = 3x². An indefinite integral includes an arbitrary constant c."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the value of the definite integral of x² from 0 to 3?",
    choices: ["9", "27", "3", "6"],
    answer: 0,
    why: "An antiderivative of x² is x³/3. Evaluating from 0 to 3 gives 27/3 − 0 = 9."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "The curve y = x² − 6x + 5 has one stationary point. What is the y-coordinate of that point?",
    choices: ["−4", "−3", "4", "5"],
    answer: 0,
    why: "Differentiate to get dy/dx = 2x − 6, which is zero when x = 3. Substituting gives y = 9 − 18 + 5 = −4."
  },
  {
    tags: ["alevel-maths"],
    topic: "Logarithms",
    q: "What is log₂ 32?",
    choices: ["4", "5", "6", "16"],
    answer: 1,
    why: "The power of 2 that equals 32 is required. Because 2⁵ = 32, the logarithm is 5."
  },
  {
    tags: ["alevel-maths"],
    topic: "Logarithms",
    q: "What is log₁₀ 100 + log₁₀ 10?",
    choices: ["2", "3", "20", "1000"],
    answer: 1,
    why: "log₁₀ 100 = 2 and log₁₀ 10 = 1. The sum is 3, which also equals log₁₀ 1000 by the product law."
  },
  {
    tags: ["alevel-maths"],
    topic: "Logarithms",
    q: "If ln x = 2, what is x?",
    choices: ["2", "e", "e²", "10²"],
    answer: 2,
    why: "The natural logarithm has base e, so ln x = 2 means x = e². It does not mean x = 2."
  },
  {
    tags: ["alevel-maths"],
    topic: "Logarithms",
    q: "Solve 3ˣ = 81.",
    choices: ["x = 3", "x = 4", "x = 9", "x = 27"],
    answer: 1,
    why: "Express 81 as a power of 3: 3⁴ = 81. Equal bases give equal indices, so x = 4."
  },
  {
    tags: ["alevel-maths"],
    topic: "Sequences",
    q: "An arithmetic sequence begins 5, 8, 11, …. What is the 8th term?",
    choices: ["26", "29", "24", "32"],
    answer: 0,
    why: "The first term is 5 and the common difference is 3. The 8th term is 5 + 7 × 3 = 26."
  },
  {
    tags: ["alevel-maths"],
    topic: "Sequences",
    q: "A geometric series has first term 3 and common ratio 2. What is the sum of the first 4 terms?",
    choices: ["24", "45", "48", "30"],
    answer: 1,
    why: "The sum is a(rⁿ − 1)/(r − 1) = 3(16 − 1)/(2 − 1) = 45. Checking by addition, 3 + 6 + 12 + 24 = 45."
  },
  {
    tags: ["alevel-maths"],
    topic: "Trigonometry",
    q: "Which list gives all the solutions of sin x = 1/2 for x between 0° and 360° inclusive of the possible values in that open-to-full turn range?",
    choices: ["30° and 150°", "30° and 330°", "60° and 120°", "150° only"],
    answer: 0,
    why: "Sine is positive in the first and second quadrants. The solutions in a full turn are 30° and 180° − 30° = 150°."
  },
  {
    tags: ["alevel-maths"],
    topic: "Trigonometry",
    q: "Which identity is correct for all angles where the expressions are defined?",
    choices: ["cos²x = 1 − sin²x", "cos²x = 1 + sin²x", "cos²x = sin²x − 1", "cos²x = 1 − sin x"],
    answer: 0,
    why: "The identity sin²x + cos²x = 1 rearranges by subtracting sin²x from both sides. The result is cos²x = 1 − sin²x."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the derivative of (3x − 1)⁴?",
    choices: ["12(3x − 1)³", "4(3x − 1)³", "12(3x − 1)⁴", "3(3x − 1)³"],
    answer: 0,
    why: "The chain rule multiplies the derivative of the outer power by the derivative of the inside. That is 4(3x − 1)³ × 3 = 12(3x − 1)³."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the derivative of x eˣ?",
    choices: ["eˣ(1 + x)", "eˣ", "x eˣ", "eˣ(x − 1)"],
    answer: 0,
    why: "The product rule gives u'v + uv' with u = x and v = eˣ. That is 1 × eˣ + x × eˣ = eˣ(1 + x)."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the indefinite integral of 1/x, for x greater than 0?",
    choices: ["ln x + c", "1/x² + c", "x + c", "eˣ + c"],
    answer: 0,
    why: "The derivative of ln x is 1/x for positive x. Reversing that result gives the integral ln x + c."
  },
  {
    tags: ["alevel-maths"],
    topic: "Algebra",
    q: "f(x) = x² − 5x + 6. Which statement follows from the factor theorem?",
    choices: ["(x − 2) is a factor because f(2) = 0", "(x + 2) is a factor because f(2) = 0", "(x − 5) is a factor because f(5) = 0", "(x − 6) is a factor because f(6) = 0"],
    answer: 0,
    why: "f(2) = 4 − 10 + 6 = 0, so x − 2 is a factor. The factor theorem uses a root at x = a to give the factor x − a."
  },
  {
    tags: ["alevel-maths"],
    topic: "Binomial",
    q: "What is the coefficient of x² in the expansion of (1 + 2x)⁴?",
    choices: ["12", "16", "24", "32"],
    answer: 2,
    why: "The x² term is C(4, 2) × (2x)² = 6 × 4x². The coefficient is 24."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the gradient of the curve y = x² at the point where x = 3?",
    choices: ["3", "6", "9", "2"],
    answer: 1,
    why: "The derivative is dy/dx = 2x. At x = 3 the gradient is 2 × 3 = 6."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "What is the exact area under y = 2x + 1 from x = 0 to x = 3?",
    choices: ["7", "9", "12", "15"],
    answer: 2,
    why: "An antiderivative is x² + x. Evaluating from 0 to 3 gives (9 + 3) − 0 = 12."
  },
  {
    tags: ["alevel-maths"],
    topic: "Sequences",
    q: "A geometric sequence has first term 5 and common ratio 1/2. What is the 4th term?",
    choices: ["5/2", "5/4", "5/8", "5/16"],
    answer: 2,
    why: "The nth term is ar^(n − 1). The 4th term is 5 × (1/2)³ = 5/8."
  },
  {
    tags: ["alevel-maths"],
    topic: "Logarithms",
    q: "Which expression is equal to log 12 − log 3, using the same base throughout?",
    choices: ["log 4", "log 9", "log 36", "log 15"],
    answer: 0,
    why: "The difference of logarithms is the logarithm of the quotient. log 12 − log 3 = log(12/3) = log 4."
  },
  {
    tags: ["alevel-maths"],
    topic: "Algebra",
    q: "What is the solution set of the inequality 2x + 3 < 11?",
    choices: ["x < 4", "x > 4", "x < 7", "x > 7"],
    answer: 0,
    why: "Subtract 3 to get 2x < 8, then divide by the positive number 2. The inequality sign stays the same and x < 4."
  },
  {
    tags: ["alevel-maths"],
    topic: "Calculus",
    q: "On an interval where dy/dx is positive, what is true of the function y?",
    choices: ["It is increasing", "It is decreasing", "It has a stationary point everywhere", "It is constant"],
    answer: 0,
    why: "A positive derivative means the gradient slopes upwards. The function is increasing on that interval."
  },

  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Matrices",
    q: "What is the product of the matrices [[2, 1], [0, 3]] and [[1, 4], [2, 0]], in that order?",
    choices: ["[[4, 8], [6, 0]]", "[[4, 8], [0, 6]]", "[[2, 4], [6, 0]]", "[[8, 4], [6, 0]]"],
    answer: 0,
    why: "The first row gives 2×1 + 1×2 = 4 and 2×4 + 1×0 = 8. The second row gives 0×1 + 3×2 = 6 and 0×4 + 3×0 = 0, so the product is [[4, 8], [6, 0]]."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Matrices",
    q: "What is the result of multiplying the 2 by 2 identity matrix by [[5, 6], [7, 8]]?",
    choices: ["[[5, 6], [7, 8]]", "[[1, 0], [0, 1]]", "[[5, 7], [6, 8]]", "[[0, 0], [0, 0]]"],
    answer: 0,
    why: "The identity matrix leaves any compatible matrix unchanged when they are multiplied. The product is still [[5, 6], [7, 8]]."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Calculus",
    q: "What is the derivative of 5x²?",
    choices: ["10x", "5x", "10x²", "2x"],
    answer: 0,
    why: "Bring down the power and reduce it by one. The derivative of 5x² is 10x."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Calculus",
    q: "What is the derivative of x³ + 4x?",
    choices: ["3x² + 4", "3x² + 4x", "x² + 4", "3x + 4"],
    answer: 0,
    why: "Differentiate each term separately. The derivative of x³ is 3x² and the derivative of 4x is 4."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Calculus",
    q: "What is the gradient of y = x² at x = 2?",
    choices: ["2", "4", "8", "1"],
    answer: 1,
    why: "The derivative of x² is 2x. Substituting x = 2 gives the gradient 4."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Binomial",
    q: "Which expansion is correct for (1 + x)³?",
    choices: ["1 + 3x + 3x² + x³", "1 + 3x + 3x² + 3x³", "1 + x + x² + x³", "1 + 3x + x³"],
    answer: 0,
    why: "The binomial coefficients for power 3 are 1, 3, 3 and 1. Therefore (1 + x)³ = 1 + 3x + 3x² + x³."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Binomial",
    q: "What is the coefficient of x² in the expansion of (1 + x)⁴?",
    choices: ["4", "6", "8", "12"],
    answer: 1,
    why: "The general term uses the binomial coefficient C(4, 2) for x². C(4, 2) = 6."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Binomial",
    q: "Which expansion is correct for (1 + 2x)³?",
    choices: ["1 + 6x + 12x² + 8x³", "1 + 6x + 6x² + 8x³", "1 + 2x + 4x² + 8x³", "1 + 6x + 12x² + 2x³"],
    answer: 0,
    why: "Replace the usual x in (1 + x)³ by 2x to get 1 + 3(2x) + 3(2x)² + (2x)³. That simplifies to 1 + 6x + 12x² + 8x³."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Trigonometry",
    q: "If sin θ = 3/5, what is the value of cos² θ?",
    choices: ["9/25", "16/25", "4/5", "12/25"],
    answer: 1,
    why: "The identity sin²θ + cos²θ = 1 gives cos²θ = 1 − (3/5)². That is 1 − 9/25 = 16/25."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Functions",
    q: "What is the largest domain of real x for which √x is real?",
    choices: ["x ≥ 0", "x > 0", "all real x", "x ≤ 0"],
    answer: 0,
    why: "A square root of a real number is real only when the input is not negative. The domain is x ≥ 0, and it includes zero because √0 = 0."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Functions",
    q: "What is the largest domain of real x for the function 1/(x − 2)?",
    choices: ["All real x except 2", "All real x", "x > 2", "x ≠ 0"],
    answer: 0,
    why: "Division by zero is undefined, and the denominator is zero when x = 2. Every other real number is allowed."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Proof",
    q: "Odd integers are written as 2m + 1 and 2n + 1. Which expression shows that their sum is even?",
    choices: ["2(m + n + 1)", "2m + 2n + 1", "m + n + 1", "4mn + 1"],
    answer: 0,
    why: "Adding the odd forms gives 2m + 2n + 2. Factorising out 2 leaves 2(m + n + 1), which is divisible by 2 and therefore even."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Proof",
    q: "Even integers are written as 2m and 2n. Which statement correctly proves that their product is even?",
    choices: ["The product is 4mn, which equals 2(2mn)", "The product is 2m + 2n, which is even", "The product is mn, which must be even", "The product is 2, for every choice of m and n"],
    answer: 0,
    why: "Multiplying 2m by 2n gives 4mn. Because 4mn = 2(2mn), the product has a factor of 2 and is even."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Matrices",
    q: "What is the determinant of the matrix [[3, 1], [2, 4]]?",
    choices: ["10", "14", "5", "−10"],
    answer: 0,
    why: "For [[a, b], [c, d]] the determinant is ad − bc. Here 3 × 4 − 1 × 2 = 12 − 2 = 10."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Calculus",
    q: "What is the derivative of 7x?",
    choices: ["7", "7x²", "x", "0"],
    answer: 0,
    why: "The derivative of kx is the constant k. Differentiating 7x gives 7."
  },
  {
    tags: ["gcse-further", "upper-fmaths", "waec-fmaths"],
    topic: "Binomial",
    q: "Which expansion is correct for (1 − x)³?",
    choices: ["1 − 3x + 3x² − x³", "1 − 3x + 3x² + x³", "1 − x + x² − x³", "1 + 3x + 3x² + x³"],
    answer: 0,
    why: "Use the binomial coefficients 1, 3, 3 and 1 with alternating signs because the second term is negative. The expansion is 1 − 3x + 3x² − x³."
  },
  {
    tags: ["gcse-further"],
    topic: "Functions",
    q: "The function f is given by f(x) = x² for all real x. What is the range?",
    choices: ["f(x) ≥ 0", "f(x) > 0", "all real numbers", "f(x) ≤ 0"],
    answer: 0,
    why: "A square of a real number cannot be negative, and zero is achieved at x = 0. The range is every number greater than or equal to zero."
  },
  {
    tags: ["gcse-further"],
    topic: "Matrices",
    q: "What is the product of [[2, 0], [0, 2]] and [[1, 3], [0, 1]]?",
    choices: ["[[2, 6], [0, 2]]", "[[2, 3], [0, 2]]", "[[1, 6], [0, 1]]", "[[2, 0], [0, 1]]"],
    answer: 0,
    why: "Each entry of the second matrix is multiplied by 2 because the first matrix is 2 times the identity. The product is [[2, 6], [0, 2]]."
  },
  {
    tags: ["gcse-further"],
    topic: "Calculus",
    q: "What is the derivative of 4x³?",
    choices: ["12x²", "4x²", "12x³", "3x²"],
    answer: 0,
    why: "Multiply by the power and reduce the power by one. The derivative of 4x³ is 12x²."
  },
  {
    tags: ["gcse-further"],
    topic: "Trigonometry",
    q: "Which rearrangement of sin²θ + cos²θ = 1 is correct?",
    choices: ["1 − sin²θ = cos²θ", "1 − sin²θ = sin θ", "1 + sin²θ = cos²θ", "sin²θ − 1 = cos²θ"],
    answer: 0,
    why: "Subtract sin²θ from both sides of the identity. The result is 1 − sin²θ = cos²θ."
  },
  {
    tags: ["waec-fmaths"],
    topic: "Binary operations",
    q: "A binary operation is defined by a ∗ b = a + b − ab. What is 2 ∗ 3?",
    choices: ["−1", "1", "5", "7"],
    answer: 0,
    why: "Substitute a = 2 and b = 3 into the rule. 2 + 3 − 2 × 3 = 5 − 6 = −1."
  },
  {
    tags: ["waec-fmaths"],
    topic: "Partial fractions",
    q: "Which partial-fraction form is correct for 1/(x(x + 1))?",
    choices: ["1/x − 1/(x + 1)", "1/x + 1/(x + 1)", "1/(x + 1) − 1/x", "x − (x + 1)"],
    answer: 0,
    why: "Write 1/(x(x + 1)) = A/x + B/(x + 1). Solving A(x + 1) + Bx = 1 gives A = 1 and B = −1, so the form is 1/x − 1/(x + 1)."
  },

  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is (2 + 3i) + (1 − 5i)?",
    choices: ["3 − 2i", "3 + 2i", "1 − 2i", "3 − 8i"],
    answer: 0,
    why: "Add the real parts and add the imaginary parts separately. 2 + 1 = 3 and 3 + (−5) = −2, so the sum is 3 − 2i."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is (3 + 2i)(1 − i)?",
    choices: ["5 − i", "5 + i", "1 − i", "3 − 2i"],
    answer: 0,
    why: "Expand to get 3 − 3i + 2i − 2i². Because i² = −1, the term −2i² equals 2, and the result is 5 − i."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is the modulus of 3 + 4i?",
    choices: ["5", "7", "12", "25"],
    answer: 0,
    why: "The modulus is the square root of 3² + 4². That is √(9 + 16) = √25 = 5."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is the value of i²?",
    choices: ["−1", "1", "i", "0"],
    answer: 0,
    why: "By definition i is a square root of −1. Squaring it returns −1."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is the complex conjugate of 4 − 7i?",
    choices: ["4 + 7i", "−4 + 7i", "−4 − 7i", "7 − 4i"],
    answer: 0,
    why: "The conjugate changes the sign of the imaginary part and leaves the real part unchanged. The conjugate of 4 − 7i is 4 + 7i."
  },
  {
    tags: ["alevel-further"],
    topic: "Matrices",
    q: "What is the determinant of a general 2 by 2 matrix [[a, b], [c, d]]?",
    choices: ["ad − bc", "ab − cd", "ac − bd", "a + d"],
    answer: 0,
    why: "The determinant of [[a, b], [c, d]] is the product of the main diagonal minus the product of the other diagonal. That expression is ad − bc."
  },
  {
    tags: ["alevel-further"],
    topic: "Matrices",
    q: "What is the inverse of the matrix [[1, 2], [0, 1]]?",
    choices: ["[[1, −2], [0, 1]]", "[[1, 2], [0, 1]]", "[[1, −2], [0, −1]]", "[[−1, 2], [0, 1]]"],
    answer: 0,
    why: "The determinant is 1 × 1 − 2 × 0 = 1. The inverse is [[1, −2], [0, 1]], and multiplying it by the original matrix gives the identity."
  },
  {
    tags: ["alevel-further"],
    topic: "Matrices",
    q: "What is the product of [[2, 0], [0, 3]] and [[1, 1], [1, 1]]?",
    choices: ["[[2, 2], [3, 3]]", "[[2, 3], [2, 3]]", "[[5, 5], [0, 0]]", "[[2, 1], [3, 1]]"],
    answer: 0,
    why: "The first row produces 2×1 + 0×1 = 2 and 2×1 + 0×1 = 2. The second row produces 3 and 3, so the product is [[2, 2], [3, 3]]."
  },
  {
    tags: ["alevel-further"],
    topic: "Proof",
    q: "A proof by induction of a statement about positive integers begins with which essential first check?",
    choices: ["Show that the statement is true for the base value, usually n = 1", "Assume the result for every integer at the start", "Prove the inductive step before choosing a base", "Check only the largest value of n"],
    answer: 0,
    why: "Induction needs a true starting case and a step that moves from one integer to the next. The proof begins by establishing the base case."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is (3 + 4i)(3 − 4i)?",
    choices: ["25", "9 + 16i", "0", "7"],
    answer: 0,
    why: "This is a complex number multiplied by its conjugate, so the result is the square of the modulus. 3² + 4² = 25, a real number."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is the principal argument, in radians, of the positive real number 5?",
    choices: ["0", "π/2", "π", "−π/2"],
    answer: 0,
    why: "A positive real number lies on the positive real axis of the Argand diagram. Its principal argument is 0."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What are the solutions of z² + 1 = 0?",
    choices: ["z = i or z = −i", "z = 1 or z = −1", "z = i only", "z = 0 or z = i"],
    answer: 0,
    why: "The equation is z² = −1. The two square roots of −1 are i and −i."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is (1 + i)²?",
    choices: ["2i", "2 + 2i", "1 + i", "0"],
    answer: 0,
    why: "Expanding gives 1 + 2i + i². Since i² = −1, the real parts cancel and the result is 2i."
  },
  {
    tags: ["alevel-further"],
    topic: "Matrices",
    q: "Why is the matrix [[2, 4], [1, 2]] singular?",
    choices: ["Its determinant is 0", "Its determinant is 8", "It is the identity", "Its entries are positive"],
    answer: 0,
    why: "The determinant is 2 × 2 − 4 × 1 = 0. A square matrix with determinant zero has no inverse and is singular."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "What is the modulus of cos θ + i sin θ?",
    choices: ["1", "cos θ", "sin θ", "2"],
    answer: 0,
    why: "The modulus is √(cos²θ + sin²θ). The identity cos²θ + sin²θ = 1 makes the modulus equal to 1."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "Which statement is de Moivre's theorem for a positive integer n?",
    choices: ["(cos θ + i sin θ)^n = cos(nθ) + i sin(nθ)", "(cos θ + i sin θ)^n = n cos θ + i n sin θ", "(cos θ + i sin θ)^n = cos θ^n + i sin θ^n", "(cos θ + i sin θ)^n = 1"],
    answer: 0,
    why: "De Moivre's theorem raises the argument by the same factor as the power. The result is cos(nθ) + i sin(nθ)."
  },
  {
    tags: ["alevel-further"],
    topic: "Proof",
    q: "An even integer is written as 2k. Which expression shows that its square is even?",
    choices: ["4k²", "2k + 1", "k²", "2k² + 1"],
    answer: 0,
    why: "Squaring 2k gives 4k². Because 4k² is divisible by 2, the square of an even integer is even."
  },
  {
    tags: ["alevel-further"],
    topic: "Complex numbers",
    q: "A complex number z satisfies z + z* = 6 and z − z* = 4i, where z* is the conjugate of z. What is z?",
    choices: ["3 + 2i", "6 + 4i", "2 + 3i", "3 + 4i"],
    answer: 0,
    why: "If z = x + yi, then z + z* = 2x = 6, so x = 3. Also z − z* = 2yi = 4i, so y = 2, and z = 3 + 2i."
  },
  {
    tags: ["waec-maths"],
    topic: "Geometry",
    q: "What is the sum of the interior angles of a quadrilateral?",
    choices: ["180°", "270°", "360°", "540°"],
    answer: 2,
    why: "A quadrilateral can be divided into two triangles. Each triangle has interior angles summing to 180°, so the quadrilateral sums to 360°."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The Saturday market opened before the sun had cleared the rooftops. Amina set her crate of mangoes on a wooden stall still damp from the night rain. Traders called prices across the narrow aisle, and the smell of fried plantain drifted from a nearby pan. A boy tugged his mother's sleeve and pointed at a row of bottled honey. Amina watched him and remembered her first morning there, when she had sold only four mangoes and walked home convinced she should stop. She wiped the crate with her scarf and turned the ripest fruit towards the crowd. By mid-morning the crate was half empty, and a teacher from the school across the road had bought a bag for the staffroom. Amina counted the coins twice, not because she doubted the customers, but because the total meant she could pay the stall fee and still take bread home. The market noise rose and fell like a tide she had finally learned to read.",
    q: "What fruit does Amina sell at her stall?",
    choices: ["Mangoes", "Plantain", "Honey", "Bread"],
    answer: 0,
    why: "Amina sets a crate of mangoes on the stall and later turns the ripest of that fruit towards the crowd. The plantain, honey and bread are connected with other people, not with her crate."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The Saturday market opened before the sun had cleared the rooftops. Amina set her crate of mangoes on a wooden stall still damp from the night rain. Traders called prices across the narrow aisle, and the smell of fried plantain drifted from a nearby pan. A boy tugged his mother's sleeve and pointed at a row of bottled honey. Amina watched him and remembered her first morning there, when she had sold only four mangoes and walked home convinced she should stop. She wiped the crate with her scarf and turned the ripest fruit towards the crowd. By mid-morning the crate was half empty, and a teacher from the school across the road had bought a bag for the staffroom. Amina counted the coins twice, not because she doubted the customers, but because the total meant she could pay the stall fee and still take bread home. The market noise rose and fell like a tide she had finally learned to read.",
    q: "How many mangoes had Amina sold on her first morning at the market?",
    choices: ["Four", "Two", "Half a crate", "None"],
    answer: 0,
    why: "The narrator recalls Amina's first morning, when she had sold only four mangoes. That small number is what made her think she should stop."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The Saturday market opened before the sun had cleared the rooftops. Amina set her crate of mangoes on a wooden stall still damp from the night rain. Traders called prices across the narrow aisle, and the smell of fried plantain drifted from a nearby pan. A boy tugged his mother's sleeve and pointed at a row of bottled honey. Amina watched him and remembered her first morning there, when she had sold only four mangoes and walked home convinced she should stop. She wiped the crate with her scarf and turned the ripest fruit towards the crowd. By mid-morning the crate was half empty, and a teacher from the school across the road had bought a bag for the staffroom. Amina counted the coins twice, not because she doubted the customers, but because the total meant she could pay the stall fee and still take bread home. The market noise rose and fell like a tide she had finally learned to read.",
    q: "Why does Amina count the coins twice?",
    choices: ["She wants to be sure she can pay the stall fee and still buy bread", "She thinks a customer has cheated her", "The teacher asked her to check the staffroom money", "She is adding the price of the honey to her takings"],
    answer: 0,
    why: "The text says she does not count the coins because she doubts the customers. She counts them because the total must cover the stall fee and still leave enough for bread."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The Saturday market opened before the sun had cleared the rooftops. Amina set her crate of mangoes on a wooden stall still damp from the night rain. Traders called prices across the narrow aisle, and the smell of fried plantain drifted from a nearby pan. A boy tugged his mother's sleeve and pointed at a row of bottled honey. Amina watched him and remembered her first morning there, when she had sold only four mangoes and walked home convinced she should stop. She wiped the crate with her scarf and turned the ripest fruit towards the crowd. By mid-morning the crate was half empty, and a teacher from the school across the road had bought a bag for the staffroom. Amina counted the coins twice, not because she doubted the customers, but because the total meant she could pay the stall fee and still take bread home. The market noise rose and fell like a tide she had finally learned to read.",
    q: "What does the simile 'rose and fell like a tide' suggest about the market noise?",
    choices: ["It has a changing rhythm that Amina can now understand", "It is caused by the sea beside the market", "It stops completely at mid-morning", "It is quieter than the rain"],
    answer: 0,
    why: "A tide regularly rises and falls, so the comparison gives the noise a pattern rather than a single volume. The phrase 'finally learned to read' shows that Amina now understands that pattern."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The Saturday market opened before the sun had cleared the rooftops. Amina set her crate of mangoes on a wooden stall still damp from the night rain. Traders called prices across the narrow aisle, and the smell of fried plantain drifted from a nearby pan. A boy tugged his mother's sleeve and pointed at a row of bottled honey. Amina watched him and remembered her first morning there, when she had sold only four mangoes and walked home convinced she should stop. She wiped the crate with her scarf and turned the ripest fruit towards the crowd. By mid-morning the crate was half empty, and a teacher from the school across the road had bought a bag for the staffroom. Amina counted the coins twice, not because she doubted the customers, but because the total meant she could pay the stall fee and still take bread home. The market noise rose and fell like a tide she had finally learned to read.",
    q: "How has Amina's attitude changed since her first morning?",
    choices: ["She is more confident and able to cope", "She has decided to give up the stall", "She distrusts every customer", "She is angry with the teacher"],
    answer: 0,
    why: "On her first morning she went home convinced she should stop, but now the crate is half empty and she can meet her costs. 'Finally learned to read' presents her as experienced rather than defeated."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "After the storm, the footpath beside the river was soft underfoot and smelled of wet leaves. Jordan carried his younger sister on his back until the mud thinned near the stone bridge. The water, usually clear enough to show pebbles, had turned the colour of tea and was moving faster than either of them liked. A branch caught against the bridge and shuddered before spinning away. Jordan stopped, not from fear exactly, but from a habit their grandmother had taught them: look twice when the river changes its voice. His sister asked whether the fish were still there. He said he thought so, though he could not prove it, and pointed to a heron standing motionless in the shallows as if the flood were an ordinary morning. They did not cross. Instead they climbed the grassy bank, counted the seconds between a distant roll of thunder and the next pale flash, and decided the long way home was the sensible one. Behind them the river kept arguing with the bridge.",
    q: "What does the river look like after the storm?",
    choices: ["The colour of tea and moving quickly", "Clear enough to show every pebble", "Frozen around the bridge", "Shallow, still and colourless"],
    answer: 0,
    why: "The water is no longer clear enough to show pebbles. It has turned the colour of tea and is moving faster than the children like."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "After the storm, the footpath beside the river was soft underfoot and smelled of wet leaves. Jordan carried his younger sister on his back until the mud thinned near the stone bridge. The water, usually clear enough to show pebbles, had turned the colour of tea and was moving faster than either of them liked. A branch caught against the bridge and shuddered before spinning away. Jordan stopped, not from fear exactly, but from a habit their grandmother had taught them: look twice when the river changes its voice. His sister asked whether the fish were still there. He said he thought so, though he could not prove it, and pointed to a heron standing motionless in the shallows as if the flood were an ordinary morning. They did not cross. Instead they climbed the grassy bank, counted the seconds between a distant roll of thunder and the next pale flash, and decided the long way home was the sensible one. Behind them the river kept arguing with the bridge.",
    q: "Which bird is standing in the shallows?",
    choices: ["A heron", "A gull", "A duck", "A kingfisher"],
    answer: 0,
    why: "Jordan points to a heron standing motionless in the shallows. No other bird is named."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "After the storm, the footpath beside the river was soft underfoot and smelled of wet leaves. Jordan carried his younger sister on his back until the mud thinned near the stone bridge. The water, usually clear enough to show pebbles, had turned the colour of tea and was moving faster than either of them liked. A branch caught against the bridge and shuddered before spinning away. Jordan stopped, not from fear exactly, but from a habit their grandmother had taught them: look twice when the river changes its voice. His sister asked whether the fish were still there. He said he thought so, though he could not prove it, and pointed to a heron standing motionless in the shallows as if the flood were an ordinary morning. They did not cross. Instead they climbed the grassy bank, counted the seconds between a distant roll of thunder and the next pale flash, and decided the long way home was the sensible one. Behind them the river kept arguing with the bridge.",
    q: "Why do the children choose the long way home?",
    choices: ["The fast river and the thunder make crossing seem unwise", "Their grandmother is waiting on the bridge", "The heron blocks the footpath", "The mud has completely disappeared"],
    answer: 0,
    why: "They refuse to cross after seeing the fast, tea-coloured water and a branch spinning away from the bridge. Counting the gap between thunder and lightning leads them to call the long way the sensible one."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "After the storm, the footpath beside the river was soft underfoot and smelled of wet leaves. Jordan carried his younger sister on his back until the mud thinned near the stone bridge. The water, usually clear enough to show pebbles, had turned the colour of tea and was moving faster than either of them liked. A branch caught against the bridge and shuddered before spinning away. Jordan stopped, not from fear exactly, but from a habit their grandmother had taught them: look twice when the river changes its voice. His sister asked whether the fish were still there. He said he thought so, though he could not prove it, and pointed to a heron standing motionless in the shallows as if the flood were an ordinary morning. They did not cross. Instead they climbed the grassy bank, counted the seconds between a distant roll of thunder and the next pale flash, and decided the long way home was the sensible one. Behind them the river kept arguing with the bridge.",
    q: "What technique is used in the clause 'the river kept arguing with the bridge'?",
    choices: ["Personification", "A statistic", "A rhyme", "A direct command"],
    answer: 0,
    why: "A river cannot literally argue, so the verb gives it a human action. That personification makes the water sound forceful and unsettled against the bridge."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "After the storm, the footpath beside the river was soft underfoot and smelled of wet leaves. Jordan carried his younger sister on his back until the mud thinned near the stone bridge. The water, usually clear enough to show pebbles, had turned the colour of tea and was moving faster than either of them liked. A branch caught against the bridge and shuddered before spinning away. Jordan stopped, not from fear exactly, but from a habit their grandmother had taught them: look twice when the river changes its voice. His sister asked whether the fish were still there. He said he thought so, though he could not prove it, and pointed to a heron standing motionless in the shallows as if the flood were an ordinary morning. They did not cross. Instead they climbed the grassy bank, counted the seconds between a distant roll of thunder and the next pale flash, and decided the long way home was the sensible one. Behind them the river kept arguing with the bridge.",
    q: "What is the effect of the short sentence 'They did not cross.'?",
    choices: ["It makes the decision sound firm and final", "It shows that the bridge has collapsed", "It introduces a new character", "It asks the reader for advice"],
    answer: 0,
    why: "The sentence is brief and contains a clear negative decision. Placed after the description of the dangerous water, it pauses the narrative and stresses that the children refuse the crossing."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The town library stayed open late on Thursdays, and the reading room held a kind of quiet that was never quite silence. Pages turned. A radiator knocked. Someone at the far table whispered an apology after a chair leg scraped the floor. Nia had come to finish a history essay, but the paragraph she needed refused to settle. She read the same sentence three times and still could not decide whether the writer was praising the invention or warning against it. Outside, rain stitched the window with thin silver lines. A librarian pushed a trolley past, pausing to straighten a book that had been left face down, its spine bent like a tired shoulder. Nia closed her notebook and watched that small act of care. It reminded her that arguments, like books, could be handled roughly or set gently back in their place. She rewrote the opening sentence, shorter this time, and felt the essay finally begin.",
    q: "On which day does the library stay open late?",
    choices: ["Thursday", "Friday", "Saturday", "Monday"],
    answer: 0,
    why: "The opening states that the town library stayed open late on Thursdays. No other day is given for the late opening."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The town library stayed open late on Thursdays, and the reading room held a kind of quiet that was never quite silence. Pages turned. A radiator knocked. Someone at the far table whispered an apology after a chair leg scraped the floor. Nia had come to finish a history essay, but the paragraph she needed refused to settle. She read the same sentence three times and still could not decide whether the writer was praising the invention or warning against it. Outside, rain stitched the window with thin silver lines. A librarian pushed a trolley past, pausing to straighten a book that had been left face down, its spine bent like a tired shoulder. Nia closed her notebook and watched that small act of care. It reminded her that arguments, like books, could be handled roughly or set gently back in their place. She rewrote the opening sentence, shorter this time, and felt the essay finally begin.",
    q: "What has Nia come to the library to finish?",
    choices: ["A history essay", "A science experiment", "A letter to the librarian", "A poem about rain"],
    answer: 0,
    why: "Nia had come to finish a history essay, and she later rewrites its opening sentence. The other tasks are not mentioned."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The town library stayed open late on Thursdays, and the reading room held a kind of quiet that was never quite silence. Pages turned. A radiator knocked. Someone at the far table whispered an apology after a chair leg scraped the floor. Nia had come to finish a history essay, but the paragraph she needed refused to settle. She read the same sentence three times and still could not decide whether the writer was praising the invention or warning against it. Outside, rain stitched the window with thin silver lines. A librarian pushed a trolley past, pausing to straighten a book that had been left face down, its spine bent like a tired shoulder. Nia closed her notebook and watched that small act of care. It reminded her that arguments, like books, could be handled roughly or set gently back in their place. She rewrote the opening sentence, shorter this time, and felt the essay finally begin.",
    q: "What does the librarian's care with the damaged book help Nia realise?",
    choices: ["Arguments can be treated roughly or handled with care", "The library is about to close", "History essays should copy another writer", "Rain has damaged her notebook"],
    answer: 0,
    why: "Nia watches the librarian straighten a book left face down. She connects that care with arguments, which can also be handled roughly or set gently back in place."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The town library stayed open late on Thursdays, and the reading room held a kind of quiet that was never quite silence. Pages turned. A radiator knocked. Someone at the far table whispered an apology after a chair leg scraped the floor. Nia had come to finish a history essay, but the paragraph she needed refused to settle. She read the same sentence three times and still could not decide whether the writer was praising the invention or warning against it. Outside, rain stitched the window with thin silver lines. A librarian pushed a trolley past, pausing to straighten a book that had been left face down, its spine bent like a tired shoulder. Nia closed her notebook and watched that small act of care. It reminded her that arguments, like books, could be handled roughly or set gently back in their place. She rewrote the opening sentence, shorter this time, and felt the essay finally begin.",
    q: "What does the metaphor 'rain stitched the window' emphasise?",
    choices: ["Thin lines of rain crossing the glass like thread", "The sound of the radiator", "A person sewing inside the library", "The brightness of the sun"],
    answer: 0,
    why: "Stitching is the action of thread making lines, so the metaphor turns the rain into silver lines on the window. It describes the look of the rain rather than a literal needle."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The town library stayed open late on Thursdays, and the reading room held a kind of quiet that was never quite silence. Pages turned. A radiator knocked. Someone at the far table whispered an apology after a chair leg scraped the floor. Nia had come to finish a history essay, but the paragraph she needed refused to settle. She read the same sentence three times and still could not decide whether the writer was praising the invention or warning against it. Outside, rain stitched the window with thin silver lines. A librarian pushed a trolley past, pausing to straighten a book that had been left face down, its spine bent like a tired shoulder. Nia closed her notebook and watched that small act of care. It reminded her that arguments, like books, could be handled roughly or set gently back in their place. She rewrote the opening sentence, shorter this time, and felt the essay finally begin.",
    q: "What tone does the ending of the library passage create?",
    choices: ["Quiet determination after a delay", "Anger at the librarian", "Panic about the storm", "Comedy about a broken chair"],
    answer: 0,
    why: "Nia has been stuck, reading one sentence three times, but she then rewrites a shorter opening and feels the essay begin. The ending is calm and hopeful rather than angry or comic."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The coach left the depot while the streetlights were still brighter than the sky. Most passengers slept, heads tipped against cold glass, but Seyi stayed awake and watched the town loosen into fields. A flask of sweet tea warmed his hands. He was travelling to sit an interview for a workshop apprenticeship, and he had polished his shoes twice the night before, as if shine could answer questions he had not yet heard. At a junction the driver slowed for a herd of goats. Nobody complained. The delay gave Seyi time to rehearse his first sentence, then to abandon it because it sounded like someone else. He thought of his uncle's workshop, where the radio was always too loud and the floor smelled of oil and orange peel. Wanting that life and fearing he might not be ready sat side by side in him, neither winning. When the city finally appeared, he stood before the coach had fully stopped, then sat again, laughing quietly at his own impatience.",
    q: "Why is Seyi travelling on the coach?",
    choices: ["To attend an interview for a workshop apprenticeship", "To buy a herd of goats", "To visit the town library", "To repair the coach depot"],
    answer: 0,
    why: "The passage states that Seyi was travelling to sit an interview for a workshop apprenticeship. The goats only delay the coach, and the workshop he remembers belongs to his uncle."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The coach left the depot while the streetlights were still brighter than the sky. Most passengers slept, heads tipped against cold glass, but Seyi stayed awake and watched the town loosen into fields. A flask of sweet tea warmed his hands. He was travelling to sit an interview for a workshop apprenticeship, and he had polished his shoes twice the night before, as if shine could answer questions he had not yet heard. At a junction the driver slowed for a herd of goats. Nobody complained. The delay gave Seyi time to rehearse his first sentence, then to abandon it because it sounded like someone else. He thought of his uncle's workshop, where the radio was always too loud and the floor smelled of oil and orange peel. Wanting that life and fearing he might not be ready sat side by side in him, neither winning. When the city finally appeared, he stood before the coach had fully stopped, then sat again, laughing quietly at his own impatience.",
    q: "What causes the driver to slow down at the junction?",
    choices: ["A herd of goats", "A fallen tree", "A police check", "A flat tyre"],
    answer: 0,
    why: "At a junction the driver slowed for a herd of goats. The passengers do not complain about that delay."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The coach left the depot while the streetlights were still brighter than the sky. Most passengers slept, heads tipped against cold glass, but Seyi stayed awake and watched the town loosen into fields. A flask of sweet tea warmed his hands. He was travelling to sit an interview for a workshop apprenticeship, and he had polished his shoes twice the night before, as if shine could answer questions he had not yet heard. At a junction the driver slowed for a herd of goats. Nobody complained. The delay gave Seyi time to rehearse his first sentence, then to abandon it because it sounded like someone else. He thought of his uncle's workshop, where the radio was always too loud and the floor smelled of oil and orange peel. Wanting that life and fearing he might not be ready sat side by side in him, neither winning. When the city finally appeared, he stood before the coach had fully stopped, then sat again, laughing quietly at his own impatience.",
    q: "What does polishing his shoes twice suggest about Seyi?",
    choices: ["He is anxious to make a good impression", "He works as a shoe cleaner", "He has already been offered the job", "He is uninterested in the interview"],
    answer: 0,
    why: "Seyi polishes his shoes twice the night before an interview, as if their shine could help him face unknown questions. The extra care suggests nerves and a wish to present himself well."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The coach left the depot while the streetlights were still brighter than the sky. Most passengers slept, heads tipped against cold glass, but Seyi stayed awake and watched the town loosen into fields. A flask of sweet tea warmed his hands. He was travelling to sit an interview for a workshop apprenticeship, and he had polished his shoes twice the night before, as if shine could answer questions he had not yet heard. At a junction the driver slowed for a herd of goats. Nobody complained. The delay gave Seyi time to rehearse his first sentence, then to abandon it because it sounded like someone else. He thought of his uncle's workshop, where the radio was always too loud and the floor smelled of oil and orange peel. Wanting that life and fearing he might not be ready sat side by side in him, neither winning. When the city finally appeared, he stood before the coach had fully stopped, then sat again, laughing quietly at his own impatience.",
    q: "What does the verb 'loosen' suggest in 'watched the town loosen into fields'?",
    choices: ["The buildings gradually give way to open land", "The coach brakes are failing", "Seyi unties his shoes", "The passengers leave their seats"],
    answer: 0,
    why: "Loosen means something tight becoming less tight. Applied to the town, it suggests streets and buildings gradually opening into fields as the coach travels outward."
  },
  {
    tags: ["gcse-english", "upper-english"],
    topic: "Comprehension",
    passage: "The coach left the depot while the streetlights were still brighter than the sky. Most passengers slept, heads tipped against cold glass, but Seyi stayed awake and watched the town loosen into fields. A flask of sweet tea warmed his hands. He was travelling to sit an interview for a workshop apprenticeship, and he had polished his shoes twice the night before, as if shine could answer questions he had not yet heard. At a junction the driver slowed for a herd of goats. Nobody complained. The delay gave Seyi time to rehearse his first sentence, then to abandon it because it sounded like someone else. He thought of his uncle's workshop, where the radio was always too loud and the floor smelled of oil and orange peel. Wanting that life and fearing he might not be ready sat side by side in him, neither winning. When the city finally appeared, he stood before the coach had fully stopped, then sat again, laughing quietly at his own impatience.",
    q: "What does Seyi standing up too early, then sitting again, reveal?",
    choices: ["He is impatient but able to laugh at himself", "He has missed the depot", "He is angry with the driver", "He has decided not to attend the interview"],
    answer: 0,
    why: "He stands before the coach has fully stopped and then sits again, laughing quietly at his own impatience. The action shows eagerness together with self-awareness, not refusal or anger."
  },
  {
    tags: ["gcse-english", "upper-english", "waec-eng"],
    topic: "Punctuation",
    q: "Which sentence uses the apostrophe correctly?",
    choices: ["The children's coats were on the pegs.", "The childrens' coats were on the pegs.", "The childrens coats were on the pegs.", "The children's coat's were on the pegs."],
    answer: 0,
    why: "Children is already a plural, so the possessive is formed with an apostrophe and then s. Children's shows that the coats belong to the children."
  },
  {
    tags: ["gcse-english", "upper-english", "waec-eng"],
    topic: "Punctuation",
    q: "Which sentence uses its or it's correctly?",
    choices: ["The cat licked its paw.", "The cat licked it's paw.", "The cat licked its' paw.", "The cat licked its paw's."],
    answer: 0,
    why: "Its is the possessive form and needs no apostrophe. It's means it is, so 'licked it's paw' would wrongly read as 'licked it is paw'."
  },
  {
    tags: ["gcse-english", "upper-english", "waec-eng"],
    topic: "Punctuation",
    q: "Which sentence is correctly punctuated?",
    choices: ["The bus was late, so we walked.", "The bus was late, we walked.", "The bus, was late so we walked.", "The bus was late so, we walked."],
    answer: 0,
    why: "Two independent clauses can be joined by a comma and a coordinating conjunction such as so. A comma alone, as in 'The bus was late, we walked', is a comma splice."
  },
  {
    tags: ["gcse-english", "upper-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence has correct subject-verb agreement?",
    choices: ["The box of apples is heavy.", "The box of apples are heavy.", "The box of apples were heavy.", "The box of apples have been heavy."],
    answer: 0,
    why: "The subject is the singular noun box, not the plural noun apples in the prepositional phrase. A singular subject takes is."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which of these is a complete sentence?",
    choices: ["The rain stopped before noon.", "Because the rain stopped.", "Stopping before noon.", "After the heavy rain."],
    answer: 0,
    why: "A complete sentence needs a subject and a finite verb and must not be left depending on a missing main clause. 'The rain stopped before noon' can stand alone, whereas the others are fragments."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence uses there, their and they're correctly?",
    choices: ["They're leaving their books over there.", "Their leaving there books over they're.", "There leaving their books over their.", "They're leaving there books over their."],
    answer: 0,
    why: "They're means they are, their shows possession, and there refers to a place. Only the first sentence gives each word its proper job."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence is correct?",
    choices: ["Each of the students has a textbook.", "Each of the students have a textbook.", "Each of the students are having a textbook.", "Each of the students were a textbook."],
    answer: 0,
    why: "Each is a singular pronoun, even when it is followed by a plural noun. The verb must be the singular has."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence uses the correct pronoun?",
    choices: ["Between you and me, the plan can wait.", "Between you and I, the plan can wait.", "Between you and myself, the plan can wait until ourselves.", "Between we, the plan can wait."],
    answer: 0,
    why: "Between is a preposition, so it takes the object pronoun me. 'Between you and I' uses a subject pronoun where an object is required."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence uses British spelling of the verb correctly?",
    choices: ["You should practise the piece every day.", "You should practice the piece every day.", "You should practise daily the piece every.", "You should practised the piece every day."],
    answer: 0,
    why: "In British English, practise is the verb and practice is the noun. The sentence needs the verb, so practise is the correct spelling."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence correctly shows that the lost bag belongs to the woman?",
    choices: ["The woman whose bag was lost spoke to the clerk.", "The woman who's bag was lost spoke to the clerk.", "The woman which bag was lost spoke to the clerk.", "The woman who bag was lost spoke to the clerk."],
    answer: 0,
    why: "Whose is the possessive form used for people. Who's means who is, so it cannot show that the bag belongs to the woman."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Grammar",
    q: "Which sentence has the correct verb after neither?",
    choices: ["Neither of the answers is correct.", "Neither of the answers are correct.", "Neither of the answers were correct today only.", "Neither of the answers have correct."],
    answer: 0,
    why: "Neither of, followed by a plural noun, is treated as singular in this standard agreement pattern. The matching verb is is, not are."
  },
  {
    tags: ["gcse-english", "waec-eng"],
    topic: "Punctuation",
    q: "Which sentence shows that the bowls belong to more than one dog?",
    choices: ["The dogs' bowls were empty.", "The dog's bowls were empty.", "The dogs bowls were empty.", "The dog's bowl's were empty."],
    answer: 0,
    why: "A plural noun ending in s takes an apostrophe after the s to show possession. Dogs' means the bowls belong to more than one dog, while dog's would refer to one dog."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "In the invented sentence 'The clock chewed through the silence', what technique is used?",
    choices: ["Metaphor", "Simile", "Alliteration only", "A rhetorical question"],
    answer: 0,
    why: "The clock is described as chewing, a direct comparison that does not use like or as. That makes the image a metaphor for time slowly wearing away the quiet."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What sound technique is most noticeable in 'Silver fish flashed and flickered in the shallows'?",
    choices: ["Alliteration", "Rhyme", "Onomatopoeia of a bell", "A list of numbers"],
    answer: 0,
    why: "The words flashed and flickered, and the earlier fish, repeat the f sound at the starts of words. That repetition is alliteration."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What is the effect of the invented lines 'She waited. She watched. She did not blink.'?",
    choices: ["The short sentences build tension and focus", "They show a cheerful conversation", "They form a question to the reader", "They compare her to a clock"],
    answer: 0,
    why: "Each action is placed in its own brief sentence, slowing the moment and making every action feel deliberate. The pattern creates suspense rather than chat or comparison."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What technique is used in the invented sentence 'Could anyone ignore a cry like that?'?",
    choices: ["A rhetorical question", "A simile about weather", "Personification of a crowd", "A statistical claim"],
    answer: 0,
    why: "The sentence asks a question but does not expect a factual reply from a character. It is rhetorical, pressing the reader to agree that the cry would be impossible to ignore."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "In the sentence 'He moved as quietly as a shadow', which technique is used?",
    choices: ["Simile", "Metaphor without a comparing word", "Hyperbole about size", "Irony"],
    answer: 0,
    why: "The word as explicitly compares his movement with a shadow. A comparison using as or like is a simile."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What technique is used in 'The wind whispered through the grass'?",
    choices: ["Personification", "A simile using like", "Alliteration of the letter b", "A command"],
    answer: 0,
    why: "Whispering is a human action given to the wind. Giving a non-human thing a human behaviour is personification."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "In the invented line 'Bang! The door slammed behind her.', what does 'Bang!' mainly add?",
    choices: ["The sudden sound of the door", "A character's full name", "A rhyme with slammed", "A question about the door"],
    answer: 0,
    why: "Bang imitates a noise, so it is onomatopoeia, and the exclamation mark makes that noise feel abrupt. It puts the sound of the slam before the explanation."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What is the effect of the three adjectives in 'It was a cold, grey, endless afternoon'?",
    choices: ["They accumulate to make the mood feel heavy", "They prove the exact temperature", "They address the reader directly", "They create a rhyme scheme"],
    answer: 0,
    why: "Cold, grey and endless pile up similar bleak qualities before the noun. The list slows the sentence and makes the afternoon seem dreary and prolonged."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "In 'Although the path was steep, they kept climbing', what does the opening clause do?",
    choices: ["It states the difficulty before the determination", "It gives a command to the climbers", "It compares the path to a person", "It ends the paragraph as a fragment"],
    answer: 0,
    why: "Although introduces a subordinate clause that concedes how hard the path is. The main clause then contrasts that difficulty with the fact that they continued."
  },
  {
    tags: ["gcse-english"],
    topic: "Writer's method",
    q: "What is the effect of the conjunction in 'The room was tiny, yet it felt full of plans'?",
    choices: ["Yet signals a contrast between size and feeling", "Yet shows that the two clauses mean the same thing", "Yet turns the sentence into a question", "Yet is a simile"],
    answer: 0,
    why: "Yet joins two independent clauses whose ideas pull in opposite directions. The room's small size is set against the sense that it is full of plans."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "Why had the footbridge been closed?",
    choices: ["For repairs", "Because of bicycles", "For a poetry lesson", "Because the clinic had moved"],
    answer: 0,
    why: "The passage opens by saying the footbridge over the canal had been closed for repairs. That closure is why the crowd uses the narrower path."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "Where was Bola's mother waiting?",
    choices: ["At the market", "At the clinic", "On the footbridge", "In the classroom"],
    answer: 1,
    why: "Bola does not stop for oranges because their mother was waiting at the clinic. The appointment slip in her pocket supports that destination."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "What did the teacher ask Bola?",
    choices: ["Whether she had bought oranges", "Whether she had closed the bridge", "Whether she had finished the poem", "Whether her brother was crying"],
    answer: 2,
    why: "Halfway along the path a teacher asks whether Bola had finished the poem she had started in class. Bola says she had, although the last line still felt unfinished."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "What does Bola's reply at the clinic gate suggest about bravery?",
    choices: ["Bravery means never showing any feeling", "Bravery can include crying and still going on", "Bravery is only for adults", "Bravery means turning back"],
    answer: 1,
    why: "Her brother asks if being brave means not crying, and Bola says brave people can cry and still go in. She treats courage as continuing despite emotion, not as hiding it."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "What does the verb spilled suggest about the crowd?",
    choices: ["It moved in a sudden overflowing way onto the path", "It fell into the canal", "It was selling water", "It walked back across the bridge"],
    answer: 0,
    why: "To spill is to overflow from one place into another. The crowd leaves the closed bridge and pours onto the narrower path."
  },
  {
    tags: ["waec-eng"],
    topic: "Comprehension",
    passage: "The footbridge over the canal had been closed for repairs, so the morning crowd spilled onto the narrower path beside the water. Bola held her little brother's hand and kept him away from the bicycles. A woman selling oranges called out a price, then lowered it when she saw the boy's hopeful look. Bola smiled but did not stop; their mother was waiting at the clinic and the appointment slip was folded in Bola's pocket. Halfway along the path they met a teacher from school, who asked whether Bola had finished the poem she had started in class. Bola said she had, though the last line still felt unfinished. The teacher nodded as if that answer were common and wise. At the clinic gate the brother asked if being brave meant not crying. Bola thought of the unfinished line and said that brave people could cry and still go in. They did.",
    q: "What was folded in Bola's pocket?",
    choices: ["A poem", "An orange", "The appointment slip", "A bicycle key"],
    answer: 2,
    why: "The narrator says the appointment slip was folded in Bola's pocket. That detail explains why she will not stop on the way to the clinic."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to reluctant?",
    choices: ["Excited", "Unwilling", "Wealthy", "Sudden"],
    answer: 1,
    why: "A reluctant person holds back and does not want to act. Unwilling is the closest meaning."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to scarce?",
    choices: ["Rare", "Narrow", "Abundant", "Hidden"],
    answer: 2,
    why: "Scarce means there is very little of something. Abundant means there is plenty, so it is the opposite."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: She insisted ___ seeing the manager.",
    choices: ["on", "to", "for", "at"],
    answer: 0,
    why: "The verb insist is followed by the preposition on before an -ing form. The standard pattern is insisted on seeing."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: Ada is good ___ drawing.",
    choices: ["in", "on", "with", "at"],
    answer: 3,
    why: "When good describes a skill, English uses good at. Ada is good at drawing."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: This cloth is different ___ that one.",
    choices: ["than", "from", "with", "of"],
    answer: 1,
    why: "The accepted comparative pattern taught for this adjective is different from. The cloth is different from that one."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: He has lived here ___ 2019.",
    choices: ["for", "during", "since", "by"],
    answer: 2,
    why: "Since is used with a point in time when an action still continues. 2019 is a starting point, so the sentence needs since, not for."
  },
  {
    tags: ["waec-eng"],
    topic: "Register",
    q: "Which sentence is the most suitable opening of a formal letter of request?",
    choices: ["I should be grateful if you would send the form.", "Send the form when you can.", "Please get the form to me.", "Can you sort the form out?"],
    answer: 0,
    why: "A formal request uses a polite, impersonal structure such as I should be grateful if you would. The other sentences are understandable but more casual."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to cautious?",
    choices: ["Careless", "Careful", "Loud", "Late"],
    answer: 1,
    why: "A cautious person avoids unnecessary risk and pays attention. Careful is the nearest meaning."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to temporary?",
    choices: ["Brief", "Modern", "Partial", "Permanent"],
    answer: 3,
    why: "Temporary means lasting only for a limited time. Permanent means intended to last, so it is the opposite."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The news ___ surprising.",
    choices: ["is", "are", "were being many", "have"],
    answer: 0,
    why: "News is an uncountable noun and takes a singular verb. The correct completion is The news is surprising."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: If I ___ the coach, I would listen.",
    choices: ["am", "be", "were", "had be"],
    answer: 2,
    why: "This is a hypothetical condition about the present, so the verb uses the subjunctive form were. If I were the coach introduces a situation that is not real."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: He was accused ___ cheating.",
    choices: ["for", "of", "with", "to"],
    answer: 1,
    why: "The verb accuse takes the preposition of. The established pattern is accused of cheating."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: We are interested ___ the results.",
    choices: ["in", "on", "at", "for"],
    answer: 0,
    why: "Interested is followed by in when it introduces the thing that attracts attention. The sentence is interested in the results."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which phrase is nearest in meaning to fragile?",
    choices: ["Very loud", "Recently built", "Extremely heavy", "Easily broken"],
    answer: 3,
    why: "Fragile describes something that can be damaged by a small force. Easily broken captures that meaning."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to generous?",
    choices: ["Kind", "Wealthy", "Stingy", "Polite"],
    answer: 2,
    why: "A generous person is willing to give. Stingy means unwilling to give, so it is the opposite."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Choose the option that best completes the sentence: A ___ of lions rested under the tree.",
    choices: ["Flock", "Pride", "Swarm", "Herd"],
    answer: 1,
    why: "Collective nouns are conventional, and the group word for lions is pride. Flock, swarm and herd belong to other animals."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The speaker was so quiet that we could ___ hear her.",
    choices: ["hardly", "hard", "harder", "hardest"],
    answer: 0,
    why: "Hardly means almost not at all and fits before the verb hear. Hard would describe effort, not the near absence of sound."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: No sooner had the bell rung ___ the pupils stood up.",
    choices: ["when", "then", "than", "that"],
    answer: 2,
    why: "The correlative pair is no sooner ... than. Than correctly introduces what happened immediately afterwards."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The farmer ___ crops failed asked for advice.",
    choices: ["who's", "who", "which", "whose"],
    answer: 3,
    why: "Whose shows possession and links the farmer to the crops. Who's would mean who is, which does not fit this sentence."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which phrase is nearest in meaning to meticulous?",
    choices: ["Very careful about details", "Carelessly fast", "Unusually tall", "Quietly angry"],
    answer: 0,
    why: "Meticulous describes close attention to small details. Very careful about details is the nearest phrase."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to victory?",
    choices: ["Success", "Defeat", "Prize", "Honour"],
    answer: 1,
    why: "Victory means winning a contest or struggle. Defeat means losing it, so the two words are opposites."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: She prefers tea ___ coffee.",
    choices: ["than", "from", "to", "against"],
    answer: 2,
    why: "The verb prefer uses to before the rejected choice. She prefers tea to coffee."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: He is capable ___ improving.",
    choices: ["to", "of", "for", "in"],
    answer: 1,
    why: "Capable is followed by of and then a noun or an -ing form. The correct pattern is capable of improving."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: ___ the heavy rain, the match continued.",
    choices: ["Despite", "Although", "Unless", "Because"],
    answer: 0,
    why: "Despite is followed by a noun phrase such as the heavy rain. Although would need a clause, for example Although the rain was heavy."
  },
  {
    tags: ["waec-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to brief?",
    choices: ["Late", "Angry", "Wide", "Short"],
    answer: 3,
    why: "Brief describes something that does not last long or is not lengthy. Short is the nearest meaning."
  },
  {
    tags: ["waec-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: We look forward ___ your reply.",
    choices: ["for", "on", "to", "at"],
    answer: 2,
    why: "The fixed expression is look forward to, even when the next word is a noun. The letter ending is look forward to your reply."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "What did Tunde and Hauwa display at the exhibition?",
    choices: ["A model of a simple water filter", "A painted map of the school", "A cardboard boat", "A bottle of boiled water"],
    answer: 0,
    why: "Tunde arranges his model of a simple water filter on a table. The rest of the passage discusses what that filter can and cannot do."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "Why did Tunde move the model twice?",
    choices: ["The table was too small", "A shadow from the window fell across the label", "Hauwa asked him to hide it", "The judges told him to move it"],
    answer: 1,
    why: "He moved the model because the light from the window kept throwing a shadow across the label. The move is about making the label readable."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "Which change did Hauwa make to the explanation?",
    choices: ["She removed the label", "She replaced clear with clean", "She changed clean to clearer", "She deleted the mention of sand"],
    answer: 2,
    why: "Hauwa changed one word from clean to clearer. She argues that an honest claim is stronger than a grand one."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "What limit of the filter did the partners admit?",
    choices: ["It could not stand on the table", "It removed germs but not sand", "It could remove sand and leaves but could not kill germs", "It worked only at night"],
    answer: 2,
    why: "Tunde explains that the filter could remove sand and leaves but could not kill germs. Hauwa adds that boiling would still be needed."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "Why were the judges more interested in the partners' answer than in the cardboard?",
    choices: ["The model had fallen over", "The careful honesty about a limit was more impressive", "They preferred boiled water to filters", "They could not see the label"],
    answer: 1,
    why: "The judges ask fewer questions about the cardboard and more about the careful answer. Tunde concludes that admitting the limit mattered more than the model itself."
  },
  {
    tags: ["jamb-eng"],
    topic: "Comprehension",
    passage: "On the evening before the school exhibition, the hall smelled of fresh paint and cut cardboard. Tunde arranged his model of a simple water filter on a table near the door, then moved it twice because the light from the window kept throwing a shadow across the label. His partner, Hauwa, checked the written explanation and changed one word from clean to clearer, saying that honest claims were stronger than grand ones. A younger pupil stopped to ask whether the filter could make any dirty water safe. Tunde started to say yes, then paused and explained that it could remove sand and leaves but could not kill germs. Hauwa added that boiling would still be needed. The pupil nodded, more interested than disappointed. When the judges arrived, they asked fewer questions about the cardboard and more about that careful answer. Tunde realised the best part of the project was not the model itself but the limit they had been willing to admit.",
    q: "What tone does Tunde's final realisation give the passage?",
    choices: ["Thoughtful and honest", "Angry and bitter", "Mocking towards Hauwa", "Frightened of the judges"],
    answer: 0,
    why: "Tunde values the limit they were willing to admit, which matches Hauwa's preference for honest claims. The ending is reflective rather than angry or mocking."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does the idiom once in a blue moon mean?",
    choices: ["Very rarely", "Every evening", "During a storm", "At sunrise"],
    answer: 0,
    why: "Once in a blue moon refers to something that happens only on a rare occasion. It means very rarely."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does the idiom spill the beans mean?",
    choices: ["Cook a meal", "Waste money", "Reveal a secret", "Plant a crop"],
    answer: 2,
    why: "Spill the beans means to tell something that was supposed to be kept secret. It is about revealing information, not about food."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "If someone is under the weather, how does that person feel?",
    choices: ["Extremely wealthy", "Slightly unwell", "Ready to travel", "Very hungry"],
    answer: 1,
    why: "Under the weather is an idiom for feeling ill, usually mildly. It does not describe the actual weather."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does break the ice mean in a conversation?",
    choices: ["End a friendship", "Freeze a drink", "Interrupt rudely", "Make the first contact feel easier"],
    answer: 3,
    why: "To break the ice is to say or do something that reduces awkwardness when people meet. It helps a conversation start more comfortably."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does hit the nail on the head mean?",
    choices: ["Describe something exactly", "Make a loud noise", "Miss the point", "Start a building job"],
    answer: 0,
    why: "If a remark hits the nail on the head, it states the point precisely. The idiom praises accuracy, not a literal hammer blow."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "If a task is a piece of cake, what is it?",
    choices: ["Very expensive", "Very easy", "Very secret", "Very late"],
    answer: 1,
    why: "A piece of cake means a task that requires little effort. It describes something very easy."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does cost an arm and a leg mean?",
    choices: ["Cause an injury", "Take one day", "Be very expensive", "Be unlawful"],
    answer: 2,
    why: "If something costs an arm and a leg, its price is extremely high. The idiom means very expensive."
  },
  {
    tags: ["jamb-eng"],
    topic: "Idiom",
    q: "What does burn the midnight oil mean?",
    choices: ["Waste fuel", "Cook at night", "Sleep early", "Work late into the night"],
    answer: 3,
    why: "Burning the midnight oil refers to staying up late in order to keep working or studying. It means working long after dark."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to commence?",
    choices: ["Finish", "Begin", "Borrow", "Hide"],
    answer: 1,
    why: "Commence is a formal verb meaning to start. Begin is its nearest meaning."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to ancient?",
    choices: ["Modern", "Old", "Historic", "Distant"],
    answer: 0,
    why: "Ancient means belonging to the distant past. Modern means belonging to the present time, so it is the opposite."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to expand?",
    choices: ["Grow", "Stretch", "Widen", "Contract"],
    answer: 3,
    why: "Expand means to become larger. Contract means to become smaller, so the words are opposites."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: She apologised ___ arriving late.",
    choices: ["on", "to", "for", "at"],
    answer: 2,
    why: "Apologise takes the preposition for before the thing being regretted. She apologised for arriving late."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The teacher congratulated her ___ the award.",
    choices: ["for", "on", "to", "with"],
    answer: 1,
    why: "The verb congratulate is followed by on when the cause is stated. The teacher congratulated her on the award."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: He has been working ___ three hours.",
    choices: ["for", "since", "on", "by"],
    answer: 0,
    why: "For is used with a period of time, and three hours is a duration. Since would need a starting point rather than a length of time."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: Neither the coach nor the players ___ ready.",
    choices: ["is", "was", "were", "be"],
    answer: 2,
    why: "With neither ... nor, the verb agrees with the subject nearer to it. Players is plural, so the verb is were."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: One of the boys ___ absent.",
    choices: ["are", "is", "were", "have"],
    answer: 1,
    why: "The subject is one, which is singular, even though boys is plural. The correct verb is is."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which phrase is nearest in meaning to diligent?",
    choices: ["Hard-working", "Easily tired", "Very noisy", "Carelessly late"],
    answer: 0,
    why: "Diligent describes steady, careful effort. Hard-working is the nearest phrase."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to transparent?",
    choices: ["Clear", "Bright", "Shiny", "Opaque"],
    answer: 3,
    why: "Transparent means light can pass through and objects can be seen. Opaque means light does not pass through, so it is the opposite."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: She is married ___ a doctor.",
    choices: ["with", "by", "to", "for"],
    answer: 2,
    why: "The adjective married uses the preposition to before the partner. She is married to a doctor."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: In the report, the patient died ___ malaria.",
    choices: ["off", "of", "by", "with"],
    answer: 1,
    why: "Standard usage for a disease as the cause of death is died of. The sentence is died of malaria."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which phrase is nearest in meaning to obsolete?",
    choices: ["No longer in use", "Freshly invented", "Very expensive", "Carefully hidden"],
    answer: 0,
    why: "Obsolete describes something outdated that has been replaced. No longer in use is the nearest meaning."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to artificial?",
    choices: ["Plastic", "Manufactured", "Natural", "Decorative"],
    answer: 2,
    why: "Artificial means made by people rather than occurring in nature. Natural is therefore its opposite."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The principal, together with the teachers, ___ arrived.",
    choices: ["have", "has", "were", "are"],
    answer: 1,
    why: "The grammatical subject is the singular noun principal. The phrase together with the teachers does not turn that subject into a plural, so the verb is has."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: Not only the girls but also their brother ___ waiting.",
    choices: ["are", "were", "have", "was"],
    answer: 3,
    why: "In the pattern not only ... but also, the verb agrees with the nearer subject. Brother is singular, so the verb is was."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to vague?",
    choices: ["Unclear", "Exact", "Loud", "Final"],
    answer: 0,
    why: "Vague describes an idea or statement that lacks precision. Unclear is the nearest meaning."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to borrow?",
    choices: ["Take", "Receive", "Lend", "Owe"],
    answer: 2,
    why: "To borrow is to take something with the intention of returning it. To lend is to give it temporarily, so the verbs are opposites."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: I would rather you ___ now.",
    choices: ["leave", "left", "leaving", "had leave"],
    answer: 1,
    why: "After would rather, a preference about someone else's present action uses a past-tense verb. The accepted form is I would rather you left now."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: Are you familiar ___ the rules?",
    choices: ["to", "on", "for", "with"],
    answer: 3,
    why: "Familiar takes the preposition with before the thing that is known. The question is familiar with the rules."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to adequate?",
    choices: ["Sufficient", "Tiny", "Perfect in every detail", "Illegal"],
    answer: 0,
    why: "Adequate means enough for a purpose, not necessarily excellent. Sufficient is the nearest meaning."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to include?",
    choices: ["Add", "Contain", "Exclude", "Invite"],
    answer: 2,
    why: "Include means to have something as part of a whole. Exclude means to leave it out, so the words are opposites."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: Had I known, I ___ have called.",
    choices: ["will", "would", "can", "had"],
    answer: 1,
    why: "Had I known is an inverted third conditional about the past. The matching result clause uses would have called."
  },
  {
    tags: ["jamb-eng"],
    topic: "Register",
    q: "Which sentence best suits a formal school report?",
    choices: ["The results indicate a small decline.", "The results are kind of down.", "Stuff got worse this term.", "Numbers crashed, honestly."],
    answer: 0,
    why: "A formal report uses precise, neutral wording such as indicate a small decline. The other sentences use casual speech."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is nearest in meaning to abundant?",
    choices: ["Scarce", "Empty", "Plentiful", "Narrow"],
    answer: 2,
    why: "Abundant describes a large supply of something. Plentiful is the nearest meaning."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Choose the option that best completes the sentence: A ___ of sheep blocked the path.",
    choices: ["Pride", "Flock", "Swarm", "Pack"],
    answer: 1,
    why: "The collective noun for a group of sheep is flock. Pride is used for lions, and swarm is used for insects."
  },
  {
    tags: ["jamb-eng"],
    topic: "Grammar",
    q: "Choose the option that best completes the sentence: The travellers collected ___ tickets.",
    choices: ["their", "there", "they're", "its"],
    answer: 0,
    why: "Their is the possessive pronoun matching the plural noun travellers. There refers to a place, and they're means they are."
  },
  {
    tags: ["jamb-eng"],
    topic: "Lexis",
    q: "Which word is opposite in meaning to arrival?",
    choices: ["Entrance", "Journey", "Welcome", "Departure"],
    answer: 3,
    why: "Arrival is the act of reaching a place. Departure is the act of leaving, so the two are opposites."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Which cell structure contains the chromosomes of an animal cell?",
    choices: ["Nucleus", "Ribosome", "Cell membrane", "Cytoplasm"],
    answer: 0,
    why: "Chromosomes are made of DNA and protein and are held in the nucleus of a eukaryotic cell. Ribosomes assemble proteins and do not store the cell's chromosomes."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "In which organelle does most aerobic respiration take place?",
    choices: ["Chloroplast", "Mitochondrion", "Nucleus", "Vacuole"],
    answer: 1,
    why: "Mitochondria are the site of the later, oxygen-using stages of respiration that release energy. Chloroplasts carry out photosynthesis, not aerobic respiration."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Which structure is the site of protein synthesis?",
    choices: ["Ribosome", "Cell wall", "Vacuole", "Chromosome"],
    answer: 0,
    why: "Ribosomes assemble amino acids into polypeptide chains. That assembly is protein synthesis."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "What is the main role of the cell membrane?",
    choices: ["It makes glucose by photosynthesis", "It stores the chromosomes", "It controls which substances enter and leave the cell", "It produces digestive enzymes for the gut"],
    answer: 2,
    why: "The cell membrane is partially permeable and regulates movement into and out of the cytoplasm. Photosynthesis and chromosome storage happen in other structures."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Which feature is found in a typical leaf cell but not in an animal cell?",
    choices: ["A cellulose cell wall", "A cell membrane", "Cytoplasm", "A nucleus"],
    answer: 0,
    why: "Plant cells are surrounded by a cellulose cell wall that supports the cell. Animal cells have a membrane, cytoplasm and a nucleus, but no cellulose wall."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "In which organelle does photosynthesis take place?",
    choices: ["Mitochondrion", "Ribosome", "Chloroplast", "Nucleus"],
    answer: 2,
    why: "Chloroplasts contain chlorophyll and the enzymes of photosynthesis. They absorb light energy and use it to make glucose."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Which statement best describes osmosis?",
    choices: ["Net movement of water from a dilute solution to a more concentrated solution through a partially permeable membrane", "Movement of any particles using energy from respiration", "Movement of glucose against a concentration gradient", "Equal movement of starch through a cell wall only"],
    answer: 0,
    why: "Osmosis is a special case of diffusion that applies to water. Water moves down its water-potential gradient across a partially permeable membrane, from the more dilute side to the more concentrated side."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Which statement best describes diffusion?",
    choices: ["Net movement of particles from a higher concentration to a lower concentration", "Movement of water only, using ATP", "Movement of particles only against the concentration gradient", "Division of a nucleus into two"],
    answer: 0,
    why: "Diffusion is the spreading of particles by random movement, with a net shift from where they are more concentrated to where they are less concentrated. It does not require respiration energy."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "Why does active transport require energy from respiration?",
    choices: ["It moves substances against a concentration gradient", "It only moves water downhill", "It is another name for diffusion", "It occurs only in dead cells"],
    answer: 0,
    why: "Active transport uses carrier proteins to move substances from a lower concentration to a higher one. That uphill movement needs energy supplied by respiration."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What are enzymes?",
    choices: ["Biological catalysts made of protein", "A type of carbohydrate stored in the liver", "Red blood cells that carry oxygen", "Hormones that always raise blood glucose"],
    answer: 0,
    why: "Enzymes are proteins that speed up specific chemical reactions in living organisms. They are catalysts because they are not used up by the reaction."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "Why does a very high temperature stop an enzyme-controlled reaction?",
    choices: ["The active site changes shape and the substrate no longer fits", "The enzyme turns into a carbohydrate", "The substrate becomes a catalyst", "The enzyme starts to photosynthesise"],
    answer: 0,
    why: "High temperature breaks bonds that hold the enzyme in shape, so the active site is denatured. A substrate that no longer fits cannot be converted quickly."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What is the main product when amylase acts on starch?",
    choices: ["Amino acids", "Sugars", "Fatty acids", "Glycerol"],
    answer: 1,
    why: "Amylase is a carbohydrase that hydrolyses starch. The starch is broken into smaller sugars."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What does protease produce from protein?",
    choices: ["Amino acids", "Glucose only", "Fatty acids and glycerol", "Oxygen"],
    answer: 0,
    why: "Protease enzymes hydrolyse the peptide bonds in proteins. The products are amino acids, which can be absorbed."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What are the products when lipase digests a lipid?",
    choices: ["Amino acids", "Simple sugars only", "Fatty acids and glycerol", "Carbon dioxide and water only"],
    answer: 2,
    why: "A triglyceride is made from glycerol joined to fatty acids. Lipase breaks those bonds, releasing fatty acids and glycerol."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Bioenergetics",
    q: "Which word equation summarises photosynthesis?",
    choices: ["carbon dioxide + water → glucose + oxygen", "glucose + oxygen → carbon dioxide + water", "glucose → lactic acid", "protein → amino acids"],
    answer: 0,
    why: "In photosynthesis, carbon dioxide and water are converted to glucose and oxygen using light energy absorbed by chlorophyll. The reverse equation describes aerobic respiration."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Bioenergetics",
    q: "Which word equation summarises aerobic respiration?",
    choices: ["carbon dioxide + water → glucose + oxygen", "glucose + oxygen → carbon dioxide + water", "glucose → ethanol + carbon dioxide", "water → hydrogen + oxygen"],
    answer: 1,
    why: "Aerobic respiration oxidises glucose using oxygen. Carbon dioxide and water are produced, and energy is released for the cell."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Bioenergetics",
    q: "What substance builds up in human muscle during vigorous anaerobic respiration?",
    choices: ["Lactic acid", "Ethanol", "Starch", "Haemoglobin"],
    answer: 0,
    why: "When muscle cells respire without enough oxygen, they convert glucose to lactic acid and release a smaller amount of energy. Ethanol is the product of anaerobic respiration in yeast, not in human muscle."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "How do red blood cells carry oxygen?",
    choices: ["Haemoglobin binds oxygen", "Platelets dissolve oxygen", "The nucleus stores oxygen gas", "Antibodies absorb oxygen"],
    answer: 0,
    why: "Haemoglobin in red blood cells binds oxygen in the lungs and releases it in the tissues. Mature human red blood cells have no nucleus."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Infection",
    q: "What is the main function of white blood cells?",
    choices: ["Defend the body against pathogens", "Carry most of the oxygen", "Clot the blood at a cut", "Absorb water in the kidney"],
    answer: 0,
    why: "White blood cells are part of the immune system and destroy pathogens or produce antibodies. Oxygen transport and clotting are roles of red cells and platelets."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What is the role of platelets in the blood?",
    choices: ["They help the blood to clot", "They carry oxygen around the body", "They produce bile", "They digest starch"],
    answer: 0,
    why: "Platelets are cell fragments that gather at a wound and help form a clot. The clot reduces blood loss and the entry of pathogens."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "Which vessels normally carry blood away from the heart?",
    choices: ["Arteries", "Veins", "Capillaries only", "Bronchi"],
    answer: 0,
    why: "Arteries leave the heart and carry blood under higher pressure, so they have thick muscular walls. Veins return blood to the heart."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "Why is the wall of the left ventricle thicker than the wall of the right ventricle?",
    choices: ["It pumps blood around the whole body", "It pumps blood only to the lungs", "It stores oxygen", "It produces red blood cells"],
    answer: 0,
    why: "The left ventricle must generate enough pressure to send blood through the systemic circulation. The right ventricle pumps blood a shorter distance, to the lungs."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Infection",
    q: "How does a vaccination prepare the immune system?",
    choices: ["It exposes the body to antigens so memory cells can develop", "It kills every virus already in the air", "It replaces red blood cells", "It stops the heart producing antibodies"],
    answer: 0,
    why: "A vaccine presents antigens without causing the full disease. Lymphocytes respond and memory cells remain, so a later infection can be fought more quickly."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Infection",
    q: "Why do antibiotics not cure an infection caused by a virus?",
    choices: ["Antibiotics act on bacteria, not on viruses", "Viruses are a kind of white blood cell", "Antibiotics only work on fungi in plants", "Viruses contain haemoglobin"],
    answer: 0,
    why: "Antibiotics target processes such as bacterial cell-wall formation, which viruses do not have. A viral infection therefore needs a different treatment or the body's own immune response."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Infection",
    q: "Which group of pathogens can reproduce only inside living cells?",
    choices: ["Viruses", "Flowering plants", "Red blood cells", "Platelets"],
    answer: 0,
    why: "Viruses are not cells and have no metabolism of their own. They use a host cell's machinery to copy their genetic material and make new virus particles."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Cell biology",
    q: "What is the result of mitosis in an animal body cell?",
    choices: ["Two genetically identical nuclei with the same chromosome number", "Four gametes with half the chromosome number", "One cell with no nucleus", "A fertilised egg"],
    answer: 0,
    why: "Mitosis copies the chromosomes and separates them into two nuclei. The daughter cells are genetically identical and are used for growth and repair."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Inheritance",
    q: "What does meiosis produce in humans?",
    choices: ["Gametes with half the usual chromosome number", "Body cells for repairing skin", "Red blood cells", "Identical twin embryos only"],
    answer: 0,
    why: "Meiosis is the division that forms sperm and egg cells. It halves the chromosome number so that fertilisation restores the full number."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Inheritance",
    q: "Which base pairing is correct in DNA?",
    choices: ["A pairs with T, and C pairs with G", "A pairs with C, and T pairs with G", "A pairs with G, and C pairs with T", "A pairs with A, and G pairs with G"],
    answer: 0,
    why: "Complementary base pairing in DNA joins adenine with thymine and cytosine with guanine. Those pairs fit the two strands of the double helix."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Inheritance",
    q: "A pea plant has the genotype Tt, and T (tall) is dominant to t (short). What is its phenotype?",
    choices: ["Tall", "Short", "Medium height only", "Unable to grow"],
    answer: 0,
    why: "A dominant allele is expressed when one copy is present. Tt contains T, so the plant is tall."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Inheritance",
    q: "What does it mean if an organism is homozygous for a gene?",
    choices: ["It has two identical alleles of that gene", "It has two different alleles of that gene", "It has no chromosomes", "It can only reproduce asexually"],
    answer: 0,
    why: "Homozygous means both alleles in the pair are the same, such as TT or tt. Heterozygous means the two alleles are different."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Evolution",
    q: "Which sequence best describes natural selection?",
    choices: ["Variation, better-suited individuals survive and reproduce, their alleles become more common", "All individuals in a species are identical, then they choose new alleles", "Organisms change their DNA on purpose during their lifetime and pass that choice on", "The smallest individuals always survive, with no inheritance"],
    answer: 0,
    why: "Individuals in a population vary, and some inherited features make survival and reproduction more likely. Those alleles are then passed on and become more common."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Ecology",
    q: "In a food chain, what do the arrows represent?",
    choices: ["The direction of energy transfer", "The path of blood flow", "The movement of animals back to producers", "The size of each organism"],
    answer: 0,
    why: "Each arrow points from the organism being eaten to the organism that eats it. That is the direction in which energy is transferred."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Ecology",
    q: "What is a quadrat used for in an ecological study?",
    choices: ["Sampling the organisms in a small, known area", "Measuring the temperature of blood", "Cutting DNA into fragments", "Pumping air into the lungs"],
    answer: 0,
    why: "A quadrat is a square frame of fixed area placed on the ground. Counting organisms inside it gives a sample that can be used to estimate distribution or abundance."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Bioenergetics",
    q: "Which gas is taken in by a leaf for photosynthesis in the light?",
    choices: ["Carbon dioxide", "Nitrogen", "Hydrogen", "Methane"],
    answer: 0,
    why: "Photosynthesis uses carbon dioxide from the air together with water. Oxygen is released as a product, not used as the carbon source."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What is the role of stomata in a leaf?",
    choices: ["They are pores that allow gas exchange", "They pump blood through the veins", "They store starch in the root", "They produce pollen"],
    answer: 0,
    why: "Stomata are pores, usually on the lower epidermis, bounded by guard cells. They allow carbon dioxide in and oxygen and water vapour out."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "How is a root hair cell adapted for absorption?",
    choices: ["It has a long extension that gives a large surface area", "It has a thick waxy cuticle", "It contains many chloroplasts for photosynthesis", "It has no cell membrane"],
    answer: 0,
    why: "The hair-like extension greatly increases the surface in contact with soil water. A large surface area speeds the uptake of water and mineral ions."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What does bile do during digestion?",
    choices: ["It emulsifies lipids into smaller droplets", "It digests starch into glucose by itself", "It carries oxygen in the blood", "It is an enzyme that cuts DNA"],
    answer: 0,
    why: "Bile, made in the liver and stored in the gall bladder, is alkaline and emulsifies fats. Smaller droplets give lipase a larger surface area to act on."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Homeostasis",
    q: "What is the effect of insulin on blood glucose concentration?",
    choices: ["It lowers it", "It raises it", "It has no effect", "It converts glucose into oxygen"],
    answer: 0,
    why: "When blood glucose rises, the pancreas releases insulin. Insulin causes body cells to take up more glucose and the liver to store glucose as glycogen, so the concentration falls."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Homeostasis",
    q: "Which sequence shows the pathway of a reflex arc?",
    choices: ["Receptor, sensory neurone, relay neurone, motor neurone, effector", "Effector, motor neurone, receptor, sensory neurone", "Receptor, red blood cell, vein, effector", "Brain only, with no neurones involved"],
    answer: 0,
    why: "A receptor detects the stimulus and a sensory neurone carries impulses to a relay neurone in the CNS. A motor neurone then carries impulses to an effector such as a muscle."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "What is transpiration?",
    choices: ["The loss of water vapour from the leaves", "The digestion of protein in the stomach", "The clotting of blood", "The production of pollen"],
    answer: 0,
    why: "Transpiration is the evaporation of water from the mesophyll and its diffusion out through the stomata. The loss helps draw water up the xylem from the roots."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Organisation",
    q: "Which adaptation helps alveoli exchange gases quickly?",
    choices: ["A large surface area and very thin walls", "Thick walls made of cartilage", "A waxy cuticle", "A store of bile"],
    answer: 0,
    why: "Many alveoli create a large surface, and their walls are one cell thick. A short diffusion path and a rich blood supply allow rapid exchange of oxygen and carbon dioxide."
  },
  {
    tags: ["gcse-bio", "upper-bio", "waec-bio"],
    topic: "Ecology",
    q: "Why does a pyramid of biomass usually become narrower at each level above the producers?",
    choices: ["Energy is lost at each transfer, so less biomass can be supported", "Every consumer makes its own glucose", "Producers have no mass", "Decomposers add biomass only to the top level"],
    answer: 0,
    why: "Only some of the energy in one trophic level is stored in the biomass of the next. The rest is lost in respiration, heat, movement and waste, so higher levels contain less biomass."
  },
  {
    tags: ["waec-bio"],
    topic: "Ecology",
    q: "Which organism causes malaria, and which animal transmits it to humans?",
    choices: ["Plasmodium, transmitted by the female Anopheles mosquito", "A fungus, transmitted by houseflies", "HIV, transmitted by mosquitoes", "A roundworm, transmitted by tsetse flies"],
    answer: 0,
    why: "Malaria is caused by the protoctist Plasmodium. The female Anopheles mosquito transfers the parasite when it takes a blood meal."
  },
  {
    tags: ["waec-bio"],
    topic: "Ecology",
    q: "Why are the soils of many tropical rainforests poor in nutrients even though the forest is lush?",
    choices: ["Most nutrients are held in the living biomass and are taken up quickly", "Rainforests receive no rain", "Trees do not use minerals", "The soil is made entirely of chalk"],
    answer: 0,
    why: "Warm, wet conditions allow rapid decomposition, and tree roots take the released minerals up quickly. Heavy rain can also leach minerals, so the soil itself stores little nutrient."
  },
  {
    tags: ["jamb-bio"],
    topic: "Cell",
    q: "Which part of a cell controls its activities?",
    choices: ["Cell wall", "Nucleus", "Vacuole", "Chloroplast"],
    answer: 1,
    why: "The nucleus contains the DNA that directs protein synthesis and therefore cell activity. The other structures have support, storage or photosynthetic roles."
  },
  {
    tags: ["jamb-bio"],
    topic: "Cell",
    q: "Which cells lack a membrane-bound nucleus?",
    choices: ["Bacterial cells", "Leaf palisade cells", "Human liver cells", "Amoeba cells"],
    answer: 0,
    why: "Bacteria are prokaryotes, so their DNA is not enclosed in a nuclear membrane. Plant, animal and Amoeba cells are eukaryotic and have a true nucleus."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which pigment absorbs the light energy used in photosynthesis?",
    choices: ["Haemoglobin", "Chlorophyll", "Keratin", "Melanin"],
    answer: 1,
    why: "Chlorophyll in chloroplasts absorbs light, mainly in the blue and red parts of the spectrum. That energy drives photosynthesis."
  },
  {
    tags: ["jamb-bio"],
    topic: "Respiration",
    q: "What are the products of anaerobic respiration in yeast?",
    choices: ["Lactic acid only", "Ethanol and carbon dioxide", "Oxygen and glucose", "Amino acids"],
    answer: 1,
    why: "Yeast ferments glucose when oxygen is absent, producing ethanol and carbon dioxide. Human muscle produces lactic acid instead."
  },
  {
    tags: ["jamb-bio"],
    topic: "Transport",
    q: "Which vessel carries oxygenated blood from the lungs to the heart?",
    choices: ["Pulmonary artery", "Pulmonary vein", "Aorta", "Vena cava"],
    answer: 1,
    why: "Blood leaves the right ventricle in the pulmonary artery and is oxygenated in the lungs. The pulmonary vein returns that oxygenated blood to the left atrium."
  },
  {
    tags: ["jamb-bio"],
    topic: "Excretion",
    q: "Which waste product of protein metabolism is removed by the kidneys?",
    choices: ["Urea", "Glucose stored as glycogen", "Oxygen", "Starch"],
    answer: 0,
    why: "Excess amino acids are deaminated in the liver, forming urea. The kidneys excrete urea in urine."
  },
  {
    tags: ["jamb-bio"],
    topic: "Excretion",
    q: "What is the functional unit of the kidney?",
    choices: ["Nephron", "Alveolus", "Villus", "Neuron"],
    answer: 0,
    why: "Each nephron filters blood and then reabsorbs useful substances. Together the nephrons produce urine."
  },
  {
    tags: ["jamb-bio"],
    topic: "Reproduction",
    q: "What is fertilisation?",
    choices: ["Fusion of the nuclei of male and female gametes", "Release of pollen into the air", "Shedding of the uterine lining", "Division of a body cell by mitosis"],
    answer: 0,
    why: "Fertilisation joins a male gamete nucleus with a female gamete nucleus. The resulting zygote has the full chromosome number."
  },
  {
    tags: ["jamb-bio"],
    topic: "Reproduction",
    q: "Where are the male gametes of a flowering plant carried?",
    choices: ["In pollen grains", "In the ovule wall only", "In xylem vessels", "In root hairs"],
    answer: 0,
    why: "Pollen grains are produced in the anthers and contain the male gametes. They are transferred to a stigma during pollination."
  },
  {
    tags: ["jamb-bio"],
    topic: "Reproduction",
    q: "What is pollination?",
    choices: ["Transfer of pollen from an anther to a stigma", "Fusion of sperm and egg", "Growth of a pollen tube only after fertilisation", "Dispersal of ripe fruits"],
    answer: 0,
    why: "Pollination moves pollen from the anther, where it is made, to a stigma. Fertilisation happens later, after the pollen tube grows."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "How is a food web best described?",
    choices: ["A set of interlinked food chains", "A single chain with one producer and one consumer", "A diagram of blood circulation", "A list of abiotic factors only"],
    answer: 0,
    why: "Most organisms eat, or are eaten by, more than one species. Linking those chains produces a food web."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "What is the role of decomposers in an ecosystem?",
    choices: ["They break down dead organic matter", "They produce oxygen by photosynthesis only", "They hunt top carnivores", "They fix nitrogen in lightning"],
    answer: 0,
    why: "Decomposers such as many bacteria and fungi feed on dead organisms and waste. They release mineral nutrients that producers can use again."
  },
  {
    tags: ["jamb-bio"],
    topic: "Genetics",
    q: "How many chromosomes are in a normal human body cell?",
    choices: ["23", "46", "92", "2"],
    answer: 1,
    why: "Human body cells are diploid and contain 23 pairs, giving 46 chromosomes. Gametes contain 23."
  },
  {
    tags: ["jamb-bio"],
    topic: "Genetics",
    q: "Which sex-chromosome pair is found in a human male?",
    choices: ["XX", "XY", "YY", "XO only"],
    answer: 1,
    why: "In the usual human system, females have two X chromosomes and males have one X and one Y. The Y chromosome carries the genes that trigger male development."
  },
  {
    tags: ["jamb-bio"],
    topic: "Genetics",
    q: "What is a gene mutation?",
    choices: ["A change in the DNA of a gene", "The normal pairing of A with T", "Mitosis in the skin", "Fertilisation of an egg"],
    answer: 0,
    why: "A gene mutation alters the base sequence of DNA. The altered sequence may change the protein that the gene codes for."
  },
  {
    tags: ["jamb-bio"],
    topic: "Transport",
    q: "Which tissue transports water and mineral ions up a plant?",
    choices: ["Xylem", "Phloem", "Cambium cork", "Palisade mesophyll"],
    answer: 0,
    why: "Xylem vessels form hollow tubes that carry water and dissolved minerals from the roots. Phloem translocates sugars and other assimilates."
  },
  {
    tags: ["jamb-bio"],
    topic: "Transport",
    q: "Which tissue translocates sugars in a plant?",
    choices: ["Phloem", "Xylem", "Epidermis", "Cuticle"],
    answer: 0,
    why: "Phloem sieve tubes move sucrose and other organic substances from sources to sinks. Xylem is the water-transport tissue."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "How does the waxy cuticle help a leaf?",
    choices: ["It reduces water loss", "It absorbs mineral ions from the soil", "It pumps sugars into the phloem", "It produces pollen"],
    answer: 0,
    why: "The cuticle is a waterproof layer on the epidermis. It limits evaporation from the leaf surface."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "What moves food along the alimentary canal?",
    choices: ["Peristalsis", "Transpiration", "Ultrafiltration", "Pollination"],
    answer: 0,
    why: "Peristalsis is waves of muscle contraction in the gut wall. The contractions squeeze food along the canal."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Why is a villus in the ileum an efficient absorbing surface?",
    choices: ["It is thin, with a capillary and a lacteal close to the surface", "It has a thick cuticle", "It contains stomata", "It produces hydrochloric acid"],
    answer: 0,
    why: "Villi and microvilli give a large area, and the epithelium is thin. Capillaries absorb sugars and amino acids, while the lacteal absorbs fatty acids and glycerol."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which organ produces bile?",
    choices: ["Liver", "Pancreas", "Stomach", "Kidney"],
    answer: 0,
    why: "Bile is made by the liver and stored in the gall bladder. It is released into the small intestine, where it emulsifies fats."
  },
  {
    tags: ["jamb-bio"],
    topic: "Excretion",
    q: "What happens during ultrafiltration in the kidney?",
    choices: ["Small molecules are forced out of the glomerulus into the Bowman's capsule", "Urea is changed into glucose", "Red cells are absorbed by the bladder", "Water is added to the blood from urine"],
    answer: 0,
    why: "High pressure in the glomerulus forces water and small solutes into the Bowman's capsule. Blood cells and large proteins stay in the blood."
  },
  {
    tags: ["jamb-bio"],
    topic: "Respiration",
    q: "Why does a person breathe faster after a sprint?",
    choices: ["Extra oxygen is needed to repay the oxygen debt linked to lactic acid", "The lungs are making glucose", "Carbon dioxide is being converted into starch", "The diaphragm has stopped working"],
    answer: 0,
    why: "Anaerobic respiration in the muscles produces lactic acid. Continued deep breathing supplies oxygen so that lactic acid can be processed and the debt repaid."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "Which vector transmits the parasite that causes sleeping sickness?",
    choices: ["Tsetse fly", "Housefly", "Female Anopheles mosquito", "Earthworm"],
    answer: 0,
    why: "Trypanosomes that cause African sleeping sickness are carried by tsetse flies. The fly transmits the parasite when it bites."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which set contains the main groups needed in a balanced diet?",
    choices: ["Carbohydrate, protein, lipid, vitamins, minerals, water and fibre", "Only sugar and salt", "Only vitamins", "Only fibre and water"],
    answer: 0,
    why: "A balanced diet supplies energy, materials for growth and repair, and micronutrients, plus water and fibre. No single group is enough on its own."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Deficiency of which vitamin causes scurvy?",
    choices: ["Vitamin C", "Vitamin D", "Vitamin K only", "Vitamin B12 only"],
    answer: 0,
    why: "Scurvy results from a lack of vitamin C, which is needed for healthy connective tissue. Bleeding gums and poor healing are typical features."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Deficiency of which vitamin can cause rickets in children?",
    choices: ["Vitamin D", "Vitamin C", "Vitamin A only in the cornea", "Vitamin E"],
    answer: 0,
    why: "Vitamin D is needed for absorption of calcium and for bone mineralisation. A shortage in children can cause the soft, bent bones of rickets."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which condition is linked to a severe shortage of dietary protein in a child?",
    choices: ["Kwashiorkor", "Scurvy", "Rickets", "Night blindness"],
    answer: 0,
    why: "Kwashiorkor develops when protein intake is very low, even if energy foods are available. Oedema and poor growth are characteristic."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "A shortage of which mineral can cause anaemia?",
    choices: ["Iron", "Calcium only in bone", "Iodine", "Sodium"],
    answer: 0,
    why: "Iron is part of haemoglobin. Without enough iron the blood carries less oxygen, and iron-deficiency anaemia can develop."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which enzyme in saliva begins the digestion of starch?",
    choices: ["Amylase", "Pepsin", "Lipase", "Trypsin"],
    answer: 0,
    why: "Salivary amylase hydrolyses some starch to maltose while food is in the mouth. Pepsin and trypsin act on proteins, and lipase acts on lipids."
  },
  {
    tags: ["jamb-bio"],
    topic: "Nutrition",
    q: "Which acid is present in gastric juice?",
    choices: ["Hydrochloric acid", "Ethanoic acid", "Citric acid", "Amino acid"],
    answer: 0,
    why: "The stomach lining secretes hydrochloric acid. The acid gives gastric juice a low pH that is suitable for pepsin and helps kill some microbes."
  },
  {
    tags: ["jamb-bio"],
    topic: "Transport",
    q: "What is meant by double circulation in a mammal?",
    choices: ["Blood passes through the heart twice during one complete circuit of the body", "The heart has only one chamber", "Blood does not leave the lungs", "There is no separation of oxygenated and deoxygenated blood"],
    answer: 0,
    why: "Blood goes from the heart to the lungs and back, then from the heart to the body and back. It therefore passes through the heart twice in one full circuit."
  },
  {
    tags: ["jamb-bio"],
    topic: "Transport",
    q: "What is the job of the atrioventricular valves?",
    choices: ["They stop blood flowing back from the ventricles into the atria", "They pump blood into the aorta", "They make red cells", "They open the stomata"],
    answer: 0,
    why: "When the ventricles contract, the atrioventricular valves shut. That prevents backflow into the atria."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "Which description matches a population?",
    choices: ["All the members of one species living in an area", "Every species in an area plus the soil and climate", "Only the non-living factors", "A single food chain"],
    answer: 0,
    why: "A population is a group of organisms of the same species in a habitat at one time. A community includes all the populations, and an ecosystem also includes abiotic factors."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "Which of these is an abiotic factor?",
    choices: ["Soil pH", "Predation", "Competition", "Disease"],
    answer: 0,
    why: "Abiotic factors are non-living, and soil pH is a chemical condition of the environment. Predation, competition and disease involve living organisms."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "In mutualism, how do the two partners fare?",
    choices: ["Both benefit", "One benefits and the other is harmed", "Both are harmed", "Neither is affected"],
    answer: 0,
    why: "Mutualism is a symbiosis in which each organism gains from the association. Parasitism, by contrast, benefits one partner and harms the host."
  },
  {
    tags: ["jamb-bio"],
    topic: "Evolution",
    q: "Which material gives direct evidence of organisms that lived long ago?",
    choices: ["Fossils", "Fresh leaves only", "Today's rainfall", "A food web drawn this year"],
    answer: 0,
    why: "Fossils are preserved remains or traces of earlier life. They show that life has changed over time."
  },
  {
    tags: ["jamb-bio"],
    topic: "Coordination",
    q: "Which part of the brain coordinates balance and posture?",
    choices: ["Cerebellum", "Cerebrum only for hearing", "Medulla as the site of memory", "Spinal cord"],
    answer: 0,
    why: "The cerebellum coordinates voluntary movement, balance and posture. The cerebrum handles conscious thought, and the medulla controls vital reflexes such as breathing rate."
  },
  {
    tags: ["jamb-bio"],
    topic: "Reproduction",
    q: "Which hormone maintains the lining of the uterus during the second half of the menstrual cycle?",
    choices: ["Progesterone", "Insulin", "Adrenaline", "Thyroxine"],
    answer: 0,
    why: "After ovulation the corpus luteum secretes progesterone. Progesterone maintains the thickened uterine lining."
  },
  {
    tags: ["jamb-bio"],
    topic: "Excretion",
    q: "How is excretion different from egestion?",
    choices: ["Excretion removes metabolic waste; egestion removes undigested food", "They are two names for breathing", "Egestion happens only in the kidney", "Excretion is the swallowing of food"],
    answer: 0,
    why: "Metabolic waste, such as urea and carbon dioxide, is made by the body's reactions and is excreted. Undigested food has never entered the cells and is egested as faeces."
  },
  {
    tags: ["jamb-bio"],
    topic: "Homeostasis",
    q: "Which organ secretes insulin?",
    choices: ["Pancreas", "Liver", "Stomach", "Spleen"],
    answer: 0,
    why: "The islets of the pancreas secrete insulin when blood glucose rises. The liver responds to insulin but does not secrete it."
  },
  {
    tags: ["jamb-bio"],
    topic: "Cell",
    q: "What is the cell sap of a mature plant cell mainly stored in?",
    choices: ["A large central vacuole", "The cell wall", "The nucleus", "A centriole"],
    answer: 0,
    why: "A mature plant cell has a large permanent vacuole containing cell sap. The sap helps keep the cell turgid."
  },
  {
    tags: ["jamb-bio"],
    topic: "Ecology",
    q: "Which process returns carbon dioxide to the air from dead leaves?",
    choices: ["Decomposition and respiration by microbes", "Photosynthesis only", "Transpiration", "Pollination"],
    answer: 0,
    why: "Decomposers break down dead leaves and respire the products. Their respiration releases carbon dioxide."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "Which bond joins two amino acids in a polypeptide?",
    choices: ["Peptide bond", "Glycosidic bond", "Ester bond", "Hydrogen bond only"],
    answer: 0,
    why: "A condensation reaction between the amino group of one amino acid and the carboxyl group of the next forms a peptide bond. Glycosidic and ester bonds join carbohydrates and lipids."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "Which bond joins two monosaccharides?",
    choices: ["Glycosidic bond", "Peptide bond", "Ester bond", "Phosphodiester bond"],
    answer: 0,
    why: "Monosaccharides join by a condensation reaction that forms a glycosidic bond. A peptide bond is the link in proteins."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "Which bond links a fatty acid to glycerol in a triglyceride?",
    choices: ["Ester bond", "Peptide bond", "Glycosidic bond", "Ionic bond between bases"],
    answer: 0,
    why: "Each fatty acid forms an ester bond with glycerol in a condensation reaction. Three such bonds produce a triglyceride and release three molecules of water."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "Why can cellulose form strong fibres?",
    choices: ["Straight beta-glucose chains form many hydrogen bonds with neighbouring chains", "It is made of amino acids coiled into haemoglobin", "It is a phospholipid bilayer", "It dissolves readily and never bonds to itself"],
    answer: 0,
    why: "Cellulose is a polymer of beta-glucose, so successive units lie so that the chain is straight. Hydrogen bonds between parallel chains produce microfibrils with high tensile strength."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "Why is water a good solvent for many biological ions?",
    choices: ["Water molecules are polar and cluster around charged particles", "Water is non-polar like oil", "Water cannot form hydrogen bonds", "Ions are always uncharged"],
    answer: 0,
    why: "The oxygen atom of water is slightly negative and the hydrogen atoms are slightly positive. These charges attract ions and keep them dissolved."
  },
  {
    tags: ["alevel-bio"],
    topic: "Cells",
    q: "Which description matches the fluid mosaic model of a membrane?",
    choices: ["A phospholipid bilayer with proteins that can move within it", "A rigid cellulose sheet with no proteins", "A single layer of starch grains", "A nucleus surrounded by ribosomes only"],
    answer: 0,
    why: "Phospholipids form a bilayer, and proteins are embedded in it or attached to it. Lipids and many proteins can move sideways, so the membrane is fluid as well as patterned."
  },
  {
    tags: ["alevel-bio"],
    topic: "Biological molecules",
    q: "How does the induced-fit model differ from a completely rigid active site?",
    choices: ["The active site changes shape slightly as the substrate binds", "The enzyme becomes the substrate", "The product is made before the substrate arrives", "No enzyme-substrate complex forms"],
    answer: 0,
    why: "In induced fit, binding of the substrate causes a small change in the shape of the active site. The change improves the fit and helps the reaction."
  },
  {
    tags: ["alevel-bio"],
    topic: "Exchange",
    q: "What happens to the surface-area-to-volume ratio as a cube-shaped cell becomes larger without changing shape?",
    choices: ["The ratio decreases", "The ratio increases", "The ratio stays exactly the same", "Volume decreases while area increases"],
    answer: 0,
    why: "Volume rises faster than surface area as linear size increases. A smaller surface-area-to-volume ratio makes exchange across the surface relatively slower."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "Where does transcription of a nuclear gene take place, and what does it produce?",
    choices: ["In the nucleus, producing mRNA", "On a ribosome, producing a polypeptide directly from DNA", "In the Golgi apparatus, producing glucose", "In a chloroplast only, producing tRNA from protein"],
    answer: 0,
    why: "Transcription uses DNA as a template to build a complementary mRNA strand. For a eukaryotic nuclear gene this happens in the nucleus before the mRNA leaves."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "What happens during translation?",
    choices: ["A ribosome reads mRNA codons and assembles amino acids", "DNA is copied into two identical DNA molecules only", "Glucose is oxidised in the Krebs cycle", "Water is split by light"],
    answer: 0,
    why: "Translation converts the base sequence of mRNA into the amino-acid sequence of a polypeptide. tRNA molecules bring the amino acids to the ribosome."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "What is a codon?",
    choices: ["A sequence of three bases that codes for an amino acid", "A whole chromosome", "An enzyme that cuts protein", "A type of lipid"],
    answer: 0,
    why: "The genetic code is read in non-overlapping groups of three bases. Each codon corresponds to an amino acid or to a stop signal."
  },
  {
    tags: ["alevel-bio"],
    topic: "Exchange",
    q: "What is the Bohr effect on the oxyhaemoglobin dissociation curve?",
    choices: ["A higher carbon dioxide concentration shifts the curve to the right", "A higher carbon dioxide concentration shifts the curve to the left", "Oxygen can no longer bind at any partial pressure", "Haemoglobin changes into cellulose"],
    answer: 0,
    why: "More carbon dioxide lowers blood pH and reduces haemoglobin's affinity for oxygen. The right shift means oxygen is released more readily to respiring tissues."
  },
  {
    tags: ["alevel-bio"],
    topic: "Homeostasis",
    q: "How does ADH reduce water loss in urine?",
    choices: ["It makes the collecting duct more permeable to water, so more water is reabsorbed", "It stops filtration in the glomerulus completely", "It adds salt to the urine only", "It converts urea into glucose"],
    answer: 0,
    why: "ADH causes aquaporins to be inserted in the collecting-duct membrane. Water then leaves the filtrate by osmosis and returns to the blood."
  },
  {
    tags: ["alevel-bio"],
    topic: "Homeostasis",
    q: "What is meant by an all-or-nothing action potential?",
    choices: ["If threshold is reached the impulse fires at full size; if not, it does not fire", "The impulse size increases steadily with every extra stimulus", "A neurone can send half an impulse", "Action potentials occur without any membrane potential"],
    answer: 0,
    why: "Depolarisation must reach threshold before voltage-gated sodium channels open fully. A stronger stimulus does not make one action potential larger; it may only increase frequency."
  },
  {
    tags: ["alevel-bio"],
    topic: "Homeostasis",
    q: "How does a chemical synapse pass a signal to the next neurone?",
    choices: ["Neurotransmitter diffuses across the synaptic cleft and binds to receptors", "Myelin jumps across the cleft as an electric spark only", "DNA moves from one neurone to the next", "Blood carries the impulse across the gap"],
    answer: 0,
    why: "Arrival of an impulse causes vesicles to release neurotransmitter into the cleft. The transmitter binds to receptors on the postsynaptic membrane and may trigger a new impulse."
  },
  {
    tags: ["alevel-bio"],
    topic: "Energy",
    q: "What are the useful products of the light-dependent reactions of photosynthesis?",
    choices: ["ATP, reduced NADP and oxygen", "Glucose only, with no ATP", "Carbon dioxide and water", "Lactic acid"],
    answer: 0,
    why: "Light energy drives electron transport, producing ATP and reduced NADP, and the photolysis of water releases oxygen. ATP and reduced NADP are then used in the Calvin cycle."
  },
  {
    tags: ["alevel-bio"],
    topic: "Energy",
    q: "What does the Calvin cycle use to fix carbon dioxide?",
    choices: ["ATP and reduced NADP", "Oxygen and lactic acid", "Only heat from respiration", "Amino acids from the soil"],
    answer: 0,
    why: "Carbon dioxide is accepted by RuBP and the products are reduced to sugar. The reduction and the regeneration of RuBP require ATP and reduced NADP from the light-dependent stage."
  },
  {
    tags: ["alevel-bio"],
    topic: "Energy",
    q: "Where in the mitochondrion does the Krebs cycle occur?",
    choices: ["Matrix", "Outer membrane only", "Cytosol", "Nucleus"],
    answer: 0,
    why: "The link reaction and the Krebs cycle take place in the mitochondrial matrix. Oxidative phosphorylation uses the inner membrane."
  },
  {
    tags: ["alevel-bio"],
    topic: "Energy",
    q: "Where does oxidative phosphorylation occur?",
    choices: ["On the inner mitochondrial membrane", "In the nucleus", "In the Golgi apparatus", "On the cellulose cell wall"],
    answer: 0,
    why: "Electron carriers are arranged in the inner mitochondrial membrane, including the cristae. The flow of electrons drives ATP synthesis."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "Two heterozygotes Aa are crossed and A is completely dominant. What phenotypic ratio is expected in the offspring?",
    choices: ["3 dominant : 1 recessive", "1 dominant : 1 recessive", "1 dominant : 2 recessive", "All recessive"],
    answer: 0,
    why: "The cross Aa × Aa gives genotypes 1 AA : 2 Aa : 1 aa. Because A is completely dominant, AA and Aa have the same phenotype, giving 3 : 1."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "In a large population in Hardy-Weinberg equilibrium, the frequency of a recessive homozygous genotype is 0.04. What is the frequency of heterozygous carriers?",
    choices: ["0.32", "0.04", "0.20", "0.96"],
    answer: 0,
    why: "The recessive genotype frequency is q² = 0.04, so q = 0.2 and p = 1 − 0.2 = 0.8. The carrier frequency is 2pq = 2 × 0.8 × 0.2 = 0.32."
  },
  {
    tags: ["alevel-bio"],
    topic: "Evolution",
    q: "What is allopatric speciation?",
    choices: ["Speciation after populations are separated geographically and then become reproductively isolated", "Speciation that requires no genetic change", "A change that happens only by mitosis", "The fusion of two species into one individual"],
    answer: 0,
    why: "A physical barrier can split a population so that gene flow stops. Different selection and drift can then make the groups unable to interbreed if they meet again."
  },
  {
    tags: ["alevel-bio"],
    topic: "Genetics",
    q: "What is the purpose of the polymerase chain reaction?",
    choices: ["To make many copies of a chosen DNA sequence", "To transcribe DNA into glycogen", "To denature enzymes in the stomach", "To convert mRNA into cellulose"],
    answer: 0,
    why: "PCR uses repeated cycles of separating DNA strands, binding primers and extending them with DNA polymerase. Each cycle can double the selected DNA sequence."
  },
  {
    tags: ["alevel-bio"],
    topic: "Infection",
    q: "What is an antibody?",
    choices: ["A protein made by lymphocytes that binds a specific antigen", "A carbohydrate stored in muscle", "A type of red blood cell", "An enzyme that digests starch in saliva"],
    answer: 0,
    why: "B lymphocytes differentiate into plasma cells that secrete antibodies. Each antibody has binding sites complementary to a particular antigen."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atomic structure",
    q: "What is the atomic number of an element equal to?",
    choices: ["The number of protons in an atom", "The number of neutrons only", "The number of electron shells", "The mass of one mole in grams only"],
    answer: 0,
    why: "The atomic number is defined as the number of protons in the nucleus. In a neutral atom it also equals the number of electrons."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atomic structure",
    q: "How is the mass number of an atom found?",
    choices: ["Add the number of protons and neutrons", "Subtract electrons from protons", "Count only the electron shells", "Add protons and electrons"],
    answer: 0,
    why: "Protons and neutrons make up almost all of the mass of an atom. Their total is the mass number."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atomic structure",
    q: "What is the same for two isotopes of an element?",
    choices: ["The number of protons", "The number of neutrons", "The mass number", "The number of neutrons plus electrons only"],
    answer: 0,
    why: "Isotopes are atoms of the same element, so they have the same proton number. They differ in the number of neutrons and therefore in mass number."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atomic structure",
    q: "What is the electron arrangement of a sodium atom, atomic number 11?",
    choices: ["2,8,1", "2,8,2", "2,8,8", "8,2,1"],
    answer: 0,
    why: "Electrons fill shells in the pattern 2, then 8, then 8. Eleven electrons give 2 in the first shell, 8 in the second and 1 in the third."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Periodic table",
    q: "An element has one electron in its outer shell and is in the main groups. Which group is it in?",
    choices: ["Group 1", "Group 2", "Group 7", "Group 0"],
    answer: 0,
    why: "For the main groups, the group number matches the number of outer-shell electrons. One outer electron places the element in Group 1."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Periodic table",
    q: "What does the period number of a main-group element tell you?",
    choices: ["How many occupied electron shells its atoms have", "How many neutrons it must have", "Its state at room temperature", "The mass of one atom in grams"],
    answer: 0,
    why: "Elements in the same period have the same number of occupied shells. A Period 3 atom, for example, uses three shells."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Periodic table",
    q: "How does the reactivity of the Group 1 metals change down the group?",
    choices: ["It increases", "It decreases", "It stays exactly the same", "It falls to zero at potassium"],
    answer: 0,
    why: "The outer electron is further from the nucleus and more shielded as the atoms get larger. It is lost more easily, so reactivity increases down Group 1."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Periodic table",
    q: "Chlorine is bubbled into a solution of potassium bromide. What happens?",
    choices: ["Chlorine displaces bromine", "Bromine displaces chlorine", "No reaction is possible because both are halogens", "A noble gas is formed"],
    answer: 0,
    why: "Chlorine is a more reactive halogen than bromine, so it oxidises bromide ions. Brown bromine is displaced."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Periodic table",
    q: "Why are the noble gases generally unreactive?",
    choices: ["Their outer electron shells are full", "They have no protons", "They are all liquids at room temperature", "They have incomplete inner shells"],
    answer: 0,
    why: "A full outer shell is a stable arrangement, so noble-gas atoms do not readily gain, lose or share electrons. They therefore form very few compounds."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Bonding",
    q: "Which description matches ionic bonding?",
    choices: ["Electrostatic attraction between oppositely charged ions", "A shared pair of electrons between identical atoms only in metals", "A sea of electrons with no positive ions", "Layers of atoms held only by weak forces in every salt"],
    answer: 0,
    why: "Ionic bonding forms when electrons are transferred, usually from a metal to a non-metal. The resulting positive and negative ions attract each other."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Bonding",
    q: "What is a covalent bond?",
    choices: ["A shared pair of electrons", "A transfer of protons between nuclei", "A force only between ions in a metal", "A bond that always involves four electrons from one atom"],
    answer: 0,
    why: "In a covalent bond two atoms share a pair of electrons. This is typical of compounds formed between non-metals."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Bonding",
    q: "Which model describes metallic bonding?",
    choices: ["Positive ions in a sea of delocalised electrons", "Molecules held only by hydrogen bonds", "Alternate layers of protons and neutrons", "A giant lattice of non-metal molecules with no charged particles"],
    answer: 0,
    why: "Metal atoms release outer electrons into a delocalised sea. The attraction between that sea and the positive ions holds the metal together and allows it to conduct."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Bonding",
    q: "Why can graphite conduct electricity while diamond cannot?",
    choices: ["Graphite has delocalised electrons and diamond does not", "Diamond contains ions and graphite does not", "Graphite is a gas", "Diamond has free protons moving between layers"],
    answer: 0,
    why: "Each carbon in graphite is bonded to three others, leaving one electron delocalised and free to move. In diamond each carbon is bonded to four others, so there are no delocalised electrons."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Quantitative",
    q: "What amount, in moles, is present in 36 g of water? (Mr of water = 18.)",
    choices: ["2 mol", "18 mol", "36 mol", "0.5 mol"],
    answer: 0,
    why: "Amount in moles is mass divided by relative formula mass. 36 ÷ 18 = 2 mol."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Quantitative",
    q: "What is the mass of 0.5 mol of carbon dioxide? (Mr of CO2 = 44.)",
    choices: ["22 g", "44 g", "88 g", "11 g"],
    answer: 0,
    why: "Mass equals moles multiplied by Mr. 0.5 × 44 = 22 g."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Quantitative",
    q: "0.20 mol of a solute is dissolved to make 0.50 dm³ of solution. What is the concentration?",
    choices: ["0.40 mol/dm³", "0.10 mol/dm³", "0.70 mol/dm³", "2.5 mol/dm³"],
    answer: 0,
    why: "Concentration in mol/dm³ is moles divided by volume in dm³. 0.20 ÷ 0.50 = 0.40 mol/dm³."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Quantitative",
    q: "A compound contains 12 g of carbon and 32 g of oxygen. What is its empirical formula? (Ar: C = 12, O = 16.)",
    choices: ["CO2", "CO", "C2O", "C2O2"],
    answer: 0,
    why: "Moles of carbon are 12 ÷ 12 = 1, and moles of oxygen are 32 ÷ 16 = 2. The simplest whole-number ratio is 1 : 2, so the empirical formula is CO2."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Chemical changes",
    q: "Which equation is balanced?",
    choices: ["Mg + 2HCl → MgCl2 + H2", "Mg + HCl → MgCl2 + H2", "2Mg + HCl → MgCl2 + H2", "Mg + 2HCl → MgCl + H2"],
    answer: 0,
    why: "The correct equation has one Mg, two H, two Cl and two H on the product side as H2, matching the reactants. The other equations do not have equal numbers of each atom."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Chemical changes",
    q: "What are the products of a neutralisation reaction between an acid and an alkali?",
    choices: ["A salt and water", "A salt and hydrogen only", "Carbon dioxide only", "An alkene and water"],
    answer: 0,
    why: "Hydrogen ions from the acid react with hydroxide ions from the alkali to form water. The remaining ions form the salt."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Chemical changes",
    q: "Which gas is produced when magnesium reacts with dilute hydrochloric acid?",
    choices: ["Hydrogen", "Oxygen", "Carbon dioxide", "Chlorine"],
    answer: 0,
    why: "A reactive metal displaces hydrogen from a dilute acid. Magnesium and hydrochloric acid produce magnesium chloride and hydrogen."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Chemical changes",
    q: "What is observed when a carbonate reacts with a dilute acid?",
    choices: ["Effervescence, and the gas turns limewater milky", "A squeaky pop with no gas", "The mixture freezes", "A green gas that bleaches litmus"],
    answer: 0,
    why: "Acid plus carbonate produces a salt, water and carbon dioxide. Carbon dioxide makes limewater turn cloudy."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Chemical changes",
    q: "What does a pH of 2 indicate about a solution at room temperature?",
    choices: ["It is acidic", "It is neutral", "It is strongly alkaline", "It contains no hydrogen ions"],
    answer: 0,
    why: "At room temperature a pH below 7 shows an excess of hydrogen ions and an acidic solution. pH 2 is a strongly acidic value."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Electrolysis",
    q: "During electrolysis, where do positive ions move and what happens to them?",
    choices: ["To the cathode, where they gain electrons", "To the anode, where they gain protons", "To the cathode, where they lose protons", "They do not move"],
    answer: 0,
    why: "The cathode is the negative electrode, so it attracts cations. At the cathode the cations gain electrons and are reduced."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Electrolysis",
    q: "What happens to chloride ions at the anode during electrolysis of molten sodium chloride?",
    choices: ["They lose electrons and form chlorine gas", "They gain electrons and form sodium", "They become hydrogen", "They are unchanged and stay in the melt"],
    answer: 0,
    why: "The anode is positive and attracts Cl− ions. Each chloride ion loses an electron, and the atoms pair to form Cl2."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Energy changes",
    q: "Which statement describes an exothermic reaction?",
    choices: ["Energy is transferred to the surroundings and the temperature rises", "Energy is taken in and the surroundings cool in every case of combustion", "The products always have more stored energy than the reactants", "No bonds are made or broken"],
    answer: 0,
    why: "In an exothermic reaction the energy released in forming bonds is greater than the energy used to break bonds. The surplus heats the surroundings."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Energy changes",
    q: "Which process is endothermic?",
    choices: ["Thermal decomposition of calcium carbonate", "Combustion of methane", "Neutralisation of a strong acid by a strong alkali", "Burning of hydrogen"],
    answer: 0,
    why: "Calcium carbonate must be heated continuously to decompose it into calcium oxide and carbon dioxide, so the reaction takes in energy. Combustion and strong-acid neutralisation release energy."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Rate",
    q: "Why does increasing the temperature increase the rate of a reaction?",
    choices: ["Particles collide more often and more of the collisions reach the activation energy", "The activation energy becomes zero", "Particles stop moving", "The reaction changes from exothermic to endothermic"],
    answer: 0,
    why: "A higher temperature gives particles more kinetic energy. Collisions are more frequent, and a larger fraction of them have energy greater than or equal to the activation energy."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Rate",
    q: "How does a catalyst increase the rate of a reaction?",
    choices: ["It provides an alternative pathway with a lower activation energy", "It is used up as a reactant", "It increases the mass of the products", "It cools the particles so they stick"],
    answer: 0,
    why: "A catalyst is not consumed overall and does not change the products. It lowers the activation energy so a greater proportion of collisions are successful."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Rate",
    q: "Why does powdered calcium carbonate react faster with acid than a single lump of the same mass?",
    choices: ["The powder has a larger surface area", "The powder has a smaller surface area", "The lump contains a catalyst", "The acid is more concentrated only around the lump"],
    answer: 0,
    why: "Powdering exposes more particles of the solid to the acid at the same time. More collisions can occur each second, so the rate increases."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Equilibrium",
    q: "What is true of a reversible reaction at dynamic equilibrium in a closed system?",
    choices: ["The forward and reverse reactions continue at equal rates", "Both reactions have stopped", "Only the forward reaction continues", "The concentrations keep rising forever"],
    answer: 0,
    why: "At equilibrium the rates of the forward and reverse reactions are equal, so concentrations stay constant. The reactions have not stopped."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Organic",
    q: "Which formula matches the general formula of an alkane?",
    choices: ["CnH2n+2", "CnH2n", "CnH2n−2", "CnHn"],
    answer: 0,
    why: "Alkanes are saturated hydrocarbons with only single carbon-carbon bonds. Their general formula is CnH2n+2."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Organic",
    q: "How can bromine water distinguish an alkene from an alkane?",
    choices: ["An alkene decolourises bromine water; an alkane does not", "An alkane turns bromine water green", "Both decolourise it at the same rate in the dark", "Bromine water has no reaction with any hydrocarbon"],
    answer: 0,
    why: "The C=C bond of an alkene undergoes addition with bromine, removing the brown colour. A saturated alkane does not react with bromine water under the same conditions."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Organic",
    q: "During fractional distillation of crude oil, which hydrocarbons collect nearer the top of the column?",
    choices: ["Those with shorter chains and lower boiling points", "Those with the longest chains and highest boiling points", "Only salts", "Only water"],
    answer: 0,
    why: "The column is hotter at the bottom and cooler at the top. Shorter hydrocarbons boil at lower temperatures and rise further before they condense."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Organic",
    q: "What are the products of the complete combustion of a hydrocarbon in plenty of oxygen?",
    choices: ["Carbon dioxide and water", "Carbon monoxide and soot only", "Hydrogen and carbon only", "Sulfur dioxide"],
    answer: 0,
    why: "Complete combustion oxidises all the carbon to carbon dioxide and all the hydrogen to water. A limited oxygen supply gives incomplete combustion and carbon monoxide."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atmosphere",
    q: "Which pair is the closest description of dry air today?",
    choices: ["About 78% nitrogen and 21% oxygen", "About 78% oxygen and 21% nitrogen", "About 50% carbon dioxide and 50% oxygen", "Pure oxygen"],
    answer: 0,
    why: "The present atmosphere is mostly nitrogen, with about one fifth oxygen. Carbon dioxide, argon and other gases make up the small remainder."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Atmosphere",
    q: "Which gases are greenhouse gases?",
    choices: ["Carbon dioxide, methane and water vapour", "Nitrogen and argon only", "Oxygen only", "Helium and neon"],
    answer: 0,
    why: "Carbon dioxide, methane and water vapour absorb infrared radiation emitted by the Earth. Extra carbon dioxide and methane strengthen this greenhouse effect."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Analysis",
    q: "In paper chromatography a spot travels 3.0 cm and the solvent front travels 6.0 cm. What is the Rf value?",
    choices: ["0.50", "2.0", "3.0", "9.0"],
    answer: 0,
    why: "Rf is the distance moved by the spot divided by the distance moved by the solvent. 3.0 ÷ 6.0 = 0.50."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Analysis",
    q: "Which test shows that a gas is hydrogen?",
    choices: ["A lighted splint gives a squeaky pop", "Limewater turns milky", "A glowing splint relights", "Damp blue litmus turns red and is then bleached"],
    answer: 0,
    why: "Hydrogen burns rapidly with oxygen, producing the squeaky pop with a lighted splint. Limewater tests for carbon dioxide, and a glowing splint tests for oxygen."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Analysis",
    q: "Which test shows that a gas is carbon dioxide?",
    choices: ["Limewater turns milky", "A glowing splint relights", "A lighted splint gives a squeaky pop", "The gas bleaches damp litmus and is green"],
    answer: 0,
    why: "Carbon dioxide reacts with calcium hydroxide in limewater to form insoluble calcium carbonate. The white precipitate makes the limewater look milky."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Analysis",
    q: "Which test shows that a gas is oxygen?",
    choices: ["It relights a glowing splint", "It turns limewater milky", "It gives a squeaky pop", "It is green and bleaches litmus"],
    answer: 0,
    why: "Oxygen supports combustion, so a glowing wooden splint bursts back into flame. This distinguishes it from carbon dioxide and hydrogen."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Using resources",
    q: "What does potable water mean?",
    choices: ["Water that is safe to drink", "Water that is chemically pure with no dissolved ions", "Water that must contain salt", "Water that has not been filtered"],
    answer: 0,
    why: "Potable water is safe for people to drink, but it may still contain harmless dissolved substances. It is not the same as pure water."
  },
  {
    tags: ["gcse-chem", "upper-chem", "waec-chem"],
    topic: "Using resources",
    q: "Why is recycling aluminium often preferred to extracting it from ore every time?",
    choices: ["It saves finite ore and usually uses less energy than extraction", "It increases the amount of bauxite mined", "Aluminium cannot be melted", "Recycling produces more carbon dioxide by definition"],
    answer: 0,
    why: "Aluminium ore is a finite resource, and electrolysis of the ore needs a great deal of electricity. Melting and reusing aluminium avoids repeating that extraction."
  },
  {
    tags: ["waec-chem"],
    topic: "Chemical changes",
    q: "Which conditions are needed for iron to rust?",
    choices: ["Oxygen and water", "Oxygen only, with no water", "Water only, with no oxygen", "Nitrogen only"],
    answer: 0,
    why: "Rusting is the corrosion of iron in the presence of both oxygen and water. Removing either oxygen or water prevents rust."
  },
  {
    tags: ["waec-chem"],
    topic: "Chemical changes",
    q: "What causes temporary hardness in water?",
    choices: ["Dissolved calcium or magnesium hydrogencarbonates", "Dissolved sodium chloride only", "Pure distilled water", "Dissolved oxygen only"],
    answer: 0,
    why: "Temporary hardness is due to calcium or magnesium hydrogencarbonates. Boiling decomposes them and removes this type of hardness."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atomic structure",
    q: "An atom of chlorine has atomic number 17. What is its electron arrangement?",
    choices: ["2,8,7", "2,8,8", "2,7,8", "8,8,1"],
    answer: 0,
    why: "Seventeen electrons fill as 2, then 8, leaving 7 in the outer shell. The arrangement is 2,8,7."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atomic structure",
    q: "How many neutrons are in an atom of sodium-23? (Atomic number of sodium = 11.)",
    choices: ["12", "11", "23", "34"],
    answer: 0,
    why: "The mass number 23 is protons plus neutrons, and the atomic number gives 11 protons. Neutrons = 23 − 11 = 12."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atomic structure",
    q: "Chlorine-35 and chlorine-37 are isotopes. What do their atoms share?",
    choices: ["17 protons", "The same mass number", "The same number of neutrons", "37 electrons in each neutral atom"],
    answer: 0,
    why: "Both are chlorine, so both have atomic number 17 and therefore 17 protons. They differ in neutron number and mass number."
  },
  {
    tags: ["jamb-chem"],
    topic: "Redox",
    q: "In terms of electrons, what is oxidation?",
    choices: ["Loss of electrons", "Gain of electrons", "Gain of protons only", "Loss of neutrons"],
    answer: 0,
    why: "Oxidation is loss of electrons and reduction is gain of electrons. The mnemonic OIL RIG records that pair of definitions."
  },
  {
    tags: ["jamb-chem"],
    topic: "Redox",
    q: "What happens to an oxidising agent during a redox reaction?",
    choices: ["It is reduced", "It is oxidised", "It loses its nucleus", "It becomes a noble gas"],
    answer: 0,
    why: "An oxidising agent accepts electrons from another substance. By gaining electrons it is itself reduced."
  },
  {
    tags: ["jamb-chem"],
    topic: "Bonding",
    q: "Why do ionic compounds conduct electricity when molten but not when solid?",
    choices: ["Ions can move in the melt but are fixed in the solid lattice", "Electrons are free in the solid but not in the melt", "The solid contains no ions", "Melting removes the charges"],
    answer: 0,
    why: "A solid ionic lattice holds the ions in place, so they cannot carry charge. Melting frees the ions to move towards the electrodes."
  },
  {
    tags: ["jamb-chem"],
    topic: "Bonding",
    q: "Why do many simple molecular substances have low melting points?",
    choices: ["The forces between molecules are weak", "The covalent bonds inside the molecules are broken at a low temperature in every case", "They are made of ions", "They have giant metallic structures"],
    answer: 0,
    why: "Melting a simple molecular substance overcomes the weak intermolecular forces, not the strong covalent bonds inside each molecule. Those intermolecular forces need relatively little energy."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "How many particles are in 2 mol of a substance? (Avogadro constant = 6.02 × 10²³ mol⁻¹.)",
    choices: ["1.204 × 10²⁴", "6.02 × 10²³", "3.01 × 10²³", "1.204 × 10²³"],
    answer: 0,
    why: "One mole contains 6.02 × 10²³ particles. Two moles contain 2 × 6.02 × 10²³ = 1.204 × 10²⁴ particles."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "What is the percentage by mass of carbon in methane, CH4? (Ar: C = 12, H = 1.)",
    choices: ["75%", "25%", "12%", "80%"],
    answer: 0,
    why: "The relative formula mass of CH4 is 16, of which 12 is carbon. (12 ÷ 16) × 100 = 75%."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "At room temperature and pressure, one mole of a gas occupies 24 dm³. What volume does 2 mol occupy?",
    choices: ["48 dm³", "12 dm³", "24 dm³", "2 dm³"],
    answer: 0,
    why: "Volume is proportional to the amount of gas at the same temperature and pressure. 2 × 24 dm³ = 48 dm³."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "What is the mass of 0.25 mol of calcium carbonate? (Mr of CaCO3 = 100.)",
    choices: ["25 g", "50 g", "100 g", "4 g"],
    answer: 0,
    why: "Mass = moles × Mr. 0.25 × 100 = 25 g."
  },
  {
    tags: ["jamb-chem"],
    topic: "Periodic table",
    q: "Chlorine gas is passed into potassium iodide solution. What is observed, and why?",
    choices: ["A brown colour appears because chlorine displaces iodine", "Nothing happens because iodine is more reactive", "A white precipitate of sodium chloride forms", "Hydrogen is released"],
    answer: 0,
    why: "Chlorine is more reactive than iodine and oxidises iodide ions. The displaced iodine gives a brown colour in solution."
  },
  {
    tags: ["jamb-chem"],
    topic: "Analysis",
    q: "A salt is warmed with sodium hydroxide and a gas turns damp red litmus blue. Which gas is released?",
    choices: ["Ammonia", "Carbon dioxide", "Hydrogen chloride", "Sulfur dioxide"],
    answer: 0,
    why: "Ammonium salts react with warm alkali to release ammonia. Ammonia is alkaline and turns damp red litmus blue."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "Which functional group is present in an alkanol such as ethanol?",
    choices: ["−OH", "−COOH", "C=C only", "−NH2"],
    answer: 0,
    why: "Alkanols are alcohols and contain the hydroxyl group, −OH, joined to a carbon chain. Alkanoic acids contain −COOH."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "Which functional group is present in ethanoic acid?",
    choices: ["−COOH", "−OH as the only group on an alkane chain", "C=C", "−Cl"],
    answer: 0,
    why: "Ethanoic acid is a carboxylic acid, also called an alkanoic acid. Its functional group is the carboxyl group, −COOH."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "What are the products of the fermentation of glucose by yeast?",
    choices: ["Ethanol and carbon dioxide", "Ethene and hydrogen", "Methane and oxygen", "Ethanoic acid and chlorine"],
    answer: 0,
    why: "Yeast enzymes convert glucose to ethanol and carbon dioxide in the absence of air. This is fermentation."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "What is the purpose of cracking a long-chain alkane?",
    choices: ["To make shorter alkanes and alkenes that are in greater demand", "To turn the alkane into a metal", "To remove all carbon atoms", "To make the hydrocarbon saturated without breaking bonds"],
    answer: 0,
    why: "Cracking uses heat and a catalyst to break long hydrocarbon molecules. The shorter alkanes are useful fuels, and the alkenes are useful for making polymers."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "What type of polymerisation converts ethene into poly(ethene)?",
    choices: ["Addition polymerisation", "Condensation with loss of water from every ethene", "Neutralisation", "Fermentation"],
    answer: 0,
    why: "The C=C bonds of ethene open and the molecules join into a long chain. No small molecule is eliminated, so the process is addition polymerisation."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atmosphere",
    q: "Which gases are the main cause of acid rain when they dissolve in rainwater?",
    choices: ["Sulfur dioxide and oxides of nitrogen", "Nitrogen and argon", "Helium and neon", "Oxygen only"],
    answer: 0,
    why: "Sulfur dioxide and nitrogen oxides form acidic solutions in water. Those acids fall as acid rain."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atmosphere",
    q: "What is one useful change that a catalytic converter makes to exhaust gases?",
    choices: ["It converts carbon monoxide and nitrogen monoxide into carbon dioxide and nitrogen", "It turns carbon dioxide into carbon monoxide", "It produces sulfur dioxide from oxygen", "It removes all nitrogen from the air"],
    answer: 0,
    why: "The catalyst helps carbon monoxide and nitrogen monoxide react. The products, carbon dioxide and nitrogen, are less directly poisonous than the reactants."
  },
  {
    tags: ["jamb-chem"],
    topic: "Electrolysis",
    q: "What is produced at the cathode when concentrated sodium chloride solution is electrolysed with inert electrodes?",
    choices: ["Hydrogen", "Chlorine", "Sodium metal", "Oxygen"],
    answer: 0,
    why: "Hydrogen ions are discharged at the cathode in preference to sodium ions in aqueous solution. Chlorine is produced at the anode, and sodium hydroxide remains in solution."
  },
  {
    tags: ["jamb-chem"],
    topic: "Rate",
    q: "Why does a more concentrated acid react faster with magnesium ribbon?",
    choices: ["There are more acid particles in a given volume, so successful collisions are more frequent", "The magnesium atoms stop moving", "The activation energy increases", "The acid becomes a catalyst"],
    answer: 0,
    why: "Higher concentration means acid particles are closer together. They collide with the metal surface more often, increasing the rate."
  },
  {
    tags: ["jamb-chem"],
    topic: "Equilibrium",
    q: "For N2(g) + 3H2(g) ⇌ 2NH3(g), what does an increase in pressure do to the position of equilibrium?",
    choices: ["It shifts the position towards ammonia", "It shifts the position towards nitrogen and hydrogen", "It has no effect because all species are gases", "It stops the reverse reaction forever"],
    answer: 0,
    why: "The forward reaction converts 4 moles of gas into 2 moles of gas. Increasing the pressure favours the side with fewer gas moles, which is the ammonia side."
  },
  {
    tags: ["jamb-chem"],
    topic: "Energy",
    q: "What does a negative enthalpy change show?",
    choices: ["The reaction is exothermic", "The reaction is endothermic", "The reaction cannot happen", "No bonds are broken"],
    answer: 0,
    why: "Enthalpy change is measured as the energy of the products minus the energy of the reactants for the system. A negative value means energy has been released to the surroundings."
  },
  {
    tags: ["jamb-chem"],
    topic: "Periodic table",
    q: "Which statement about the halogens is correct as the group is descended?",
    choices: ["Reactivity decreases and boiling point increases", "Reactivity increases and boiling point decreases", "Both reactivity and boiling point stay constant", "They become metals at chlorine"],
    answer: 0,
    why: "It becomes harder for a halogen atom to gain an electron as the outer shell gets further from the nucleus, so reactivity falls. Larger molecules have stronger intermolecular forces, so boiling point rises."
  },
  {
    tags: ["jamb-chem"],
    topic: "Bonding",
    q: "Why is an alloy often harder than the pure metal it is based on?",
    choices: ["Differently sized atoms distort the layers and stop them sliding", "The alloy has no electrons", "The layers become perfectly regular", "All metallic bonds are removed"],
    answer: 0,
    why: "In a pure metal, layers of identical ions can slide. Atoms of another size disrupt the layers, so a larger force is needed to make them slide."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "What is the relative formula mass of calcium hydroxide, Ca(OH)2? (Ar: Ca = 40, O = 16, H = 1.)",
    choices: ["74", "57", "58", "97"],
    answer: 0,
    why: "Ca(OH)2 contains one Ca, two O and two H. 40 + (2 × 16) + (2 × 1) = 74."
  },
  {
    tags: ["jamb-chem"],
    topic: "Chemical changes",
    q: "Which ion makes a solution acidic?",
    choices: ["H+", "OH−", "Na+", "Cl− by itself in pure water"],
    answer: 0,
    why: "Acids release hydrogen ions, H+, in solution. A higher concentration of H+ gives a lower pH."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "What is the name of the saturated hydrocarbon with two carbon atoms?",
    choices: ["Ethane", "Ethene", "Methane", "Ethyne"],
    answer: 0,
    why: "The prefix eth- means two carbon atoms, and -ane means a saturated alkane. Ethane is C2H6; ethene is the unsaturated molecule C2H4."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "Which gas is the main product, other than water, when ethanol burns completely?",
    choices: ["Carbon dioxide", "Carbon monoxide as the only carbon product", "Hydrogen", "Sulfur dioxide"],
    answer: 0,
    why: "Ethanol is C2H5OH. Complete combustion in plenty of oxygen produces carbon dioxide and water."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atomic structure",
    q: "Which particle has a relative charge of −1 and a very small mass?",
    choices: ["Electron", "Proton", "Neutron", "Nucleus"],
    answer: 0,
    why: "An electron carries a charge of −1 and its mass is about 1/1840 of a proton, so it is treated as almost zero on the relative-mass scale. Protons and neutrons each have relative mass 1."
  },
  {
    tags: ["jamb-chem"],
    topic: "Periodic table",
    q: "Which element is a transition metal?",
    choices: ["Iron", "Sodium", "Chlorine", "Argon"],
    answer: 0,
    why: "Iron is in the central block of the periodic table and is a transition metal. Sodium is an alkali metal, chlorine a halogen and argon a noble gas."
  },
  {
    tags: ["jamb-chem"],
    topic: "Chemical changes",
    q: "What salt is formed when zinc oxide reacts with sulfuric acid?",
    choices: ["Zinc sulfate", "Zinc chloride", "Sodium sulfate", "Zinc nitrate"],
    answer: 0,
    why: "The salt takes the metal from the base and the non-metal part from the acid. Sulfuric acid produces a sulfate, so the salt is zinc sulfate."
  },
  {
    tags: ["jamb-chem"],
    topic: "Rate",
    q: "What is the activation energy of a reaction?",
    choices: ["The minimum energy particles need in order to react", "The energy released by every exothermic reaction", "The temperature of the room", "The mass of the catalyst"],
    answer: 0,
    why: "Particles must collide with at least the activation energy if the collision is to be successful. A catalyst works by lowering that minimum energy."
  },
  {
    tags: ["jamb-chem"],
    topic: "Using resources",
    q: "Which material is a finite resource?",
    choices: ["Crude oil", "Sunlight", "Wind", "The flow of a river used for hydroelectricity"],
    answer: 0,
    why: "Crude oil was formed over a very long time and is being used much faster than it can be replaced. Sunlight, wind and flowing water are renewable energy sources."
  },
  {
    tags: ["jamb-chem"],
    topic: "Analysis",
    q: "A flame test gives a lilac colour. Which ion is present?",
    choices: ["Potassium", "Sodium", "Calcium", "Copper"],
    answer: 0,
    why: "Potassium ions give a lilac flame. Sodium gives yellow, calcium orange-red, and copper green-blue."
  },
  {
    tags: ["jamb-chem"],
    topic: "Analysis",
    q: "Sodium hydroxide solution is added to a solution containing Cu2+ ions. What is seen?",
    choices: ["A blue precipitate", "A white precipitate that dissolves in excess", "A brown gas", "No change, because copper ions are colourless"],
    answer: 0,
    why: "Copper(II) ions react with hydroxide ions to form copper(II) hydroxide. That precipitate is blue."
  },
  {
    tags: ["jamb-chem"],
    topic: "Organic",
    q: "What is the molecular formula of propene?",
    choices: ["C3H6", "C3H8", "C2H4", "C3H4"],
    answer: 0,
    why: "Propene has three carbon atoms and one C=C bond, so it is an alkene with formula CnH2n. For n = 3 the formula is C3H6."
  },
  {
    tags: ["jamb-chem"],
    topic: "Bonding",
    q: "Why does sodium chloride have a high melting point?",
    choices: ["Strong electrostatic forces hold the ions in a giant lattice", "Weak forces exist between small molecules", "It is a gas at room temperature", "The ions are not charged"],
    answer: 0,
    why: "Sodium chloride is a giant ionic lattice. A large amount of energy is needed to overcome the attractions between Na+ and Cl− ions."
  },
  {
    tags: ["jamb-chem"],
    topic: "Atmosphere",
    q: "Which human activity increases the amount of carbon dioxide in the atmosphere?",
    choices: ["Burning fossil fuels", "Planting trees that are then left to grow", "Using a catalytic converter to remove carbon monoxide only", "Dissolving salt in water"],
    answer: 0,
    why: "Combustion of coal, oil and natural gas releases carbon dioxide that had been stored in the fuels. Growing trees remove carbon dioxide while they photosynthesise."
  },
  {
    tags: ["jamb-chem"],
    topic: "Quantitative",
    q: "A sample of 4.0 g of hydrogen reacts completely with oxygen. How many moles of H2 is this? (Mr of H2 = 2.)",
    choices: ["2.0 mol", "4.0 mol", "8.0 mol", "0.5 mol"],
    answer: 0,
    why: "Moles of hydrogen molecules equal mass divided by Mr. 4.0 ÷ 2 = 2.0 mol."
  },
  {
    tags: ["alevel-chem"],
    topic: "Equilibria",
    q: "For H2(g) + I2(g) ⇌ 2HI(g), the equilibrium concentrations are [H2] = 0.20, [I2] = 0.20 and [HI] = 0.80 mol/dm³. What is Kc?",
    choices: ["16", "4", "0.25", "8"],
    answer: 0,
    why: "Kc = [HI]² / ([H2][I2]) = 0.80² / (0.20 × 0.20). That is 0.64 / 0.04 = 16."
  },
  {
    tags: ["alevel-chem"],
    topic: "Amount of substance",
    q: "Use R = 8.0 J mol⁻¹ K⁻¹. What amount of gas is in a container at 1.0 × 10⁵ Pa, volume 0.024 m³ and temperature 300 K?",
    choices: ["1.0 mol", "0.50 mol", "2.0 mol", "8.0 mol"],
    answer: 0,
    why: "From PV = nRT, n = PV/RT = (1.0 × 10⁵ × 0.024) / (8.0 × 300). The numerator is 2400 and the denominator is 2400, so n = 1.0 mol."
  },
  {
    tags: ["alevel-chem"],
    topic: "Periodicity",
    q: "Why does the first ionisation energy generally increase across Period 3 from sodium to argon?",
    choices: ["Nuclear charge increases while shielding by inner shells stays similar", "Atoms gain a new shell with each step", "The number of protons decreases", "All the elements become metals"],
    answer: 0,
    why: "Across the period, protons are added and electrons enter the same shell, so shielding does not increase much. The outer electron is attracted more strongly and is harder to remove."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What type of mechanism takes place when hydrogen bromide adds to ethene?",
    choices: ["Electrophilic addition", "Nucleophilic substitution", "Free-radical substitution", "Elimination"],
    answer: 0,
    why: "The C=C bond is electron-rich and is attacked by an electrophile. HBr adds across the double bond by electrophilic addition."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "Bromoethane is warmed with aqueous potassium hydroxide. What type of mechanism changes it into ethanol?",
    choices: ["Nucleophilic substitution", "Electrophilic addition", "Free-radical substitution", "Electrophilic substitution"],
    answer: 0,
    why: "The hydroxide ion is a nucleophile and donates a lone pair to the carbon attached to bromine. Bromide leaves, so the reaction is nucleophilic substitution."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What conditions and mechanism are used when chlorine substitutes into methane?",
    choices: ["Ultraviolet light and free-radical substitution", "Cold aqueous alkali and nucleophilic substitution", "A nickel catalyst and addition", "Acidified dichromate and oxidation"],
    answer: 0,
    why: "Ultraviolet light splits chlorine into chlorine radicals. Those radicals substitute hydrogen atoms in methane by a free-radical chain reaction."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "A primary alcohol is heated under reflux with acidified potassium dichromate. What organic product is obtained?",
    choices: ["A carboxylic acid", "A ketone that cannot be oxidised further", "An alkene only", "An unchanged tertiary alcohol"],
    answer: 0,
    why: "Acidified dichromate oxidises a primary alcohol first to an aldehyde and, under reflux, on to a carboxylic acid. Distillation would be used to collect the aldehyde before further oxidation."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What is formed when a secondary alcohol is oxidised by acidified potassium dichromate?",
    choices: ["A ketone", "A carboxylic acid directly with no ketone", "Carbon dioxide only", "A tertiary alcohol"],
    answer: 0,
    why: "A secondary alcohol has the OH on a carbon that is attached to two other carbons. Oxidation removes two hydrogen atoms and gives a ketone, which is not readily oxidised further by this reagent."
  },
  {
    tags: ["alevel-chem"],
    topic: "Equilibria",
    q: "What does a large value of Kc indicate about an equilibrium?",
    choices: ["The position lies well towards the products", "The position lies well towards the reactants", "The reaction has stopped", "The forward rate is zero"],
    answer: 0,
    why: "Kc is the ratio of product concentrations to reactant concentrations, each raised to its balancing number. A large Kc means products predominate at equilibrium."
  },
  {
    tags: ["alevel-chem"],
    topic: "Acids",
    q: "What is the pH of 0.010 mol/dm³ hydrochloric acid, assuming it is fully dissociated?",
    choices: ["2.0", "1.0", "0.010", "12"],
    answer: 0,
    why: "A strong acid is fully dissociated, so [H+] = 0.010 mol/dm³. pH = −log(0.010) = 2.0."
  },
  {
    tags: ["alevel-chem"],
    topic: "Acids",
    q: "At 298 K, Kw = 1.0 × 10⁻¹⁴ mol² dm⁻⁶. What is the pH of pure water?",
    choices: ["7", "1", "14", "0"],
    answer: 0,
    why: "In pure water [H+] = [OH−], and [H+][OH−] = 1.0 × 10⁻¹⁴, so [H+] = 1.0 × 10⁻⁷ mol/dm³. pH = −log(1.0 × 10⁻⁷) = 7."
  },
  {
    tags: ["alevel-chem"],
    topic: "Rate",
    q: "The rate equation of a reaction is rate = k[A]². What happens to the rate when [A] is doubled?",
    choices: ["It becomes four times as large", "It doubles", "It stays the same", "It is halved"],
    answer: 0,
    why: "The order with respect to A is 2, so rate depends on the square of [A]. Doubling [A] multiplies the rate by 2² = 4."
  },
  {
    tags: ["alevel-chem"],
    topic: "Energetics",
    q: "What does Hess's law state?",
    choices: ["The enthalpy change of a reaction is independent of the route taken", "Enthalpy change depends on the speed of the reaction", "Catalysts change the overall enthalpy change", "Bond breaking releases energy"],
    answer: 0,
    why: "Enthalpy is a state function, so only the start and finish matter. Any set of steps between the same reactants and products has the same total enthalpy change."
  },
  {
    tags: ["alevel-chem"],
    topic: "Energetics",
    q: "Using mean bond enthalpies H−H = 436, Cl−Cl = 242 and H−Cl = 431 kJ/mol, what is the enthalpy change for H2 + Cl2 → 2HCl?",
    choices: ["−184 kJ/mol", "+184 kJ/mol", "−431 kJ/mol", "+678 kJ/mol"],
    answer: 0,
    why: "Energy to break bonds is 436 + 242 = 678 kJ. Energy released in forming two H−Cl bonds is 2 × 431 = 862 kJ. ΔH = 678 − 862 = −184 kJ/mol."
  },
  {
    tags: ["alevel-chem"],
    topic: "Bonding",
    q: "What is the shape of a methane molecule, and what is the H−C−H bond angle?",
    choices: ["Tetrahedral, about 109.5°", "Linear, 180°", "Trigonal planar, 120°", "Bent, 90°"],
    answer: 0,
    why: "Carbon in methane has four bonding pairs and no lone pairs. The pairs repel equally and point to the corners of a tetrahedron, giving a bond angle of about 109.5°."
  },
  {
    tags: ["alevel-chem"],
    topic: "Bonding",
    q: "Why is the H−Cl bond polar?",
    choices: ["Chlorine is more electronegative than hydrogen, so the bonding electrons are pulled towards chlorine", "The two atoms have equal electronegativity", "Hydrogen gains a full negative charge of −2", "The bond is metallic"],
    answer: 0,
    why: "Electronegativity is the attraction of an atom for the electrons in a bond. Chlorine attracts the shared pair more strongly, giving H a partial positive charge and Cl a partial negative charge."
  },
  {
    tags: ["alevel-chem"],
    topic: "Redox",
    q: "What is the oxidation number of sulfur in H2SO4?",
    choices: ["+6", "+4", "+2", "−2"],
    answer: 0,
    why: "Hydrogen is +1 and each oxygen is −2, so the four oxygens contribute −8 and the two hydrogens contribute +2. The total must be zero, so sulfur is +6."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What is produced, together with water, when ethanoic acid reacts with ethanol in the presence of an acid catalyst?",
    choices: ["An ester", "An alkane", "A ketone with no other product", "A halogenoalkane"],
    answer: 0,
    why: "A carboxylic acid and an alcohol react by esterification to form an ester and water. The acid catalyst speeds the reversible reaction."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What is a nucleophile?",
    choices: ["An electron-pair donor", "An electron-pair acceptor", "A species with an unpaired electron only", "A proton donor in every case"],
    answer: 0,
    why: "A nucleophile is attracted to a region of positive charge and donates a lone pair to form a new bond. An electrophile is the electron-pair acceptor."
  },
  {
    tags: ["alevel-chem"],
    topic: "Organic",
    q: "What is an electrophile?",
    choices: ["An electron-pair acceptor", "An electron-pair donor", "A negative ion that always donates electrons", "A catalyst that is used up"],
    answer: 0,
    why: "An electrophile is electron-deficient and accepts a pair of electrons. Examples include H+ and the δ+ bromine atom in a polarised Br2 molecule."
  },
  {
    tags: ["alevel-chem"],
    topic: "Periodicity",
    q: "Why is the first ionisation energy of potassium lower than that of sodium?",
    choices: ["The outer electron in potassium is further from the nucleus and more shielded", "Potassium has fewer protons than sodium", "Potassium has no inner shells", "Potassium atoms are smaller"],
    answer: 0,
    why: "Potassium's outer electron is in a shell further out than sodium's, with more inner electrons shielding the nucleus. It is therefore easier to remove, despite the greater nuclear charge."
  },
  {
    tags: ["alevel-chem"],
    topic: "Energetics",
    q: "Which process is the standard enthalpy of combustion of an element or compound?",
    choices: ["Complete combustion of one mole in oxygen under standard conditions", "Melting of one mole", "Dissolving one mole in any volume of water", "Formation from ions in the gas phase"],
    answer: 0,
    why: "Standard enthalpy of combustion is the enthalpy change when one mole of a substance burns completely in oxygen under standard conditions. Water is formed as a liquid in the standard definition."
  },
  {
    tags: ["alevel-chem"],
    topic: "Equilibria",
    q: "For a reaction that is exothermic in the forward direction, what does an increase in temperature do?",
    choices: ["It shifts the equilibrium position towards the reactants", "It shifts the equilibrium position towards the products", "It changes Kc to zero", "It has no effect on the position"],
    answer: 0,
    why: "Raising the temperature favours the endothermic direction. For an exothermic forward reaction, that is the reverse direction, so reactants are favoured and Kc decreases."
  },
  {
    tags: ["alevel-chem"],
    topic: "Bonding",
    q: "What is the shape of a carbon dioxide molecule?",
    choices: ["Linear", "Tetrahedral", "Trigonal pyramidal", "Bent, like water"],
    answer: 0,
    why: "The carbon atom in CO2 has two regions of electron density, the two double bonds, and no lone pair. Those regions repel to opposite sides, giving a linear molecule with a bond angle of 180°."
  },
  {
    tags: ["jamb-chem"],
    topic: "Chemical changes",
    q: "Which substance is an alkali?",
    choices: ["Sodium hydroxide solution", "Dilute hydrochloric acid", "Pure water at pH 7", "Sodium chloride crystals"],
    answer: 0,
    why: "An alkali is a soluble base that releases hydroxide ions in water. Sodium hydroxide solution does this and has a pH above 7."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "Which energy store is filled when an object speeds up?",
    choices: ["The kinetic store", "The nuclear store", "The chemical store only", "The gravitational store, whatever the height"],
    answer: 0,
    why: "A faster object has more energy in its kinetic store. The kinetic energy depends on the mass and the speed."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "What does conservation of energy mean?",
    choices: ["Energy can be transferred and stored in different ways, but it is not created or destroyed", "Energy disappears when a lamp is switched off", "Useful energy is always 100%", "Heat can be created from nothing"],
    answer: 0,
    why: "The total energy of a closed system stays the same. A transfer changes the stores, but the energy is not lost from the system."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "A motor transfers 50 J and 30 J of that is useful. What is its efficiency?",
    choices: ["60%", "30%", "80%", "150%"],
    answer: 0,
    why: "Efficiency is useful output divided by total input. (30 ÷ 50) × 100 = 60%."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "What is the kinetic energy of a 2 kg mass moving at 3 m/s?",
    choices: ["9 J", "6 J", "18 J", "3 J"],
    answer: 0,
    why: "Kinetic energy is ½mv². ½ × 2 × 3² = 1 × 9 = 9 J."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "Take g as 10 N/kg. What is the gravitational potential energy gained by a 5 kg object lifted 4 m?",
    choices: ["200 J", "20 J", "50 J", "9 J"],
    answer: 0,
    why: "Gravitational potential energy gained is mgh. 5 × 10 × 4 = 200 J."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "A force of 20 N moves an object 5 m in the direction of the force. How much work is done?",
    choices: ["100 J", "4 J", "25 J", "15 J"],
    answer: 0,
    why: "Work done equals force multiplied by distance moved in the direction of the force. 20 × 5 = 100 J."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "A kettle transfers 600 J in 20 s. What is its power?",
    choices: ["30 W", "12 W", "620 W", "12000 W"],
    answer: 0,
    why: "Power is energy transferred per second. 600 ÷ 20 = 30 W."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "A current of 2 A passes through a component with a potential difference of 12 V. What is the power?",
    choices: ["24 W", "6 W", "14 W", "10 W"],
    answer: 0,
    why: "Electrical power is P = IV. 2 × 12 = 24 W."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "A 4 Ω resistor has a potential difference of 12 V across it. What is the current?",
    choices: ["3 A", "48 A", "8 A", "0.33 A"],
    answer: 0,
    why: "From V = IR, the current is V ÷ R. 12 ÷ 4 = 3 A."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "Resistors of 3 Ω and 6 Ω are connected in series. What is their total resistance?",
    choices: ["9 Ω", "2 Ω", "18 Ω", "3 Ω"],
    answer: 0,
    why: "Resistances in series add together. 3 + 6 = 9 Ω."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "What is true of the current in a single series circuit?",
    choices: ["It is the same at every point around the circuit", "It is used up as it passes each lamp", "It is different in every wire", "It equals the sum of the potential differences"],
    answer: 0,
    why: "Charge is conserved, so the current entering a component in series equals the current leaving it. The current is the same all the way round a single series loop."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "What is true of the potential difference across two resistors connected in parallel to a battery?",
    choices: ["Each resistor has the same potential difference as the battery", "The potential differences add to more than the battery voltage", "One resistor has no potential difference", "The currents must be equal even if the resistances differ"],
    answer: 0,
    why: "Parallel branches are connected across the same two points. Each branch therefore has the full battery potential difference."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "Two 4 Ω resistors are connected in parallel. What is the total resistance?",
    choices: ["2 Ω", "4 Ω", "8 Ω", "16 Ω"],
    answer: 0,
    why: "For two equal resistors in parallel, the total resistance is half of one of them. Using 1/R = 1/4 + 1/4 gives 1/R = 1/2, so R = 2 Ω."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Particle model",
    q: "A block has mass 240 g and volume 30 cm³. What is its density?",
    choices: ["8 g/cm³", "0.125 g/cm³", "210 g/cm³", "7200 g/cm³"],
    answer: 0,
    why: "Density is mass divided by volume. 240 ÷ 30 = 8 g/cm³."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Particle model",
    q: "A 2 kg block of a material has specific heat capacity 500 J/kg°C. How much energy raises its temperature by 4°C?",
    choices: ["4000 J", "1000 J", "250 J", "8000 J"],
    answer: 0,
    why: "The energy is mcΔθ. 2 × 500 × 4 = 4000 J."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Particle model",
    q: "What causes the pressure of a gas on the walls of its container?",
    choices: ["Particles colliding with the walls", "The walls expanding into the particles", "Electrons leaving the nucleus", "The gas changing into a solid"],
    answer: 0,
    why: "Gas particles move randomly and collide with the container. Each collision exerts a tiny force, and the total force on an area is the pressure."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Particle model",
    q: "Why does the pressure of a fixed mass of gas increase when it is heated at constant volume?",
    choices: ["The particles move faster and hit the walls more often and harder", "The particles stop colliding", "The volume increases even though it is fixed", "The particles join into one atom"],
    answer: 0,
    why: "A higher temperature means a higher average kinetic energy. Faster particles collide with the walls more frequently and with a greater change of momentum."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Atomic structure",
    q: "What did the large-angle scattering of a few alpha particles show Rutherford?",
    choices: ["The atom has a small, dense, positive nucleus", "The atom is a uniform ball of positive charge with no empty space", "Electrons are in the nucleus", "Atoms cannot be broken"],
    answer: 0,
    why: "Most alpha particles passed straight through, so the atom is mostly empty space. The few that bounced back had met a concentrated positive mass, the nucleus."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Atomic structure",
    q: "Which radiation is a helium nucleus and is stopped by a sheet of paper?",
    choices: ["Alpha", "Beta", "Gamma", "A radio wave"],
    answer: 0,
    why: "An alpha particle is two protons and two neutrons, the same as a helium nucleus. It is highly ionising and is stopped by paper or a few centimetres of air."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Atomic structure",
    q: "A sample's activity falls from 800 counts per minute to 100 counts per minute. How many half-lives have passed?",
    choices: ["3", "2", "4", "8"],
    answer: 0,
    why: "Each half-life halves the activity: 800 to 400, then 200, then 100. That is three half-lives."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Atomic structure",
    q: "Carbon-14 has atomic number 6. How many neutrons are in its nucleus?",
    choices: ["8", "6", "14", "20"],
    answer: 0,
    why: "The mass number is protons plus neutrons. Neutrons = 14 − 6 = 8."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "A resultant force of 10 N acts on a mass of 2 kg. What is the acceleration?",
    choices: ["5 m/s²", "20 m/s²", "8 m/s²", "12 m/s²"],
    answer: 0,
    why: "Newton's second law gives a = F ÷ m. 10 ÷ 2 = 5 m/s²."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "Take g as 10 N/kg. What is the weight of a 3 kg object?",
    choices: ["30 N", "3 N", "13 N", "0.3 N"],
    answer: 0,
    why: "Weight is mass multiplied by gravitational field strength. 3 × 10 = 30 N."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "An object travels 120 m in 8 s at steady speed. What is the speed?",
    choices: ["15 m/s", "960 m/s", "12 m/s", "128 m/s"],
    answer: 0,
    why: "Speed is distance divided by time. 120 ÷ 8 = 15 m/s."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "A velocity changes from 4 m/s to 10 m/s in 3 s. What is the acceleration?",
    choices: ["2 m/s²", "6 m/s²", "14 m/s²", "3 m/s²"],
    answer: 0,
    why: "Acceleration is change in velocity divided by time. (10 − 4) ÷ 3 = 2 m/s²."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "What is the stopping distance of a car?",
    choices: ["Thinking distance plus braking distance", "Braking distance only", "The length of the car", "Thinking distance minus braking distance"],
    answer: 0,
    why: "While the driver reacts, the car travels the thinking distance. It then travels the braking distance while slowing, and the two distances add to give the stopping distance."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "What happens to an object when the resultant force on it is zero?",
    choices: ["It stays at rest or continues at constant velocity", "It must accelerate", "It must move in a circle", "Its mass becomes zero"],
    answer: 0,
    why: "Newton's first law says a resultant force is needed to change motion. With zero resultant force the velocity, including a velocity of zero, does not change."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "What does Newton's third law say about a pair of interaction forces?",
    choices: ["They are equal in size, opposite in direction and act on different objects", "They act on the same object and cancel", "They are equal only if the objects have the same mass", "One force is always larger"],
    answer: 0,
    why: "When object A exerts a force on object B, object B exerts an equal and opposite force on A. The two forces are on different objects, so they do not cancel on one free-body diagram."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Waves",
    q: "A wave has frequency 50 Hz and wavelength 2 m. What is its speed?",
    choices: ["100 m/s", "25 m/s", "52 m/s", "48 m/s"],
    answer: 0,
    why: "Wave speed equals frequency multiplied by wavelength. 50 × 2 = 100 m/s."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Waves",
    q: "How do the oscillations in a transverse wave compare with the direction of energy transfer?",
    choices: ["They are perpendicular to it", "They are parallel to it", "They do not occur", "They travel backwards only"],
    answer: 0,
    why: "In a transverse wave the particles, or the field, oscillate at right angles to the direction the energy travels. Water ripples and light are examples. Sound is longitudinal."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Waves",
    q: "Which list gives the electromagnetic spectrum in order of increasing frequency?",
    choices: ["Radio, microwave, infrared, visible, ultraviolet, X-ray, gamma", "Gamma, X-ray, visible, radio", "Visible, radio, gamma, microwave", "Infrared, radio, ultraviolet, microwave"],
    answer: 0,
    why: "Radio waves have the lowest frequency and longest wavelength in the spectrum. Frequency then increases through microwave, infrared, visible, ultraviolet and X-ray to gamma radiation."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Waves",
    q: "A ray of light passes from air into glass. What happens to its direction if it is not along the normal?",
    choices: ["It bends towards the normal", "It bends away from the normal", "It is unchanged because glass and air are identical", "It always reflects with no refraction"],
    answer: 0,
    why: "Light slows down as it enters the optically denser glass. The ray therefore refracts towards the normal."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Magnetism",
    q: "What happens when two north poles of magnets are brought together?",
    choices: ["They repel", "They attract", "They always form a new south pole", "Nothing, because poles do not interact"],
    answer: 0,
    why: "Like poles repel and unlike poles attract. Two north poles therefore push apart."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Magnetism",
    q: "A current-carrying wire is placed in a magnetic field. What can the wire experience?",
    choices: ["A force, the motor effect", "A change of its protons into neutrons", "No effect unless the wire is wooden", "A loss of all its charge"],
    answer: 0,
    why: "A current in a magnetic field can experience a force at right angles to both the field and the current. This motor effect is used in electric motors."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Magnetism",
    q: "How can a potential difference be induced in a coil of wire?",
    choices: ["By moving a magnet into the coil", "By holding a magnet still inside the coil", "By painting the coil", "By cooling the coil with no magnet present"],
    answer: 0,
    why: "Electromagnetic induction needs a changing magnetic field through the coil. Moving a magnet in or out changes the field and induces a potential difference."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Magnetism",
    q: "A transformer has 100 turns on the primary coil and 200 turns on the secondary coil. The primary voltage is 12 V. What is the secondary voltage, assuming an ideal transformer?",
    choices: ["24 V", "6 V", "12 V", "200 V"],
    answer: 0,
    why: "For an ideal transformer, Vs/Vp = Ns/Np. Vs = 12 × (200/100) = 24 V."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Electricity",
    q: "Why is electrical energy transmitted on the National Grid at a high voltage?",
    choices: ["A high voltage means a low current for the same power, so less energy is wasted heating the cables", "A high voltage increases the current and the heating on purpose", "The cables only work above one million volts", "Transformers cannot change voltage"],
    answer: 0,
    why: "Power is current times voltage, so raising the voltage lowers the current needed. Heating in the cables depends on I²R, so a smaller current wastes less energy."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Particle model",
    q: "The specific latent heat of a substance is 400 kJ/kg. How much energy changes the state of 2 kg without a temperature change?",
    choices: ["800 kJ", "200 kJ", "400 kJ", "402 kJ"],
    answer: 0,
    why: "Energy for a change of state is mass multiplied by specific latent heat. 2 × 400 = 800 kJ."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "What is the momentum of a 3 kg object moving at 4 m/s?",
    choices: ["12 kg m/s", "7 kg m/s", "0.75 kg m/s", "48 kg m/s"],
    answer: 0,
    why: "Momentum is mass multiplied by velocity. 3 × 4 = 12 kg m/s."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Forces",
    q: "A spring has spring constant 40 N/m and is extended by 0.50 m within its elastic limit. What force is applied?",
    choices: ["20 N", "80 N", "40.5 N", "0.50 N"],
    answer: 0,
    why: "Hooke's law says F = kx while the spring is not past its limit of proportionality. 40 × 0.50 = 20 N."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "Which energy resource is renewable?",
    choices: ["Wind", "Coal", "Crude oil", "Natural gas"],
    answer: 0,
    why: "Wind is continually supplied and is not used up by generating electricity. Coal, oil and natural gas are finite fossil fuels."
  },
  {
    tags: ["gcse-phys", "upper-phys", "waec-phys"],
    topic: "Energy",
    q: "How does loft insulation reduce unwanted energy transfer from a house?",
    choices: ["It traps air and reduces conduction and convection through the roof space", "It increases the temperature difference on purpose", "It makes the roof a better radiator", "It removes all the air"],
    answer: 0,
    why: "The fibres trap air, which is a poor conductor, and stop that air circulating. Less thermal energy is transferred through the roof."
  },
  {
    tags: ["waec-phys"],
    topic: "Waves",
    q: "A sound pulse returns from a wall after 2.0 s. The speed of sound is 340 m/s. How far away is the wall?",
    choices: ["340 m", "680 m", "170 m", "2 m"],
    answer: 0,
    why: "The pulse travels to the wall and back, a total distance of 340 × 2.0 = 680 m. The wall is half of that distance, 340 m."
  },
  {
    tags: ["waec-phys"],
    topic: "Forces",
    q: "A force of 200 N acts on an area of 0.50 m². What is the pressure?",
    choices: ["400 Pa", "100 Pa", "200.5 Pa", "0.0025 Pa"],
    answer: 0,
    why: "Pressure is force divided by area. 200 ÷ 0.50 = 400 Pa."
  },
  {
    tags: ["jamb-phys"],
    topic: "Motion",
    q: "A car moves at a steady 20 m/s for 6 s. How far does it travel?",
    choices: ["120 m", "26 m", "3.3 m", "14 m"],
    answer: 0,
    why: "At constant speed, distance equals speed multiplied by time. 20 × 6 = 120 m."
  },
  {
    tags: ["jamb-phys"],
    topic: "Motion",
    q: "A stone is dropped from rest and falls with acceleration 10 m/s² for 3 s. What is its speed then?",
    choices: ["30 m/s", "13 m/s", "3 m/s", "10 m/s"],
    answer: 0,
    why: "From rest, v = at. 10 × 3 = 30 m/s."
  },
  {
    tags: ["jamb-phys"],
    topic: "Motion",
    q: "The velocity-time graph of a journey is a horizontal line. What does that show?",
    choices: ["Constant velocity and zero acceleration", "Constant acceleration", "The object is at rest", "Increasing speed"],
    answer: 0,
    why: "A horizontal line means velocity is not changing. The gradient, which is acceleration, is zero."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "A 4 kg trolley is accelerated at 3 m/s². What resultant force is needed?",
    choices: ["12 N", "7 N", "1.3 N", "0.75 N"],
    answer: 0,
    why: "Resultant force is mass times acceleration. 4 × 3 = 12 N."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "Take g as 10 m/s². What is the mass of an object that weighs 50 N?",
    choices: ["5 kg", "50 kg", "500 kg", "10 kg"],
    answer: 0,
    why: "Weight equals mg, so mass equals weight divided by g. 50 ÷ 10 = 5 kg."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "A uniform metre rule is pivoted at its centre. A 4 N weight hangs 20 cm to the left of the pivot. Where must a 2 N weight hang to balance it?",
    choices: ["40 cm to the right of the pivot", "20 cm to the right of the pivot", "10 cm to the right of the pivot", "80 cm to the left of the pivot"],
    answer: 0,
    why: "For balance, clockwise moment equals anticlockwise moment. 4 × 0.20 = 0.80 N m, so the 2 N weight must be 0.80 ÷ 2 = 0.40 m, or 40 cm, from the pivot on the other side."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "A 60 W lamp is switched on for 10 s. How much energy does it transfer?",
    choices: ["600 J", "6 J", "70 J", "50 J"],
    answer: 0,
    why: "Energy equals power multiplied by time. 60 × 10 = 600 J."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "Take g as 10 N/kg. A 2 kg book is lifted 3 m. How much work is done against gravity?",
    choices: ["60 J", "6 J", "5 J", "20 J"],
    answer: 0,
    why: "The force equals the weight, 2 × 10 = 20 N. Work done is 20 × 3 = 60 J."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "Three 2 Ω resistors are connected in series to a 6 V battery. What is the current?",
    choices: ["1 A", "3 A", "6 A", "12 A"],
    answer: 0,
    why: "The series resistance is 2 + 2 + 2 = 6 Ω. Current = 6 V ÷ 6 Ω = 1 A."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "A lamp carries 0.5 A when the potential difference across it is 6 V. What is its resistance?",
    choices: ["12 Ω", "3 Ω", "6.5 Ω", "0.08 Ω"],
    answer: 0,
    why: "Resistance is V ÷ I. 6 ÷ 0.5 = 12 Ω."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "In a parallel circuit, one branch carries 2 A and the other carries 3 A. What is the current from the battery?",
    choices: ["5 A", "1 A", "6 A", "1.5 A"],
    answer: 0,
    why: "The battery supplies the sum of the branch currents. 2 + 3 = 5 A."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "A heater has resistance 10 Ω and carries 2 A. What power does it transfer?",
    choices: ["40 W", "20 W", "5 W", "12 W"],
    answer: 0,
    why: "Power can be found from P = I²R. 2² × 10 = 40 W."
  },
  {
    tags: ["jamb-phys"],
    topic: "Particle model",
    q: "A liquid has mass 90 g and volume 100 cm³. What is its density?",
    choices: ["0.90 g/cm³", "1.1 g/cm³", "190 g/cm³", "10 g/cm³"],
    answer: 0,
    why: "Density is mass divided by volume. 90 ÷ 100 = 0.90 g/cm³."
  },
  {
    tags: ["jamb-phys"],
    topic: "Particle model",
    q: "What happens to the particles of a solid when it melts?",
    choices: ["They gain enough energy to move past one another while staying close", "They stop moving completely", "They become protons", "The spacing becomes that of a gas instantly with no energy input"],
    answer: 0,
    why: "Melting gives particles enough energy to overcome some of the forces holding them in fixed positions. They remain close together but can slide, which is the liquid state."
  },
  {
    tags: ["jamb-phys"],
    topic: "Atomic structure",
    q: "Which radiation is an electron emitted from a nucleus and is stopped by a few millimetres of aluminium?",
    choices: ["Beta", "Alpha", "Gamma", "Infrared"],
    answer: 0,
    why: "Beta radiation consists of fast electrons from the nucleus. It is more penetrating than alpha but is stopped by a thin sheet of aluminium."
  },
  {
    tags: ["jamb-phys"],
    topic: "Atomic structure",
    q: "The half-life of a sample is 5 hours. What fraction of the original nuclei remains after 15 hours?",
    choices: ["1/8", "1/2", "1/3", "1/15"],
    answer: 0,
    why: "Fifteen hours is 15 ÷ 5 = 3 half-lives. The remaining fraction is (1/2)³ = 1/8."
  },
  {
    tags: ["jamb-phys"],
    topic: "Atomic structure",
    q: "Which statement about gamma radiation is correct?",
    choices: ["It is electromagnetic radiation and is the most penetrating of alpha, beta and gamma", "It is a helium nucleus", "It is stopped by paper", "It has a charge of +2"],
    answer: 0,
    why: "Gamma rays are high-frequency electromagnetic waves with no charge and no mass. They need thick lead or concrete to be absorbed effectively."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "A wave travels at 12 m/s and has a wavelength of 3 m. What is its frequency?",
    choices: ["4 Hz", "36 Hz", "9 Hz", "15 Hz"],
    answer: 0,
    why: "Frequency is speed divided by wavelength. 12 ÷ 3 = 4 Hz."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "Which wave is longitudinal?",
    choices: ["Sound in air", "Light in a vacuum", "A ripple on water", "An X-ray"],
    answer: 0,
    why: "In a sound wave the air particles oscillate parallel to the direction the wave travels. Light, ripples and X-rays are transverse."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "Which electromagnetic wave is used to send a signal to a satellite?",
    choices: ["Microwaves", "Sound waves", "Alpha particles", "Ultrasound"],
    answer: 0,
    why: "Microwaves can pass through the atmosphere and are used for satellite communication. Sound and ultrasound need a material to travel through."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "What is the angle of incidence equal to in the law of reflection?",
    choices: ["The angle of reflection", "The angle of refraction in every case", "Twice the angle of reflection", "90° minus the wavelength"],
    answer: 0,
    why: "The law of reflection states that the angle of incidence equals the angle of reflection. Both angles are measured from the normal."
  },
  {
    tags: ["jamb-phys"],
    topic: "Magnetism",
    q: "Which material is suitable for the core of an electromagnet?",
    choices: ["Soft iron", "Wood", "Plastic", "Copper, because it stays permanently magnetised"],
    answer: 0,
    why: "Soft iron is easily magnetised when the current is on and loses most of its magnetism when the current is off. That makes it useful for a temporary electromagnet."
  },
  {
    tags: ["jamb-phys"],
    topic: "Magnetism",
    q: "What happens to the direction of the force on a motor coil if the current is reversed and the magnetic field is left unchanged?",
    choices: ["The force reverses", "The force stays in the same direction", "The force becomes zero for any current", "The magnet loses its poles"],
    answer: 0,
    why: "The motor-effect force is perpendicular to the current. Reversing the current reverses the force, which is how a motor can be reversed."
  },
  {
    tags: ["jamb-phys"],
    topic: "Magnetism",
    q: "A step-down transformer has 400 primary turns and 100 secondary turns. The input is 240 V. What is the ideal output voltage?",
    choices: ["60 V", "960 V", "240 V", "4 V"],
    answer: 0,
    why: "Vs = Vp × Ns/Np = 240 × 100/400. That equals 240 × 0.25 = 60 V."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "Which change wastes less energy as heat in a transmission cable?",
    choices: ["Sending the same power at a higher voltage and a lower current", "Sending the same power at a lower voltage and a higher current", "Using a thinner cable with a higher resistance on purpose", "Removing the insulation so the cable is shorter electrically"],
    answer: 0,
    why: "Cable heating is I²R. For a fixed power, increasing the voltage reduces the current and therefore reduces the heating."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "Two objects collide and no external resultant force acts. What is conserved?",
    choices: ["Total momentum", "The speed of each object separately", "The kinetic energy in every collision, including inelastic ones", "The mass of only the lighter object"],
    answer: 0,
    why: "If the resultant external force is zero, total momentum before the collision equals total momentum after it. Kinetic energy is conserved only in an elastic collision."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "A 2 kg object moving at 5 m/s has what momentum?",
    choices: ["10 kg m/s", "7 kg m/s", "2.5 kg m/s", "3 kg m/s"],
    answer: 0,
    why: "Momentum is mv. 2 × 5 = 10 kg m/s."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "A machine has an input of 200 J and wastes 50 J. What is the useful output?",
    choices: ["150 J", "250 J", "50 J", "4 J"],
    answer: 0,
    why: "Useful output is total input minus wasted energy. 200 − 50 = 150 J."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "What is the unit of electrical charge used in Q = It?",
    choices: ["Coulomb", "Watt", "Ohm", "Joule"],
    answer: 0,
    why: "Current is charge per second, so charge equals current multiplied by time and is measured in coulombs. One ampere flowing for one second transfers one coulomb."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "A current of 3 A flows for 4 s. How much charge passes a point?",
    choices: ["12 C", "0.75 C", "7 C", "1 C"],
    answer: 0,
    why: "Charge equals current multiplied by time. 3 × 4 = 12 C."
  },
  {
    tags: ["jamb-phys"],
    topic: "Particle model",
    q: "Why does a metal rod expand when it is heated?",
    choices: ["Its particles vibrate more and move a little further apart", "Its particles become fewer", "It gains protons", "The particles stop vibrating"],
    answer: 0,
    why: "Heating increases the vibration of the particles in the solid. The average separation increases slightly, so the rod expands."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "What is the time period of a wave with frequency 10 Hz?",
    choices: ["0.1 s", "10 s", "1 s", "100 s"],
    answer: 0,
    why: "The period is the reciprocal of the frequency. 1 ÷ 10 = 0.1 s."
  },
  {
    tags: ["jamb-phys"],
    topic: "Atomic structure",
    q: "An atom has 8 protons, 8 electrons and 10 neutrons. What is its mass number?",
    choices: ["18", "8", "16", "26"],
    answer: 0,
    why: "Mass number is the number of protons plus the number of neutrons. 8 + 10 = 18."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "Which row correctly names a non-renewable resource and a renewable resource?",
    choices: ["Coal and sunlight", "Wind and sunlight", "Coal and natural gas", "Wood from a sustained forest and wind"],
    answer: 0,
    why: "Coal is a fossil fuel and is non-renewable. Sunlight is continuously available and is renewable."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "A spring extends by 0.10 m when a 5 N force is applied, within the limit of proportionality. What is the spring constant?",
    choices: ["50 N/m", "0.50 N/m", "5.1 N/m", "0.02 N/m"],
    answer: 0,
    why: "From F = kx, k = F ÷ x. 5 ÷ 0.10 = 50 N/m."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "Which colour of visible light has the highest frequency?",
    choices: ["Violet", "Red", "Green", "Yellow"],
    answer: 0,
    why: "In the visible spectrum, violet has a higher frequency and shorter wavelength than the other colours listed. Red has the lowest frequency."
  },
  {
    tags: ["jamb-phys"],
    topic: "Electricity",
    q: "Why is a fuse fitted in a mains plug?",
    choices: ["It melts and breaks the circuit if the current is too large", "It increases the voltage", "It stores charge for later", "It changes alternating current into direct current"],
    answer: 0,
    why: "The fuse wire is designed to melt when the current exceeds its rating. Breaking the circuit protects the cable from overheating."
  },
  {
    tags: ["jamb-phys"],
    topic: "Magnetism",
    q: "What is the main advantage of an electromagnet over a permanent magnet in a scrapyard crane?",
    choices: ["It can be switched off so the load can be dropped", "It needs no current", "It repels all metals including plastic", "It cannot lift iron"],
    answer: 0,
    why: "An electromagnet is magnetic only while current flows. Switching the current off releases the scrap."
  },
  {
    tags: ["jamb-phys"],
    topic: "Motion",
    q: "A cyclist travels 2 km in 400 s. What is the average speed in m/s?",
    choices: ["5 m/s", "2 m/s", "8 m/s", "50 m/s"],
    answer: 0,
    why: "Two kilometres is 2000 m. Average speed is 2000 ÷ 400 = 5 m/s."
  },
  {
    tags: ["jamb-phys"],
    topic: "Forces",
    q: "Which force opposes motion between two solid surfaces that are sliding?",
    choices: ["Friction", "Upthrust in every dry contact", "Tension of a rope that is not present", "Magnetism of wood"],
    answer: 0,
    why: "Friction acts along the surfaces and opposes the relative sliding. It converts some kinetic energy into a thermal store."
  },
  {
    tags: ["jamb-phys"],
    topic: "Energy",
    q: "A ball is thrown upwards. What energy transfer occurs as it rises, if air resistance is ignored?",
    choices: ["Kinetic energy decreases and gravitational potential energy increases", "Both stores increase", "Gravitational potential energy decreases", "The total energy doubles"],
    answer: 0,
    why: "The ball slows down, so its kinetic store falls. It gains height, so its gravitational potential store increases by the same amount when air resistance is ignored."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "An object starts from rest and accelerates at 2 m/s² for 5 s. How far does it travel?",
    choices: ["25 m", "10 m", "50 m", "5 m"],
    answer: 0,
    why: "Use s = ut + ½at² with u = 0. s = ½ × 2 × 5² = 25 m."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "A car speeds up from 3 m/s to 11 m/s in 4 s at constant acceleration. What distance does it travel?",
    choices: ["28 m", "44 m", "14 m", "32 m"],
    answer: 0,
    why: "Use s = ((u + v)/2)t. s = ((3 + 11)/2) × 4 = 7 × 4 = 28 m."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "An object at 5 m/s accelerates at 2 m/s² over 6 m. What is its final speed?",
    choices: ["7 m/s", "9 m/s", "11 m/s", "13 m/s"],
    answer: 0,
    why: "Use v² = u² + 2as. v² = 25 + 2 × 2 × 6 = 49, so v = 7 m/s."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "A wire has resistance 8 Ω, length 4 m and cross-sectional area 2 × 10⁻⁶ m². What is its resistivity?",
    choices: ["4 × 10⁻⁶ Ω m", "1 × 10⁻⁶ Ω m", "16 × 10⁻⁶ Ω m", "4 Ω m"],
    answer: 0,
    why: "Resistivity ρ = RA/L. ρ = 8 × (2 × 10⁻⁶) / 4 = 4 × 10⁻⁶ Ω m."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "A potential divider has resistors of 2 Ω and 4 Ω in series across 12 V. What is the potential difference across the 4 Ω resistor?",
    choices: ["8 V", "4 V", "2 V", "6 V"],
    answer: 0,
    why: "The resistors share the voltage in proportion to their resistances. The 4 Ω resistor has 4/6 of 12 V, which is 8 V."
  },
  {
    tags: ["alevel-phys"],
    topic: "Waves",
    q: "Light in a medium meets a boundary at a critical angle of 30°. What is the refractive index of the medium relative to air?",
    choices: ["2", "0.5", "√3", "30"],
    answer: 0,
    why: "The refractive index is 1/sin c for a boundary with air. sin 30° = 0.5, so n = 1/0.5 = 2."
  },
  {
    tags: ["alevel-phys"],
    topic: "Quantum",
    q: "A photon of energy 5.0 eV hits a metal whose work function is 2.0 eV. What is the maximum kinetic energy of an emitted electron?",
    choices: ["3.0 eV", "7.0 eV", "2.5 eV", "10 eV"],
    answer: 0,
    why: "The photoelectric equation is KE max = photon energy − work function. 5.0 − 2.0 = 3.0 eV."
  },
  {
    tags: ["alevel-phys"],
    topic: "Waves",
    q: "For two-source interference, which path difference gives constructive interference?",
    choices: ["A whole number of wavelengths", "Half a wavelength", "A quarter of a wavelength", "An odd number of half wavelengths"],
    answer: 0,
    why: "Waves arriving in phase reinforce each other. A path difference of 0, λ, 2λ and so on keeps them in phase, whereas an odd number of half wavelengths gives destructive interference."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "A 2 kg object moving at 3 m/s sticks to a stationary 1 kg object. What is their common speed just after the collision?",
    choices: ["2 m/s", "3 m/s", "1 m/s", "6 m/s"],
    answer: 0,
    why: "Momentum is conserved: 2 × 3 = 6 kg m/s. The combined mass is 3 kg, so the common speed is 6 ÷ 3 = 2 m/s."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "A current of 3 A flows through a 4 Ω resistor. What is the power dissipated?",
    choices: ["36 W", "12 W", "7 W", "48 W"],
    answer: 0,
    why: "Power is I²R. 3² × 4 = 36 W."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "A cell has emf 12 V and internal resistance 2 Ω. What is the terminal potential difference when the current is 2 A?",
    choices: ["8 V", "12 V", "16 V", "4 V"],
    answer: 0,
    why: "The terminal potential difference is E − Ir. 12 − (2 × 2) = 8 V."
  },
  {
    tags: ["alevel-phys"],
    topic: "Quantum",
    q: "What happens to the energy of a photon if its frequency is doubled?",
    choices: ["The energy doubles", "The energy is halved", "The energy stays the same", "The energy becomes zero"],
    answer: 0,
    why: "Photon energy is E = hf, so energy is proportional to frequency. Doubling f doubles E."
  },
  {
    tags: ["alevel-phys"],
    topic: "Quantum",
    q: "How does the de Broglie wavelength of a particle change if its momentum increases?",
    choices: ["The wavelength decreases", "The wavelength increases", "The wavelength is unchanged", "The wavelength becomes equal to the mass"],
    answer: 0,
    why: "The de Broglie relation is λ = h/p. A larger momentum gives a smaller wavelength."
  },
  {
    tags: ["alevel-phys"],
    topic: "Nuclear",
    q: "A sample has decay constant 0.10 s⁻¹ and contains 200 undecayed nuclei. What is its activity?",
    choices: ["20 Bq", "2000 Bq", "0.10 Bq", "2 Bq"],
    answer: 0,
    why: "Activity is λN. 0.10 × 200 = 20 decays per second, or 20 Bq."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "A 2 kg mass moves at 3 m/s in a circle of radius 1 m. What is the centripetal force?",
    choices: ["18 N", "6 N", "9 N", "3 N"],
    answer: 0,
    why: "Centripetal force is mv²/r. 2 × 3² / 1 = 18 N."
  },
  {
    tags: ["alevel-phys"],
    topic: "Waves",
    q: "The amplitude of a wave doubles and the frequency stays the same. What happens to its intensity?",
    choices: ["It becomes four times as large", "It doubles", "It is unchanged", "It is halved"],
    answer: 0,
    why: "Intensity is proportional to the square of the amplitude. Doubling the amplitude multiplies the intensity by 4."
  },
  {
    tags: ["alevel-phys"],
    topic: "Nuclear",
    q: "A uranium-238 nucleus emits an alpha particle. What are the mass number and atomic number of the daughter nucleus?",
    choices: ["234 and 90", "238 and 90", "234 and 92", "236 and 91"],
    answer: 0,
    why: "An alpha particle removes 4 from the mass number and 2 from the atomic number. Uranium-238 has atomic number 92, so the daughter is 234 and 90."
  },
  {
    tags: ["alevel-phys"],
    topic: "Nuclear",
    q: "What happens to the atomic number and mass number of a nucleus when it emits a beta-minus particle?",
    choices: ["Atomic number increases by 1 and mass number stays the same", "Both decrease by 1", "Mass number decreases by 4", "Atomic number stays the same and mass number increases by 1"],
    answer: 0,
    why: "Beta-minus decay turns a neutron into a proton and emits an electron. The proton number rises by one, while the number of nucleons is unchanged."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "A 0.20 kg ball moving at 4.0 m/s is stopped in 0.10 s. What is the average force on the ball?",
    choices: ["8.0 N", "0.80 N", "2.0 N", "40 N"],
    answer: 0,
    why: "The change in momentum is 0.20 × 4.0 = 0.80 kg m/s. Average force is change in momentum divided by time, 0.80 ÷ 0.10 = 8.0 N."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "Two resistors, 6 Ω and 3 Ω, are connected in parallel. What is the combined resistance?",
    choices: ["2 Ω", "9 Ω", "4.5 Ω", "18 Ω"],
    answer: 0,
    why: "1/R = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2. Therefore R = 2 Ω."
  },
  {
    tags: ["alevel-phys"],
    topic: "Waves",
    q: "A stationary wave has nodes 0.25 m apart. What is the wavelength?",
    choices: ["0.50 m", "0.25 m", "0.125 m", "1.0 m"],
    answer: 0,
    why: "Adjacent nodes are half a wavelength apart. The wavelength is 2 × 0.25 = 0.50 m."
  },
  {
    tags: ["alevel-phys"],
    topic: "Quantum",
    q: "Why is there a threshold frequency in the photoelectric effect?",
    choices: ["A photon must have at least the work-function energy before an electron can be emitted", "Electrons are emitted only when the light is very dim", "Intensity, not frequency, decides whether emission occurs", "All frequencies emit electrons but with the same kinetic energy"],
    answer: 0,
    why: "One photon gives its energy to one electron. If hf is less than the work function, the electron is not emitted, however many such photons arrive."
  },
  {
    tags: ["alevel-phys"],
    topic: "Mechanics",
    q: "An object of weight 40 N floats. What upthrust acts on it?",
    choices: ["40 N", "0 N", "20 N", "80 N"],
    answer: 0,
    why: "A floating object is in equilibrium, so the upthrust equals the weight. The upthrust is 40 N upwards."
  },
  {
    tags: ["jamb-phys"],
    topic: "Waves",
    q: "A ray hits a mirror with an angle of incidence of 35°. What is the angle of reflection?",
    choices: ["35°", "55°", "70°", "145°"],
    answer: 0,
    why: "The law of reflection says the angle of reflection equals the angle of incidence. Both are 35° when measured from the normal."
  },
  {
    tags: ["alevel-phys"],
    topic: "Electricity",
    q: "A charge of 4.0 C passes a point in 2.0 s. What is the current?",
    choices: ["2.0 A", "8.0 A", "0.50 A", "6.0 A"],
    answer: 0,
    why: "Current is the rate of flow of charge, I = Q/t. 4.0 ÷ 2.0 = 2.0 A."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which part of the blood carries dissolved glucose?",
    choices: ["Plasma", "Platelets", "Red blood cells only", "The cell wall"],
    answer: 0,
    why: "Plasma is the liquid part of the blood and transports dissolved substances such as glucose. Red cells are specialised for oxygen, and platelets help clotting."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "What is the formula of sodium chloride?",
    choices: ["NaCl", "NaCl2", "SoCl", "Na2Cl"],
    answer: 0,
    why: "A sodium ion is Na+ and a chloride ion is Cl−. One of each makes a neutral compound, so the formula is NaCl."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "What is the SI unit of force?",
    choices: ["Newton", "Joule", "Watt", "Pascal"],
    answer: 0,
    why: "Force is measured in newtons. One newton is the force that gives a mass of one kilogram an acceleration of one metre per second squared."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which organ pumps blood around the body?",
    choices: ["Heart", "Lung", "Stomach", "Kidney"],
    answer: 0,
    why: "The heart is a muscular pump with four chambers in humans. It pushes blood through the arteries to the lungs and the rest of the body."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "What is the pH of a neutral aqueous solution at room temperature?",
    choices: ["7", "1", "14", "0"],
    answer: 0,
    why: "A neutral solution has equal concentrations of hydrogen ions and hydroxide ions. At room temperature that balance is pH 7."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "What is the unit of electrical resistance?",
    choices: ["Ohm", "Ampere", "Volt", "Coulomb"],
    answer: 0,
    why: "Resistance is measured in ohms. It tells how many volts are needed for a current of one ampere."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which process in a green leaf produces glucose?",
    choices: ["Photosynthesis", "Transpiration", "Excretion of urea", "Blood clotting"],
    answer: 0,
    why: "Photosynthesis uses light energy to convert carbon dioxide and water into glucose. Oxygen is released at the same time."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "Which particle in an atom has no electrical charge?",
    choices: ["Neutron", "Proton", "Electron", "A positive ion"],
    answer: 0,
    why: "A neutron is neutral. A proton has charge +1 and an electron has charge −1."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "What is the unit of frequency?",
    choices: ["Hertz", "Metre", "Newton", "Joule"],
    answer: 0,
    why: "Frequency is the number of waves passing a point each second. One hertz means one wave per second."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Where is the DNA of a bacterial cell found?",
    choices: ["Free in the cytoplasm, not inside a nucleus", "Inside a cellulose nucleus", "Only in the cell wall", "In chloroplasts"],
    answer: 0,
    why: "Bacteria are prokaryotes and do not have a membrane-bound nucleus. Their chromosomal DNA lies in the cytoplasm."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "What is the chemical symbol for iron?",
    choices: ["Fe", "Ir", "I", "In"],
    answer: 0,
    why: "The symbol Fe comes from the Latin name ferrum. Ir is iridium, I is iodine and In is indium."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "Which quantity is measured in pascals?",
    choices: ["Pressure", "Speed", "Mass", "Current"],
    answer: 0,
    why: "One pascal is a pressure of one newton on one square metre. Pressure equals force divided by area."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which gas is present in a larger proportion in exhaled air than in inhaled air?",
    choices: ["Carbon dioxide", "Oxygen", "Nitrogen as the gas that has increased the most", "Helium"],
    answer: 0,
    why: "Respiring cells produce carbon dioxide, which is carried to the lungs and breathed out. Exhaled air therefore contains more carbon dioxide and less oxygen than inhaled air."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "Which element has the symbol O?",
    choices: ["Oxygen", "Gold", "Osmium only as the school symbol", "Hydrogen"],
    answer: 0,
    why: "The symbol O stands for oxygen. Gold is Au and hydrogen is H."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "What is the unit of energy?",
    choices: ["Joule", "Newton", "Watt", "Ampere"],
    answer: 0,
    why: "Energy is measured in joules. One joule is the work done when a force of one newton moves through one metre."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "What is a producer in a food chain?",
    choices: ["An organism that makes its own organic food", "An animal that eats only meat", "A fungus that feeds on dead wood", "A gas in the atmosphere"],
    answer: 0,
    why: "Producers, usually green plants, make glucose by photosynthesis. Other organisms depend on that food."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "Which change is a physical change?",
    choices: ["Ice melting", "Wood burning", "Iron rusting", "A firework exploding in a chemical reaction"],
    answer: 0,
    why: "Melting changes the state of water but does not make a new substance. Burning, rusting and the reaction in a firework produce new chemical substances."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "Which quantity is measured in amperes?",
    choices: ["Current", "Resistance", "Energy", "Force"],
    answer: 0,
    why: "Current is the rate of flow of charge and is measured in amperes. Resistance is measured in ohms and energy in joules."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which part of the eye controls the size of the pupil?",
    choices: ["Iris", "Lens only as a coloured ring", "Retina", "Optic nerve"],
    answer: 0,
    why: "The iris is the coloured muscle around the pupil. It changes the pupil size to control how much light enters the eye."
  },
  {
    tags: ["gcse-combined"],
    topic: "Chemistry",
    q: "What is the chemical formula of water?",
    choices: ["H2O", "HO2", "CO2", "NaOH"],
    answer: 0,
    why: "A water molecule contains two hydrogen atoms and one oxygen atom. Its formula is H2O."
  },
  {
    tags: ["gcse-combined"],
    topic: "Physics",
    q: "What does a voltmeter measure, and how is it connected?",
    choices: ["Potential difference, in parallel with the component", "Current, in series with the component", "Resistance, in place of the battery", "Mass, in series"],
    answer: 0,
    why: "A voltmeter measures potential difference and is connected in parallel so that it senses the voltage across a component. An ammeter measures current and is connected in series."
  },
  {
    tags: ["gcse-combined"],
    topic: "Biology",
    q: "Which gas is required for aerobic respiration?",
    choices: ["Oxygen", "Nitrogen", "Hydrogen", "Chlorine"],
    answer: 0,
    why: "Aerobic respiration uses oxygen to release energy from glucose. Carbon dioxide and water are produced."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Algorithms",
    q: "What is an algorithm?",
    choices: ["A precise sequence of steps for solving a problem", "A physical computer only", "A type of malware", "A picture stored as pixels"],
    answer: 0,
    why: "An algorithm is a finite set of clear instructions that can be followed to solve a problem or complete a task. It can be written in pseudocode or a programming language."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Abstraction",
    q: "What is abstraction in computing?",
    choices: ["Removing unnecessary detail so the important features remain", "Adding every possible detail to a model", "Converting text into sound", "Deleting a program permanently"],
    answer: 0,
    why: "Abstraction hides details that are not needed for the current problem. A map, for example, keeps roads and leaves out the colour of every building."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Algorithms",
    q: "What is decomposition?",
    choices: ["Breaking a problem into smaller sub-problems", "Joining two networks with no plan", "Compressing a file by deleting all data", "Changing binary into a picture automatically"],
    answer: 0,
    why: "Decomposition splits a large problem into parts that are easier to solve. Each part can then be designed and tested separately."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Data representation",
    q: "What is the denary value of the binary number 1010?",
    choices: ["10", "12", "5", "8"],
    answer: 0,
    why: "The bits are worth 8, 4, 2 and 1. 1010 is 8 + 0 + 2 + 0 = 10."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Data representation",
    q: "What is the denary value of the hexadecimal number 1A?",
    choices: ["26", "16", "10", "27"],
    answer: 0,
    why: "In hexadecimal, A stands for 10 and the place values are powers of 16. 1 × 16 + 10 = 26."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Boolean logic",
    q: "What is the result of 1 AND 0?",
    choices: ["0", "1", "2", "10"],
    answer: 0,
    why: "AND gives 1 only when both inputs are 1. Because one input is 0, the output is 0."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Boolean logic",
    q: "What is the result of 1 OR 0?",
    choices: ["1", "0", "2", "10"],
    answer: 0,
    why: "OR gives 1 when at least one input is 1. Here the first input is 1, so the output is 1."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Boolean logic",
    q: "What is the result of NOT 1?",
    choices: ["0", "1", "2", "11"],
    answer: 0,
    why: "NOT reverses a single Boolean value. NOT 1 is 0, and NOT 0 is 1."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Data representation",
    q: "What is a character set such as Unicode used for?",
    choices: ["Representing letters and symbols as numbers", "Measuring the speed of a processor", "Encrypting a disk with no key", "Connecting a printer cable"],
    answer: 0,
    why: "Computers store characters as binary numbers. A character set agrees which number stands for each letter, digit or symbol."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Networks",
    q: "Which description best fits a LAN?",
    choices: ["A network on one site, such as a school", "A network that must cover several countries", "A single computer with no connections", "A type of printer ink"],
    answer: 0,
    why: "A local area network joins devices over a small geographical area, often one building or site. A wide area network covers a much larger area."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Networks",
    q: "What is the role of an IP address?",
    choices: ["It identifies a device on a network", "It stores a photograph", "It is a programming loop", "It measures temperature"],
    answer: 0,
    why: "An Internet Protocol address is a numerical label for a device on a network. Routers use it to deliver packets to the right destination."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Networks",
    q: "What happens to a message in packet switching?",
    choices: ["It is split into packets that can travel independently", "It must stay as one unbroken electrical signal on a single wire", "It is converted into a printed book", "It is deleted before it is sent"],
    answer: 0,
    why: "Packet switching divides data into packets, each with addressing information. The packets may take different routes and are reassembled at the destination."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Cybersecurity",
    q: "What is phishing?",
    choices: ["A fake message that tries to trick someone into revealing personal information", "A method of sorting numbers", "A type of lossless compression", "A hardware port on a router"],
    answer: 0,
    why: "Phishing uses a message or website that pretends to be trustworthy. Its aim is to obtain data such as passwords, not to improve security."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Cybersecurity",
    q: "What does encryption do to data?",
    choices: ["It scrambles the data so that it can be read with the correct key", "It deletes the data", "It prints the data", "It makes the data public to every user"],
    answer: 0,
    why: "Encryption converts readable data into a form that is not meaningful without the key. Authorised users decrypt it back to the original."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Cybersecurity",
    q: "Which password is strongest?",
    choices: ["A long password mixing letters, digits and symbols", "The word password", "The user's birthday as six digits", "The same word repeated twice"],
    answer: 0,
    why: "A long mixture of character types is harder to guess than a common word or a date. Reusing a short predictable password makes an account easier to break into."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Ethical and legal issues",
    q: "What does copyright protect?",
    choices: ["The creator's rights in an original work such as software or music", "Every idea that has never been written down", "The right to copy any file without permission", "Only hardware, never software"],
    answer: 0,
    why: "Copyright gives the creator control over copying and distributing an original work. Using software or media without permission can breach that right."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Programming",
    q: "What is a variable?",
    choices: ["A named location that stores a value which can change", "A fixed picture on the screen", "A network cable", "A type of virus"],
    answer: 0,
    why: "A variable has a name and holds data while a program runs. The program can read the value and replace it."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Programming",
    q: "What does selection do in a program?",
    choices: ["It chooses which instructions to run, for example with IF", "It always repeats a block forever", "It stores a file on disk", "It draws a circle"],
    answer: 0,
    why: "Selection uses a condition to decide which path to follow. An IF statement is the usual way to write that choice."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Programming",
    q: "What is iteration?",
    choices: ["Repeating a set of instructions", "Choosing between two files by name only", "Switching a computer off", "A single assignment that never repeats"],
    answer: 0,
    why: "Iteration is a loop. The instructions inside the loop run again until a condition says to stop, or for a set number of times."
  },
  {
    tags: ["gcse-cs", "upper-cs", "waec-cs"],
    topic: "Programming",
    q: "What is a subroutine?",
    choices: ["A named block of code that can be called when needed", "A broken cable", "The main memory of the computer", "A type of pixel"],
    answer: 0,
    why: "A subroutine, procedure or function groups instructions under a name. Calling the name runs those instructions without copying them at every point."
  },
  {
    tags: ["gcse-cs"],
    topic: "Algorithms",
    q: "Why must data be sorted before a binary search?",
    choices: ["The search repeatedly discards half of the remaining data using the order", "Binary search only works on pictures", "Sorting makes the search check every item twice", "Binary search cannot use numbers"],
    answer: 0,
    why: "Binary search compares the target with the middle item and then looks only in the half where the target could lie. That decision is valid only when the data are in order."
  },
  {
    tags: ["gcse-cs"],
    topic: "Data representation",
    q: "What is the difference between lossy and lossless compression?",
    choices: ["Lossy compression permanently discards some data; lossless compression does not", "Both methods delete the file", "Lossless compression always reduces quality on purpose", "Lossy compression can rebuild every original bit"],
    answer: 0,
    why: "Lossless compression can restore the exact original data. Lossy compression removes data that may not be noticed, so the original cannot be perfectly restored."
  },
  {
    tags: ["jamb-cs"],
    topic: "Data representation",
    q: "What is the denary value of the binary number 1101?",
    choices: ["13", "11", "14", "7"],
    answer: 0,
    why: "The place values are 8, 4, 2 and 1. 1101 is 8 + 4 + 0 + 1 = 13."
  },
  {
    tags: ["jamb-cs"],
    topic: "Data representation",
    q: "What is the denary value of hexadecimal FF?",
    choices: ["255", "15", "240", "30"],
    answer: 0,
    why: "F is 15 in denary, and the places are 16 and 1. 15 × 16 + 15 = 255."
  },
  {
    tags: ["jamb-cs"],
    topic: "Architecture",
    q: "Which sequence describes the fetch-execute cycle at a simple level?",
    choices: ["Fetch an instruction, decode it, then execute it", "Execute, then invent the instruction", "Print, scan, delete", "Compress, encrypt, discard"],
    answer: 0,
    why: "The processor fetches the next instruction from memory, decodes what it means and then carries it out. The cycle then repeats."
  },
  {
    tags: ["jamb-cs"],
    topic: "Architecture",
    q: "Which memory loses its contents when the power is switched off?",
    choices: ["RAM", "A CD-ROM that has already been written", "A magnetic hard disk", "ROM"],
    answer: 0,
    why: "RAM is volatile working memory, so its data disappear without power. ROM and typical secondary storage keep their contents."
  },
  {
    tags: ["jamb-cs"],
    topic: "Systems",
    q: "What is one job of an operating system?",
    choices: ["Managing files, memory and input or output devices", "Replacing the need for any hardware", "Acting as a spreadsheet formula only", "Providing the mains electricity"],
    answer: 0,
    why: "The operating system controls hardware and provides services to programs. File management, memory management and device control are part of that work."
  },
  {
    tags: ["jamb-cs"],
    topic: "Networks",
    q: "What is a protocol?",
    choices: ["A set of rules for communication", "A type of monitor", "A sorting algorithm", "A password by itself"],
    answer: 0,
    why: "Devices need agreed rules if they are to exchange data. A protocol defines those rules, such as how a message is formatted."
  },
  {
    tags: ["jamb-cs"],
    topic: "Networks",
    q: "What does the Domain Name System do?",
    choices: ["It translates a domain name into an IP address", "It compresses videos", "It writes program code", "It checks spelling"],
    answer: 0,
    why: "People use names such as a school website address, while networks use IP addresses. DNS looks up the name and returns the matching address."
  },
  {
    tags: ["jamb-cs"],
    topic: "Cybersecurity",
    q: "What is a firewall used for?",
    choices: ["Filtering network traffic according to rules", "Cooling the processor", "Increasing the font size", "Sorting an array"],
    answer: 0,
    why: "A firewall allows or blocks traffic based on rules. It is one control that reduces unwanted connections."
  },
  {
    tags: ["jamb-cs"],
    topic: "Programming",
    q: "What is an array?",
    choices: ["A collection of items stored under one name and accessed by an index", "A single Boolean value only", "A network cable", "A type of printer"],
    answer: 0,
    why: "An array groups related values so they can be processed with a loop. Each item is reached by its index."
  },
  {
    tags: ["jamb-cs"],
    topic: "Programming",
    q: "A program stores a whole number such as 42. Which data type is most suitable?",
    choices: ["Integer", "Boolean", "Character image", "Date of a picture"],
    answer: 0,
    why: "An integer type stores whole numbers. A Boolean stores true or false, not a number such as 42."
  },
  {
    tags: ["jamb-cs"],
    topic: "Architecture",
    q: "What is the main difference between RAM and ROM?",
    choices: ["RAM is volatile working memory; ROM keeps permanent instructions", "Both lose all data when power is removed", "ROM is used only for photographs", "RAM cannot be read"],
    answer: 0,
    why: "RAM holds programs and data while the computer is running and is volatile. ROM keeps its contents, such as start-up instructions, without power."
  },
  {
    tags: ["jamb-cs"],
    topic: "Networks",
    q: "What does bandwidth describe?",
    choices: ["How much data can be transferred in a given time", "The physical colour of a cable", "The number of keys on a keyboard", "The size of a pixel"],
    answer: 0,
    why: "Bandwidth is the amount of data a connection can carry per second. A higher bandwidth can transfer a file more quickly."
  },
  {
    tags: ["jamb-cs"],
    topic: "Data representation",
    q: "How many bits are in one byte?",
    choices: ["8", "2", "4", "16"],
    answer: 0,
    why: "A byte is a group of eight bits. Larger memory sizes are built from bytes."
  },
  {
    tags: ["jamb-cs"],
    topic: "Algorithms",
    q: "A linear search looks for the value 7 in the list 2, 9, 7, 4. How many comparisons are needed to find it if the search starts at the left?",
    choices: ["3", "1", "4", "2"],
    answer: 0,
    why: "The search checks 2, then 9, then 7. The target is found on the third comparison."
  },
  {
    tags: ["jamb-cs"],
    topic: "Ethical and legal issues",
    q: "Which action respects another person's personal data?",
    choices: ["Collecting only the data that is needed and keeping it secure", "Posting someone's password on a noticeboard", "Sharing medical records with strangers for entertainment", "Keeping data forever with no purpose"],
    answer: 0,
    why: "Personal data should be limited to what is necessary and protected from unauthorised access. Publishing a password or private records without a proper reason is a misuse."
  },
  {
    tags: ["jamb-cs"],
    topic: "Programming",
    q: "What is a Boolean value?",
    choices: ["A value that is either true or false", "Any whole number", "A picture", "A sound file"],
    answer: 0,
    why: "Boolean data have only two states, true and false. They are used in conditions that control selection and loops."
  },
  {
    tags: ["jamb-cs"],
    topic: "Cybersecurity",
    q: "What is malware?",
    choices: ["Software designed to harm or misuse a computer system", "A backup copy of a file", "A sorting method", "A type of monitor"],
    answer: 0,
    why: "Malware is a general name for harmful software such as viruses and ransomware. It is installed or run without the user's proper consent and can damage data or steal it."
  },
  {
    tags: ["alevel-cs"],
    topic: "OOP",
    q: "In object-oriented programming, what is a class?",
    choices: ["A template that defines the attributes and methods of a type of object", "One particular object already stored in memory", "A network packet", "A Boolean operator"],
    answer: 0,
    why: "A class describes the data and behaviour that objects of that type will have. An object is a specific instance created from the class."
  },
  {
    tags: ["alevel-cs"],
    topic: "OOP",
    q: "What is encapsulation?",
    choices: ["Keeping an object's data private and accessing it through methods", "Copying all data into every subclass with no control", "Storing only global variables", "Removing all methods from a class"],
    answer: 0,
    why: "Encapsulation hides internal data and allows it to be changed through defined methods. That protects the data from uncontrolled changes."
  },
  {
    tags: ["alevel-cs"],
    topic: "OOP",
    q: "What does inheritance allow?",
    choices: ["A subclass to reuse and extend the attributes and methods of a superclass", "Two unrelated files to share a printer cable", "A class to delete the operating system", "An object to have no attributes"],
    answer: 0,
    why: "A subclass inherits the features of its superclass and can add or override behaviour. This reuses code and models an is-a relationship."
  },
  {
    tags: ["alevel-cs"],
    topic: "OOP",
    q: "What is polymorphism in programming?",
    choices: ["The same method name can cause different behaviour for different objects", "Every method must have a different name in every class", "A variable cannot change type", "A class cannot have methods"],
    answer: 0,
    why: "Polymorphism lets a method call be answered in a way that depends on the object's class. Subclasses can provide their own versions of a method."
  },
  {
    tags: ["alevel-cs"],
    topic: "Data structures",
    q: "Which structure is last in, first out?",
    choices: ["Stack", "Queue", "Binary search on an unsorted list", "A relational table"],
    answer: 0,
    why: "A stack pushes items on top and pops the most recent item first. A queue is first in, first out."
  },
  {
    tags: ["alevel-cs"],
    topic: "Data structures",
    q: "Which structure removes items in the same order they arrived?",
    choices: ["Queue", "Stack", "A set of unrelated variables with no order", "A single integer"],
    answer: 0,
    why: "A queue is first in, first out. The item that has been waiting longest is removed next."
  },
  {
    tags: ["alevel-cs"],
    topic: "Databases",
    q: "What is the aim of database normalisation?",
    choices: ["To reduce unnecessary repetition of data", "To store every fact in one cell with no structure", "To delete primary keys", "To make every field a duplicate"],
    answer: 0,
    why: "Normalisation organises tables so that the same fact is not stored in many places. That reduces update anomalies and wasted space."
  },
  {
    tags: ["alevel-cs"],
    topic: "Databases",
    q: "What does the SQL statement SELECT Name FROM Student WHERE Age > 16 return?",
    choices: ["The names of students older than 16", "Every column of every student", "The names of students aged 16 or under", "A new table called Age"],
    answer: 0,
    why: "SELECT Name chooses the Name column, and WHERE Age > 16 keeps only those rows. Students aged 16 or younger are excluded."
  },
  {
    tags: ["alevel-cs"],
    topic: "Databases",
    q: "What is a foreign key?",
    choices: ["A field that refers to the primary key of another table", "A password for the database administrator", "A key that is never allowed to repeat inside its own table by definition in every design", "An index of images"],
    answer: 0,
    why: "A foreign key stores values that match the primary key of a related table. It creates the link between the tables."
  },
  {
    tags: ["alevel-cs"],
    topic: "Networks",
    q: "In a client-server network, what does the server do?",
    choices: ["It provides a service, such as files or web pages, to clients", "It is a computer that cannot send data", "It replaces every client", "It is only a printer"],
    answer: 0,
    why: "Clients request services and the server responds. A file server, for example, stores files that clients can open."
  },
  {
    tags: ["alevel-cs"],
    topic: "Networks",
    q: "What is the difference between symmetric and asymmetric encryption?",
    choices: ["Symmetric encryption uses the same key to encrypt and decrypt; asymmetric encryption uses a related public and private key pair", "Both methods use no keys", "Asymmetric encryption cannot be decrypted", "Symmetric encryption publishes its secret key on purpose"],
    answer: 0,
    why: "With a symmetric cipher, both sides share one secret key. Asymmetric encryption uses a public key for encryption and a matching private key for decryption, or the reverse for a signature."
  },
  {
    tags: ["alevel-cs"],
    topic: "Algorithms",
    q: "A linear search checks each of n items in the worst case. What is its time complexity?",
    choices: ["O(n)", "O(1)", "O(log n)", "O(n²) for every linear search"],
    answer: 0,
    why: "In the worst case the target is last or missing, so every item is checked once. The work grows in proportion to n, which is O(n)."
  },
  {
    tags: ["alevel-cs"],
    topic: "Programming",
    q: "What is recursion?",
    choices: ["A subroutine that calls itself in order to solve a smaller version of the problem", "A loop that is not allowed to end", "A database key", "A network collision"],
    answer: 0,
    why: "A recursive subroutine calls itself with a simpler input and must have a base case that stops the calls. The results are then combined to solve the original problem."
  },
  {
    tags: ["alevel-cs"],
    topic: "Data representation",
    q: "In 8-bit two's complement, what bit pattern represents −1?",
    choices: ["11111111", "10000000", "00000001", "01111111"],
    answer: 0,
    why: "Positive 1 is 00000001. Inverting the bits gives 11111110, and adding 1 gives 11111111, which is −1."
  },
  {
    tags: ["alevel-cs"],
    topic: "Ethical and legal issues",
    q: "Why can a biased training set be an ethical problem for an automated decision system?",
    choices: ["The system can repeat unfair patterns that were present in the data", "Bias makes the computer run faster", "A training set cannot affect outputs", "Bias only changes the screen colour"],
    answer: 0,
    why: "The system learns from the examples it is given. If those examples treat a group unfairly, later decisions can reproduce that unfairness."
  },
  {
    tags: ["alevel-cs"],
    topic: "Architecture",
    q: "What is the purpose of a cache in a processor system?",
    choices: ["To keep a small amount of frequently used data where it can be accessed quickly", "To replace the hard disk with paper", "To slow every memory read", "To store only deleted files"],
    answer: 0,
    why: "Cache is fast memory close to the processor. Holding recently or frequently used instructions and data there reduces waiting for slower main memory."
  },
  {
    tags: ["alevel-cs"],
    topic: "Programming",
    q: "A stack contains the values 3 then 5, with 5 on top. Pop is called once. What value is returned, and what is left on top?",
    choices: ["5 is returned and 3 is left on top", "3 is returned and 5 is left", "Both values are returned together", "The stack is unchanged"],
    answer: 0,
    why: "A stack returns the most recently pushed item. Popping removes 5, so 3 becomes the new top."
  },
  {
    tags: ["alevel-cs"],
    topic: "Databases",
    q: "What does a primary key do?",
    choices: ["It uniquely identifies each record in a table", "It encrypts the whole database", "It stores a duplicate of every row", "It is optional and may be blank in every row"],
    answer: 0,
    why: "Each record needs a value that no other record in the table shares. The primary key provides that unique identifier."
  },
  {
    tags: ["jamb-cs"],
    topic: "Programming",
    q: "What is the output of this idea: set total to 0, then add 4, then add 6?",
    choices: ["10", "46", "2", "24"],
    answer: 0,
    why: "The variable total starts at 0. Adding 4 makes 4, and adding 6 makes 10."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Tectonics",
    q: "What happens at a constructive plate boundary?",
    choices: ["Plates move apart and magma can rise to form new crust", "Plates only slide past each other", "One plate always sinks with no magma", "Plates are locked and cannot move"],
    answer: 0,
    why: "At a constructive, or divergent, boundary the plates separate. Magma rises into the gap and cools to form new oceanic crust, as along the Mid-Atlantic Ridge."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Tectonics",
    q: "Why are volcanoes and earthquakes common at a destructive plate boundary?",
    choices: ["An oceanic plate is forced down into the mantle and the overriding plate is deformed", "The plates move apart and no rock melts", "The boundary is only under ice sheets", "Weathering alone creates the volcanoes"],
    answer: 0,
    why: "At a destructive boundary the denser oceanic plate is subducted. Melting and the sudden release of strain produce volcanoes and earthquakes, as where the Nazca plate meets the South American plate."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Tectonics",
    q: "What is typical of a conservative plate boundary?",
    choices: ["Plates slide past each other and earthquakes occur", "New crust is made in a wide rift with no earthquakes", "A deep ocean trench forms because both plates sink", "Only gentle lava flows occur and no shaking"],
    answer: 0,
    why: "At a conservative boundary crust is neither created nor destroyed; the plates grind past each other. Friction causes earthquakes, as along the San Andreas Fault."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Tectonics",
    q: "What is the difference between the focus and the epicentre of an earthquake?",
    choices: ["The focus is where the earthquake starts underground; the epicentre is the point on the surface above it", "They are two names for the same point on the surface", "The epicentre is always deeper than the focus", "The focus is a volcano crater"],
    answer: 0,
    why: "The focus, or hypocentre, is the point of rupture inside the Earth. The epicentre lies directly above it on the surface and is often where shaking is reported first."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "Which process is hydraulic action in a river?",
    choices: ["The force of the water itself wearing the bed and banks", "Rocks rubbing against each other and becoming smaller", "Acid in the water dissolving limestone", "Pebbles scraping the bed like sandpaper"],
    answer: 0,
    why: "Hydraulic action is erosion by the sheer force and pressure of moving water. Abrasion is scraping by the load, attrition is particles hitting each other, and solution is chemical dissolving."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "Which method of transport involves large stones rolling along the river bed?",
    choices: ["Traction", "Suspension", "Solution", "Evaporation"],
    answer: 0,
    why: "Traction is the rolling or sliding of the heaviest load along the bed. Saltation is bouncing, suspension carries fine particles in the flow, and solution carries dissolved material."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "Which landform is typical of a river's upper course?",
    choices: ["A steep V-shaped valley", "A wide floodplain with oxbow lakes", "A delta at the mouth", "A levee several kilometres from any slope"],
    answer: 0,
    why: "In the upper course vertical erosion is dominant, cutting a steep-sided V-shaped valley. Floodplains, oxbow lakes and deltas develop further downstream."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "How can an oxbow lake form?",
    choices: ["A meander neck is cut through and the old bend is left behind", "A waterfall retreats up a mountain", "The source freezes solid", "A delta is eroded by the tide only"],
    answer: 0,
    why: "Erosion on the outside of a meander and deposition on the inside narrow the neck. During a flood the river cuts across, and the abandoned bend becomes an oxbow lake."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Coasts",
    q: "What is longshore drift?",
    choices: ["The zigzag movement of beach sediment along the coast", "The vertical rise of a cliff with no waves", "A river flooding inland", "The melting of a glacier"],
    answer: 0,
    why: "Waves often approach the shore at an angle, so the swash carries sediment up the beach at an angle and the backwash pulls it straight down. The repeated zigzag moves material along the coast."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Coasts",
    q: "Why do headlands and bays form on a coast with alternating hard and soft rock?",
    choices: ["Soft rock erodes faster, leaving hard rock as headlands", "Hard rock erodes faster than soft rock", "Both rocks erode at exactly the same rate", "Bays are made only of lava"],
    answer: 0,
    why: "Differential erosion removes the softer rock more quickly, forming bays. The more resistant rock stands out as headlands."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Coasts",
    q: "Where is a spit most likely to form?",
    choices: ["Where longshore drift continues past a bend in the coast", "On the top of a high mountain", "In the source of a river", "Where there is no sediment"],
    answer: 0,
    why: "Longshore drift carries sand and shingle along the shore. Where the coast changes direction, the sediment is deposited in a ridge that grows out into the water as a spit."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Weather",
    q: "How does convectional rainfall form?",
    choices: ["Warm air rises, cools and water vapour condenses", "Cold air is forced under a mountain and warms", "Two cold fronts meet and no air rises", "The sea freezes"],
    answer: 0,
    why: "Strong heating of the ground warms the air above it, which becomes less dense and rises. As it rises it cools, condensation forms clouds, and rain can fall."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Weather",
    q: "How does relief rainfall form?",
    choices: ["Moist air is forced to rise over high land, cools and condenses", "Air sinks down a mountain and always becomes wetter", "Rain falls only at the coast with no hills", "The ground heats the air but the air does not rise"],
    answer: 0,
    why: "When moist air meets a hill or mountain it is forced upwards. Cooling causes condensation and rain on the windward side, while the leeward side is often drier."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Weather",
    q: "What happens at a warm front?",
    choices: ["Warm air rises over colder air and clouds and rain can form", "Two plates collide", "Cold air stays above warm air with no movement", "The Sun heats the sea only at night"],
    answer: 0,
    why: "A warm front is the leading edge of a warm air mass. The warm air is less dense, so it rises gradually over the cold air, cools and produces cloud and rain."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Ecosystems",
    q: "Why does a tropical rainforest have very high biodiversity?",
    choices: ["Warm, wet conditions all year allow many species to survive", "The climate is too cold for most life", "There is no sunlight under the canopy at all, so only one species lives there", "The soil is frozen"],
    answer: 0,
    why: "High temperatures and heavy rainfall provide energy and water throughout the year. Many niches, from the forest floor to the canopy, support a large number of species."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Ecosystems",
    q: "Which adaptation helps a cactus survive in a desert?",
    choices: ["A thick stem that stores water and spines that reduce grazing", "Broad thin leaves that lose water quickly", "Shallow bark that has no way to store water", "Roots that avoid all contact with soil"],
    answer: 0,
    why: "A cactus stores water in its stem and has a thick cuticle that limits evaporation. Spines protect the stored water from animals and can also reduce air flow over the surface."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Resources",
    q: "What can happen if groundwater is abstracted faster than it is recharged?",
    choices: ["The water table can fall", "The water table must rise", "Rainfall stops permanently", "Rivers flow uphill"],
    answer: 0,
    why: "Abstraction removes water from an aquifer, while recharge from rain replaces it. If removal is faster, the store shrinks and the water table drops."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Climate",
    q: "What is the natural greenhouse effect?",
    choices: ["Greenhouse gases trap some outgoing heat and keep Earth warmer than it would otherwise be", "The effect cools Earth by removing all carbon dioxide", "It occurs only inside glass buildings", "It stops the Sun shining"],
    answer: 0,
    why: "Gases such as carbon dioxide, methane and water vapour absorb infrared radiation from the surface. Without this natural effect, Earth's average temperature would be much lower."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "On a flood hydrograph, what is the lag time?",
    choices: ["The delay between peak rainfall and peak discharge", "The total rainfall in a year", "The length of the river", "The height of the source"],
    answer: 0,
    why: "Lag time is the gap between the heaviest rain and the highest river discharge. A short lag time means the basin responds quickly and flooding may be more sudden."
  },
  {
    tags: ["gcse-geo"],
    topic: "Coasts",
    q: "Which coastal management method is a hard-engineering structure?",
    choices: ["A sea wall", "Beach nourishment by adding sand", "Planting dunes with marram grass", "Doing nothing and allowing retreat"],
    answer: 0,
    why: "A sea wall is a built structure designed to reflect wave energy, so it is hard engineering. Adding sand or planting dunes works with natural processes and is soft engineering."
  },
  {
    tags: ["gcse-geo"],
    topic: "Tectonics",
    q: "Why do people still live in areas at risk from volcanoes?",
    choices: ["Fertile soils, geothermal energy or tourism can outweigh the perceived risk", "Volcanoes never erupt twice", "Lava always stops at city boundaries", "Insurance bans anyone from leaving"],
    answer: 0,
    why: "Volcanic ash can weather into fertile soil, and some regions use geothermal heat or attract visitors. People may judge these benefits to be greater than the chance of an eruption."
  },
  {
    tags: ["waec-geo"],
    topic: "Regional",
    q: "At which town do the River Niger and the River Benue meet?",
    choices: ["Lokoja", "Abuja", "Kano", "Enugu"],
    answer: 0,
    why: "The Benue is the main eastern tributary of the Niger. Their confluence is at Lokoja in Nigeria."
  },
  {
    tags: ["waec-geo"],
    topic: "Regional",
    q: "What is the harmattan?",
    choices: ["A dry, dusty wind from the Sahara during the dry season", "A wet monsoon that blows only in July at the coast", "A snowstorm over the Jos Plateau", "An ocean current in the Atlantic"],
    answer: 0,
    why: "The harmattan is a north-easterly wind that brings dry, dusty air from the Sahara across West Africa in the dry season. It lowers humidity and can reduce visibility."
  },
  {
    tags: ["jamb-geo"],
    topic: "Weathering",
    q: "What happens in freeze-thaw weathering?",
    choices: ["Water freezes in cracks, expands and widens them", "Acid rain dissolves granite only", "Wind polishes pebbles in a river", "Lava cools into basalt"],
    answer: 0,
    why: "Water that enters a crack expands when it turns to ice. Repeated freezing and thawing breaks the rock apart."
  },
  {
    tags: ["jamb-geo"],
    topic: "Rivers",
    q: "What is a tributary?",
    choices: ["A smaller river that joins a larger one", "The mouth of a river", "A lake with no outlet", "The watershed between two basins"],
    answer: 0,
    why: "A tributary flows into a larger river rather than directly to the sea. The Benue, for example, is a tributary of the Niger."
  },
  {
    tags: ["jamb-geo"],
    topic: "Rivers",
    q: "What is a drainage basin?",
    choices: ["The area of land drained by a river and its tributaries", "Only the river channel itself", "A single meander", "The top of a waterfall"],
    answer: 0,
    why: "A drainage basin, or catchment, is the land from which water drains to a particular river. Its edge is the watershed."
  },
  {
    tags: ["jamb-geo"],
    topic: "Weather",
    q: "Which sequence is part of the water cycle?",
    choices: ["Evaporation, condensation, precipitation", "Subduction, eruption, cooling", "Traction, saltation, suspension", "Weathering, erosion, deposition only on land with no vapour"],
    answer: 0,
    why: "Water evaporates, the vapour cools and condenses into clouds, and precipitation returns water to the surface. These are linked stores and flows of the water cycle."
  },
  {
    tags: ["jamb-geo"],
    topic: "Tectonics",
    q: "What can an undersea earthquake cause in the ocean?",
    choices: ["A tsunami", "A hurricane by itself", "A freeze-thaw cycle", "A river delta"],
    answer: 0,
    why: "If an undersea earthquake displaces the sea floor, it can set a series of long ocean waves in motion. Those waves are a tsunami."
  },
  {
    tags: ["jamb-geo"],
    topic: "Coasts",
    q: "Which order correctly describes the erosion of a headland?",
    choices: ["Crack, cave, arch, stack", "Stack, crack, delta, cave", "Arch, waterfall, levee, cave", "Delta, meander, cave, stack"],
    answer: 0,
    why: "Waves widen a crack into a cave, and a cave that breaks through the headland becomes an arch. When the arch collapses, a stack is left."
  },
  {
    tags: ["jamb-geo"],
    topic: "Climate",
    q: "Which climate has a distinct wet season and a distinct dry season and is widespread inland in West Africa?",
    choices: ["Tropical savanna", "Polar ice-cap", "Equatorial climate with rain every day and no dry season", "Mediterranean climate of southern Europe only"],
    answer: 0,
    why: "Much of inland West Africa has a tropical savanna climate, with rain in one part of the year and a dry season in another. The equatorial coast is wetter for more of the year."
  },
  {
    tags: ["jamb-geo"],
    topic: "Regional",
    q: "Which city is Nigeria's capital and lies inland, rather than on the coast?",
    choices: ["Abuja", "Lagos", "Port Harcourt", "Calabar"],
    answer: 0,
    why: "Abuja is the capital of Nigeria and is located inland. Lagos, Port Harcourt and Calabar are coastal cities."
  },
  {
    tags: ["jamb-geo"],
    topic: "Ecosystems",
    q: "What is desertification?",
    choices: ["The spread of desert-like conditions into dryland areas", "The growth of a rainforest", "The formation of a delta", "The melting of a glacier into a lake"],
    answer: 0,
    why: "Desertification is land degradation in dry areas, so the land becomes less productive and more like a desert. Overgrazing, deforestation and drought can contribute."
  },
  {
    tags: ["jamb-geo"],
    topic: "Rivers",
    q: "Where does a delta form?",
    choices: ["At a river mouth where the current slows and drops its load", "At the source of a river", "On a watershed", "Inside a cave"],
    answer: 0,
    why: "When a river enters the sea or a lake it slows down and can no longer carry all its sediment. The deposited material builds a delta."
  },
  {
    tags: ["jamb-geo"],
    topic: "Weathering",
    q: "Which process is an example of chemical weathering?",
    choices: ["Rainwater containing dissolved carbon dioxide slowly dissolving limestone", "Ice widening a crack", "A rock falling under gravity", "Sand blasting a cliff"],
    answer: 0,
    why: "Chemical weathering changes the minerals in the rock. Carbonation dissolves limestone, whereas freeze-thaw and sand blasting break rock without changing its chemistry."
  },
  {
    tags: ["jamb-geo"],
    topic: "Resources",
    q: "Why can cutting down trees on a steep slope increase soil erosion?",
    choices: ["Roots no longer bind the soil and rain washes it away more easily", "Trees add weight that always protects soil", "The slope becomes flat", "Rain cannot fall on a cleared slope"],
    answer: 0,
    why: "Tree roots hold soil particles together and the canopy reduces the impact of rain. Removing the trees leaves the soil exposed to wash and wind."
  },
  {
    tags: ["jamb-geo"],
    topic: "Tectonics",
    q: "Fold mountains are most closely linked with which plate setting?",
    choices: ["Collision or convergence, where crust is compressed", "A mid-ocean ridge where plates move apart", "A single plate with no boundary", "A conservative boundary with no compression"],
    answer: 0,
    why: "When plates converge, layers of rock can be buckled into folds. The resulting ranges are fold mountains."
  },
  {
    tags: ["jamb-geo"],
    topic: "Coasts",
    q: "What is a wave-cut platform?",
    choices: ["A rocky surface left as a cliff retreats", "A sand spit", "A coral island", "A river levee"],
    answer: 0,
    why: "Waves erode the base of a cliff, the cliff collapses and the coastline moves back. The gently sloping rock left in front of the cliff is a wave-cut platform."
  },
  {
    tags: ["jamb-geo"],
    topic: "Climate",
    q: "Which factor most directly explains why temperatures generally fall as you climb a high mountain?",
    choices: ["Air pressure and temperature decrease with height", "The mountain is closer to the Sun", "Latitude changes with every step up", "The sea becomes deeper"],
    answer: 0,
    why: "Rising air expands and cools, and the atmosphere is thinner at altitude. That is why a mountain top is usually colder than the surrounding lowland."
  },
  {
    tags: ["jamb-geo"],
    topic: "Rivers",
    q: "What is deposited on the inside bend of a meander?",
    choices: ["Sediment, forming a slip-off slope", "Only a waterfall", "A sea stack", "A volcano"],
    answer: 0,
    why: "The current is slower on the inside of a bend, so the river drops some of its load. The resulting gentle slope is the slip-off slope, while the outside bend is eroded into a river cliff."
  },
  {
    tags: ["jamb-geo"],
    topic: "Regional",
    q: "Which vegetation is typical of the wet southern coastal belt of West Africa?",
    choices: ["Tropical rainforest", "Hot desert sand dunes with no trees", "Tundra moss", "Coniferous forest of the far north"],
    answer: 0,
    why: "The southern coastal belt has high rainfall and supports tropical rainforest. Savanna and drier Sahel vegetation lie further north."
  },
  {
    tags: ["alevel-geo"],
    topic: "Systems",
    q: "In the ice-albedo feedback, what happens when ice cover shrinks?",
    choices: ["A darker surface absorbs more energy, so warming can increase and more ice melts", "A darker surface reflects all energy and cooling must follow", "Ice grows automatically", "Albedo has no effect on temperature"],
    answer: 0,
    why: "Ice has a high albedo and reflects much of the Sun's energy. When it melts, the darker land or ocean absorbs more energy, which is a positive feedback that can cause further melting."
  },
  {
    tags: ["alevel-geo"],
    topic: "Systems",
    q: "What is a negative feedback in a physical system?",
    choices: ["A change that triggers a response which reduces the original change", "A change that always amplifies itself without limit", "A flow with no store", "A boundary that stops all energy entering"],
    answer: 0,
    why: "Negative feedback dampens a disturbance and pushes the system back towards balance. Positive feedback amplifies the disturbance."
  },
  {
    tags: ["alevel-geo"],
    topic: "Rivers",
    q: "A river channel has a cross-sectional area of 10 m² and a mean velocity of 2 m/s. What is the discharge?",
    choices: ["20 m³/s", "5 m³/s", "12 m³/s", "8 m³/s"],
    answer: 0,
    why: "Discharge is cross-sectional area multiplied by mean velocity. 10 × 2 = 20 m³/s."
  },
  {
    tags: ["alevel-geo"],
    topic: "Systems",
    q: "Why is a drainage basin described as an open system?",
    choices: ["Energy and matter can enter and leave it", "Nothing can cross its watershed", "It has stores but no flows", "It is closed to rainfall"],
    answer: 0,
    why: "Solar energy, precipitation and sediment can cross the boundary of a drainage basin. An open system exchanges both energy and matter with its surroundings."
  },
  {
    tags: ["alevel-geo"],
    topic: "Coasts",
    q: "What is a coastal sediment cell?",
    choices: ["A stretch of coast within which sediment is largely gained, moved and lost as a unit", "A single sand grain", "A tectonic plate", "A river meander"],
    answer: 0,
    why: "Sediment cells are sections of coastline that operate as systems of sources, transfers and sinks. Managing one part can affect sediment supply elsewhere in the cell."
  },
  {
    tags: ["alevel-geo"],
    topic: "Climate",
    q: "What is albedo?",
    choices: ["The proportion of incoming solar radiation that a surface reflects", "The salinity of the sea", "The speed of a river", "The age of a rock"],
    answer: 0,
    why: "Albedo is a reflectivity. Fresh snow has a high albedo, while a dark ocean has a low albedo and absorbs more energy."
  },
  {
    tags: ["alevel-geo"],
    topic: "Climate",
    q: "What is El Niño, in simple physical terms?",
    choices: ["A warming of the central and eastern equatorial Pacific that changes wind and rainfall patterns", "A permanent ice sheet over Africa", "A type of river erosion", "A volcanic rock"],
    answer: 0,
    why: "During El Niño the usual Pacific pattern of winds and cold upwelling is disrupted and sea-surface temperatures in the central and eastern equatorial Pacific rise. The change can shift rainfall in many regions."
  },
  {
    tags: ["alevel-geo"],
    topic: "Carbon cycle",
    q: "Which list contains major stores in the carbon cycle?",
    choices: ["Atmosphere, oceans, biosphere and rocks", "Only river channels", "Only urban roads", "Only lightning"],
    answer: 0,
    why: "Carbon is held in the air as carbon dioxide, dissolved in the oceans, in living and dead organisms, and in rocks such as limestone and fossil fuels. Flows such as photosynthesis and respiration move it between these stores."
  },
  {
    tags: ["alevel-geo"],
    topic: "Rivers",
    q: "Why can paving a city increase river flood risk?",
    choices: ["Impermeable surfaces reduce infiltration, so water reaches the river more quickly", "Paving increases infiltration", "Cities stop rainfall", "Concrete stores all the rain underground"],
    answer: 0,
    why: "Roofs and roads stop water soaking into the soil. More water runs off quickly into drains and rivers, raising the peak discharge."
  },
  {
    tags: ["alevel-geo"],
    topic: "Coasts",
    q: "What is isostatic sea-level change?",
    choices: ["A local change caused by the land rising or sinking", "A worldwide change caused only by ocean volume", "A change in river speed", "A daily tide"],
    answer: 0,
    why: "Isostatic change is movement of the crust, for example uplift after the weight of ice is removed. Eustatic change is a global change in the volume or level of the ocean water."
  },
  {
    tags: ["alevel-geo"],
    topic: "Slopes",
    q: "What is soil creep?",
    choices: ["Very slow downslope movement of soil", "A fast fall of a single rock", "A river flood", "A coastal spit"],
    answer: 0,
    why: "Creep is a slow mass movement in which soil particles shift downhill a tiny amount at a time. It can tilt fences and tree trunks over many years."
  },
  {
    tags: ["alevel-geo"],
    topic: "Climate",
    q: "What are Milankovitch cycles?",
    choices: ["Long-term changes in Earth's orbit and tilt that alter how solar energy is distributed", "Daily sea breezes", "The fetch of a wave", "The lag time of a flood"],
    answer: 0,
    why: "Variations in eccentricity, tilt and the timing of the seasons change the amount and distribution of solar radiation. These orbital cycles are linked to the timing of glacial and interglacial periods."
  },
  {
    tags: ["alevel-geo"],
    topic: "Coasts",
    q: "What does wave fetch mean?",
    choices: ["The distance of open water over which the wind blows to build waves", "The height of a cliff", "The mineral content of sand", "The age of a beach"],
    answer: 0,
    why: "A longer fetch gives the wind more distance in which to transfer energy to the sea. Waves can therefore become larger before they reach the coast."
  },
  {
    tags: ["alevel-geo"],
    topic: "Tectonics",
    q: "Why are some volcanic eruptions more explosive than others?",
    choices: ["Magma that is more viscous and richer in gas cannot release gas easily", "All magma has the same viscosity", "Explosive eruptions happen only at constructive boundaries", "Gas makes magma less likely to explode"],
    answer: 0,
    why: "Sticky, silica-rich magma traps gases. Pressure builds until the gases escape violently, whereas runnier basaltic magma often lets gas escape more gently."
  },
  {
    tags: ["alevel-geo"],
    topic: "Rivers",
    q: "What is the capacity of a river?",
    choices: ["The total amount of load it can carry", "The size of the largest particle it can pick up, which is competence", "The length of the channel only", "The height of the source"],
    answer: 0,
    why: "Capacity is the total load a river can transport. Competence is different: it is the maximum particle size the river can move."
  },
  {
    tags: ["alevel-geo"],
    topic: "Climate",
    q: "What is permafrost?",
    choices: ["Ground that stays frozen for at least two years", "A seasonal puddle", "A warm ocean current", "A type of rainforest soil"],
    answer: 0,
    why: "Permafrost is soil or rock whose temperature remains at or below 0°C for two or more years. A surface active layer may thaw in summer while the ground below stays frozen."
  },
  {
    tags: ["alevel-geo"],
    topic: "Systems",
    q: "In a systems diagram of a glacier, which item is a store?",
    choices: ["The ice in the glacier", "Solar radiation arriving from space", "Meltwater leaving the snout", "Snow falling on the surface as an input"],
    answer: 0,
    why: "A store is material or energy held in the system, and the ice itself is the main store. Snowfall is an input and meltwater leaving the snout is an output."
  },
  {
    tags: ["alevel-geo"],
    topic: "Coasts",
    q: "Why can building a groyne cause erosion further along the coast?",
    choices: ["It traps sediment on one side and starves the downdrift beach of supply", "It increases the sediment supply everywhere", "It stops all waves in the ocean", "It raises the whole sea level"],
    answer: 0,
    why: "A groyne interrupts longshore drift, so sand builds up on the updrift side. Beaches downdrift receive less sediment and can be eroded more easily."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "Which soil texture is a mixture of sand, silt and clay and is often easiest to cultivate?",
    choices: ["Loam", "Pure clay with no silt", "Solid rock", "Gravel with no fine particles"],
    answer: 0,
    why: "Loam combines the drainage of sand with the water-holding and nutrient-holding ability of finer particles. It is usually easier to work than heavy clay."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "Why can a sandy soil need more frequent watering than a clay soil?",
    choices: ["Water drains through the large pores quickly", "Sand holds more water than clay", "Sand has no pores", "Clay never contains water"],
    answer: 0,
    why: "Sandy soils have large air spaces, so water passes through them rapidly. Clay has tiny pores and holds water for longer, although it can become waterlogged."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "What is humus?",
    choices: ["Decomposed organic matter in the soil", "A type of plastic fertiliser bag", "Pure sand", "A living insect"],
    answer: 0,
    why: "Humus forms as plant and animal remains decay. It improves soil structure and helps the soil hold water and nutrients."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "Which nutrient is especially important for leafy growth?",
    choices: ["Nitrogen", "A lack of all minerals", "Only chlorine gas", "Lead"],
    answer: 0,
    why: "Nitrogen is used to make proteins and chlorophyll, so it supports leaves and stems. Phosphorus is more closely linked with roots, and potassium with general health and fruiting."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "What does adding lime do to an acid soil?",
    choices: ["It raises the pH", "It makes the soil more acid", "It removes all water", "It kills every useful organism on purpose"],
    answer: 0,
    why: "Lime is alkaline, so it neutralises some of the acidity. Many crops grow poorly if the soil is too acid."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "Why are legumes useful in a crop rotation?",
    choices: ["Bacteria in their root nodules fix nitrogen", "They remove all nitrogen from the soil permanently", "They cannot be eaten", "They stop rainfall"],
    answer: 0,
    why: "Rhizobium bacteria in legume nodules convert nitrogen gas into compounds the plant can use. Some of that nitrogen remains to benefit the next crop."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "How is cassava commonly propagated on a farm?",
    choices: ["By stem cuttings", "By sowing cocoa beans", "By planting only the flowers", "By grafting it onto maize"],
    answer: 0,
    why: "Cassava is usually grown from pieces of mature stem, which sprout roots and shoots. The swollen roots are the part that is harvested for food."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "Which crop is a cereal grown widely for grain?",
    choices: ["Maize", "Cassava", "Cocoa", "Yam"],
    answer: 0,
    why: "Maize is a grass that produces an edible grain, so it is a cereal. Cassava and yam are root or tuber crops, and cocoa is a tree crop grown for its beans."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "What part of the cacao tree provides the beans used to make cocoa?",
    choices: ["The pods", "The root hairs", "The pollen only", "The bark with no fruit"],
    answer: 0,
    why: "Cocoa beans develop inside pods on the cacao tree. The beans are fermented and dried before they are processed."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Livestock",
    q: "Which animals are ruminants?",
    choices: ["Cattle, sheep and goats", "Chickens and ducks", "Fish", "Bees"],
    answer: 0,
    why: "Cattle, sheep and goats have a four-chambered stomach and chew the cud. Poultry, fish and bees do not."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Livestock",
    q: "What do layers produce that broilers are not mainly kept for?",
    choices: ["Eggs", "Only wool", "Cocoa beans", "Timber"],
    answer: 0,
    why: "Layers are poultry kept mainly for egg production. Broilers are kept mainly for meat."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Pests",
    q: "Why are weeds a problem in a crop field?",
    choices: ["They compete with the crop for light, water and nutrients", "They fix all the crop's nitrogen into the grain", "They always increase the yield", "They replace the need for water"],
    answer: 0,
    why: "Weeds occupy space and take resources that the crop needs. A heavy weed infestation can reduce yield."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Pests",
    q: "What is biological control of a pest?",
    choices: ["Using a living natural enemy to reduce the pest", "Spraying any chemical at random", "Burning the whole farm every day", "Removing all soil"],
    answer: 0,
    why: "Biological control introduces or encourages an organism that feeds on or parasitises the pest. It aims to lower the pest population without relying only on chemicals."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Pests",
    q: "How do aphids damage a crop?",
    choices: ["They suck sap from the plant", "They fix nitrogen in root nodules", "They pollinate every flower", "They add humus directly"],
    answer: 0,
    why: "Aphids pierce plant tissue and remove sap, which weakens the plant. They can also spread virus diseases."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Tools",
    q: "Which farm tool is used to weed and to shape ridges?",
    choices: ["A hoe", "A milking machine", "A thermometer", "A microscope"],
    answer: 0,
    why: "A hoe has a blade that can cut weeds and pull soil into ridges. It is a basic hand tool for crop cultivation."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Tools",
    q: "What is a cutlass commonly used for on a West African farm?",
    choices: ["Clearing bush and harvesting some crops", "Measuring soil pH electronically", "Incubating eggs", "Testing milk for fat with a laboratory centrifuge"],
    answer: 0,
    why: "A cutlass is a large knife used for clearing vegetation, cutting stems and harvesting crops such as cassava. It is a general farm tool rather than a measuring instrument."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Ecology",
    q: "Which sequence is a food chain that could occur on a farm?",
    choices: ["Maize → grasshopper → chicken", "Chicken → maize → grasshopper", "Soil → tractor → maize", "Sun → chicken → maize"],
    answer: 0,
    why: "Maize is the producer, the grasshopper eats the maize, and the chicken can eat the grasshopper. The arrows show the direction of energy transfer."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Systems",
    q: "What is mixed farming?",
    choices: ["Raising livestock and growing crops on the same farm", "Growing only one crop forever", "Keeping fish with no water", "Mining ore"],
    answer: 0,
    why: "Mixed farming combines crop and animal enterprises. Manure from the animals can improve the crop land, and some crops can feed the animals."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "What is the purpose of irrigation?",
    choices: ["To supply water to crops when rainfall is not enough", "To remove all nutrients", "To stop photosynthesis", "To increase soil acidity on purpose"],
    answer: 0,
    why: "Irrigation adds water to the soil during dry weather or in a dry climate. Crops can then continue to grow when rain alone is insufficient."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "What is mulching?",
    choices: ["Covering the soil surface with material such as dry grass to conserve moisture and suppress weeds", "Flooding a field with salt water", "Removing all organic matter", "Burning the crop after harvest as the only definition"],
    answer: 0,
    why: "A mulch shades the soil, reduces evaporation and makes it harder for weeds to emerge. Organic mulch can also add humus as it decays."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Soil",
    q: "Why does contour ploughing on a slope reduce erosion?",
    choices: ["Furrows across the slope slow runoff", "Furrows up and down the slope speed the water", "It removes all the soil", "It stops rain forming"],
    answer: 0,
    why: "Ploughing along the contour makes ridges that hold water instead of letting it race downhill. Slower runoff carries away less soil."
  },
  {
    tags: ["upper-agri", "waec-agri"],
    topic: "Crops",
    q: "Which practice helps a tired plot recover in traditional bush fallow?",
    choices: ["Leaving the land uncultivated for a time so vegetation and soil can recover", "Planting the same crop every week without a break", "Removing all plant cover permanently", "Adding salt to the soil"],
    answer: 0,
    why: "During a fallow period natural vegetation returns and organic matter can build up. The rest gives the soil a chance to regain structure and nutrients."
  },
  {
    tags: ["waec-agri"],
    topic: "Crops",
    q: "Which West African crop is a tuber that is often pounded for food?",
    choices: ["Yam", "Cocoa", "Cotton lint", "Rubber latex"],
    answer: 0,
    why: "Yam is a tuber crop widely grown in West Africa and is a starchy staple. Cocoa, cotton and rubber are not tubers."
  },
  {
    tags: ["waec-agri"],
    topic: "Storage",
    q: "Why should harvested maize grain be dried before storage?",
    choices: ["Dry grain is less likely to rot or support insect and fungal attack", "Wet grain always stores better", "Drying removes the protein on purpose", "Moisture increases the germination of pests into vitamins"],
    answer: 0,
    why: "Fungi and many storage pests thrive in damp grain. Drying lowers the moisture content and helps the grain keep its quality."
  },
  {
    tags: ["jamb-agri"],
    topic: "Soil",
    q: "Which horizon is normally the most fertile part of a farm soil?",
    choices: ["Topsoil", "Unweathered bedrock", "A layer of solid iron with no organic matter", "The water table itself"],
    answer: 0,
    why: "Topsoil contains more humus and living organisms than the deeper subsoil. Most crop roots feed in this upper layer."
  },
  {
    tags: ["jamb-agri"],
    topic: "Crops",
    q: "Maize is mainly pollinated by which agent?",
    choices: ["Wind", "Bees only, with no wind involved", "Water in a pond", "Bats"],
    answer: 0,
    why: "Maize produces large amounts of light pollen and has feathery stigmas. These are adaptations to wind pollination."
  },
  {
    tags: ["jamb-agri"],
    topic: "Livestock",
    q: "Which product is obtained from a dairy cow?",
    choices: ["Milk", "Cocoa beans", "Cotton fibre", "Rubber"],
    answer: 0,
    why: "A dairy cow is kept for milk. Meat animals, cocoa and fibre crops supply different products."
  },
  {
    tags: ["jamb-agri"],
    topic: "Soil",
    q: "What is compost?",
    choices: ["Rotted plant waste used to improve soil", "A pesticide spray", "A metal tool", "A breed of goat"],
    answer: 0,
    why: "Compost is made by decomposing plant material such as leaves and crop residues. Dug into the soil, it adds organic matter."
  },
  {
    tags: ["jamb-agri"],
    topic: "Crops",
    q: "What is monoculture?",
    choices: ["Growing the same crop on a piece of land year after year", "Keeping many species of livestock and crops together", "A fallow of twenty different plants", "A pond with several fish species"],
    answer: 0,
    why: "Monoculture means one crop is grown repeatedly. Pests and diseases of that crop can build up, and the same nutrients are depleted."
  },
  {
    tags: ["jamb-agri"],
    topic: "Soil",
    q: "What is green manure?",
    choices: ["A crop grown and then turned into the soil to add organic matter", "Fresh paint", "A chemical used only as a weedkiller", "Dried milk"],
    answer: 0,
    why: "A green-manure crop is ploughed in while it is still green. As it decays it adds organic matter and, if it is a legume, nitrogen."
  },
  {
    tags: ["jamb-agri"],
    topic: "Pests",
    q: "Which storage pest commonly bores into dried grain?",
    choices: ["A weevil", "An earthworm in healthy soil", "A honeybee", "A ruminant"],
    answer: 0,
    why: "Grain weevils lay eggs in stored cereal, and the larvae feed inside the grain. Earthworms and bees are not storage pests of grain."
  },
  {
    tags: ["jamb-agri"],
    topic: "Tools",
    q: "Which tool is used to turn and loosen soil before planting?",
    choices: ["A plough", "A milking stool", "An egg tray", "A thermometer"],
    answer: 0,
    why: "A plough cuts and turns the soil, burying weeds and creating a seedbed. It is a primary tillage tool."
  },
  {
    tags: ["jamb-agri"],
    topic: "Livestock",
    q: "Why is a pasture important for cattle?",
    choices: ["It provides grazing", "It is a store for cocoa", "It replaces the need for water", "It is used only to park tractors"],
    answer: 0,
    why: "Pasture is land covered with grasses and other plants that livestock can eat. Good grazing supplies much of a herd's feed."
  },
  {
    tags: ["jamb-agri"],
    topic: "Crops",
    q: "Which condition is necessary for photosynthesis in a crop leaf?",
    choices: ["Light", "Complete darkness at all times", "A temperature below freezing as the only condition", "The absence of water"],
    answer: 0,
    why: "Chlorophyll absorbs light energy to convert carbon dioxide and water into glucose. Without light, photosynthesis cannot continue."
  },
  {
    tags: ["jamb-agri"],
    topic: "Soil",
    q: "What does drainage do for a waterlogged field?",
    choices: ["It removes excess water so air can enter the soil", "It adds more standing water", "It turns the soil into rock", "It stops all root growth on purpose"],
    answer: 0,
    why: "Waterlogged soil has few air spaces, and roots need oxygen. Drains lower the excess water and improve aeration."
  },
  {
    tags: ["jamb-agri"],
    topic: "Crops",
    q: "Which crop is grown mainly for a beverage bean in West Africa?",
    choices: ["Cocoa", "Yam", "Rice as a drink bean", "Cassava"],
    answer: 0,
    why: "Cocoa beans are processed into cocoa and chocolate drinks. Yam, rice and cassava are staple foods rather than beverage crops."
  },
  {
    tags: ["jamb-agri"],
    topic: "Livestock",
    q: "What is the main reason for keeping broilers?",
    choices: ["Meat", "Wool", "Eggs as their main product", "Honey"],
    answer: 0,
    why: "Broilers are young chickens reared for their meat. Layers are the birds kept mainly for eggs."
  },
  {
    tags: ["jamb-agri"],
    topic: "Records",
    q: "Why should a farmer keep records of costs and sales?",
    choices: ["To see whether the enterprise is making a profit", "To stop the crops growing", "To replace all livestock", "Records have no use"],
    answer: 0,
    why: "Records of inputs and outputs show income and expenditure. The farmer can then judge profit and plan the next season."
  },
  {
    tags: ["jamb-agri"],
    topic: "Soil",
    q: "Which material is an organic fertiliser?",
    choices: ["Farmyard manure", "A bag of pure ammonium nitrate only", "Ground limestone with no organic matter described as manure", "Irrigation water"],
    answer: 0,
    why: "Farmyard manure comes from animal dung and bedding, so it is organic. It supplies nutrients and also adds organic matter to the soil."
  },
  {
    tags: ["jamb-agri"],
    topic: "Crops",
    q: "What is transplanting?",
    choices: ["Moving seedlings from a nursery to the field", "Harvesting grain", "Milking a cow", "Drying cocoa"],
    answer: 0,
    why: "Seeds are often started in a nursery where they can be cared for closely. Transplanting moves the young plants to their final spacing in the field."
  },
  {
    tags: ["jamb-agri"],
    topic: "Pests",
    q: "Which method is a cultural way of reducing pests?",
    choices: ["Rotating crops so the pest loses its host", "Applying an unnamed poison at any dose", "Leaving infected plants in the field on purpose", "Storing wet grain in an open heap"],
    answer: 0,
    why: "Cultural control changes farm practice rather than relying first on a chemical. Crop rotation breaks the life cycle of a pest that depends on one host."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Nutrition",
    q: "Which food group is the body's main source of energy?",
    choices: ["Carbohydrates", "Water only", "Vitamin tablets with no food", "Pure salt"],
    answer: 0,
    why: "Carbohydrates in foods such as rice, yam, bread and maize are broken down to glucose. Cells release energy from that glucose in respiration."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Nutrition",
    q: "Why does a growing child need protein?",
    choices: ["For growth and repair of tissues", "Only to sweeten drinks", "To replace all drinking water", "Protein has no role in the body"],
    answer: 0,
    why: "Proteins supply amino acids used to build muscles, enzymes and other tissues. Children need them for growth as well as for repair."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Nutrition",
    q: "Which food is a good source of vitamin C?",
    choices: ["An orange", "Polished rice alone", "Cooking oil", "Table salt"],
    answer: 0,
    why: "Citrus fruits such as oranges are rich in vitamin C. A diet with no vitamin C for a long time can lead to scurvy."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Nutrition",
    q: "Which foods supply iron that helps prevent anaemia?",
    choices: ["Meat, beans and dark green leaves", "Only sweets", "Fizzy drinks", "Ice cubes"],
    answer: 0,
    why: "Iron is needed to make haemoglobin. Meat, beans and dark green vegetables are useful sources."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "Why does washing hands with soap help prevent disease?",
    choices: ["It removes many of the germs that could be passed to the mouth or to other people", "Soap adds vitamins to the skin", "Hands do not carry germs", "Washing replaces vaccination completely"],
    answer: 0,
    why: "Hands pick up pathogens from surfaces and faeces. Soap and water lift them off so they are less likely to be swallowed or passed on."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "How does sleeping under an insecticide-treated net reduce malaria?",
    choices: ["It reduces bites from the mosquitoes that transmit the parasite", "It kills the parasite inside red blood cells directly by shade", "It cools the blood", "It replaces the need for any medical care after severe illness"],
    answer: 0,
    why: "Female Anopheles mosquitoes, which spread Plasmodium, often bite at night. A net is a barrier between the mosquito and the person."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "Cholera is most strongly linked with which condition?",
    choices: ["Water or food contaminated by faeces", "A lack of sunlight only", "Too much exercise", "A broken bone"],
    answer: 0,
    why: "Cholera bacteria spread when drinking water or food is contaminated by sewage. Safe water and sanitation are the main ways to prevent it."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "Which routes can transmit HIV?",
    choices: ["Blood, unprotected sexual contact, and from mother to baby", "Hugging or sharing a cup", "Sitting in the same classroom", "Mosquito bites in ordinary transmission"],
    answer: 0,
    why: "HIV is present in blood, semen, vaginal fluids and breast milk, and it can pass by those routes. Ordinary social contact does not transmit it."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "What is the purpose of a vaccination?",
    choices: ["To train the immune system to recognise a pathogen", "To feed the patient protein", "To set a broken bone", "To cool a burn"],
    answer: 0,
    why: "A vaccine exposes the immune system to antigens from a pathogen in a controlled way. Memory cells can then respond faster if the real pathogen is met later."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Personal health",
    q: "Which habit reduces the risk of lung disease?",
    choices: ["Not smoking tobacco", "Smoking more cigarettes", "Avoiding all exercise and fresh air", "Sharing needles"],
    answer: 0,
    why: "Tobacco smoke damages the airways and lungs and is a major cause of lung disease. Avoiding smoking removes that exposure."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Personal health",
    q: "Why is regular physical activity good for the heart?",
    choices: ["It strengthens the heart and improves circulation", "It stops the heart beating", "It replaces all food", "It removes the need for sleep"],
    answer: 0,
    why: "Activity makes the heart muscle work and can improve fitness and circulation. It is one part of reducing the risk of heart disease, together with diet and not smoking."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "First aid",
    q: "An unconscious person is breathing. What is the idea of the recovery position?",
    choices: ["Lay the person on their side so the airway stays open and fluid can drain", "Lay the person face down in water", "Give a medicine of unknown dose", "Prop the person upright with the head tilted back tightly if they are vomiting"],
    answer: 0,
    why: "The recovery position keeps the tongue from blocking the throat and lets fluid drain from the mouth. It is used when the person is unconscious but breathing, while further help is obtained."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "First aid",
    q: "What is the first aim when a wound is bleeding heavily?",
    choices: ["Press firmly with a clean cloth and, if suitable, raise the injured part", "Wash the wound with dirty water and leave it open", "Apply ice directly for a long time", "Give the person a drug dose that has not been prescribed"],
    answer: 0,
    why: "Firm pressure helps a clot form and slows blood loss, and raising a limb can reduce flow to that part. Serious bleeding needs urgent medical help."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "First aid",
    q: "What should be done first for a small heat burn?",
    choices: ["Cool it under gently running water", "Cover it with butter or toothpaste", "Burst any blister on purpose", "Hold it in ice for a long time"],
    answer: 0,
    why: "Cool running water removes heat and limits damage. Grease, toothpaste and prolonged ice can harm the skin further."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "What is oral rehydration used for?",
    choices: ["Replacing water and salts lost in diarrhoea", "Setting a fracture", "Treating a burn with fat", "Vaccinating against measles by itself"],
    answer: 0,
    why: "Diarrhoea can cause dangerous loss of water and salts. An oral rehydration solution is drunk to replace them; severe cases still need medical care."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "First aid",
    q: "What is the safe first response to a suspected broken limb before expert help arrives?",
    choices: ["Keep the limb still and support it", "Bend it to test the break", "Ask the person to walk it off immediately", "Give an unprescribed strong drug"],
    answer: 0,
    why: "Moving a suspected fracture can increase damage and pain. Supporting and immobilising the limb, and getting medical help, is the safe principle."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Disease prevention",
    q: "Why are clean water and toilets important for community health?",
    choices: ["They interrupt the spread of diseases carried in faeces", "They increase the number of mosquitoes on purpose", "They replace all vaccines", "They have no effect on infection"],
    answer: 0,
    why: "Many infections, including cholera and some worm infections, pass from faeces to food or water. Safe water and sanitation break that route."
  },
  {
    tags: ["upper-health", "waec-health"],
    topic: "Nutrition",
    q: "What is dietary fibre useful for?",
    choices: ["Helping the bowel to work and adding bulk to food", "Replacing drinking water", "Providing all the body's iron by itself", "Causing scurvy"],
    answer: 0,
    why: "Fibre is not digested, but it adds bulk and helps food move through the intestine. Fruit, vegetables and whole grains are sources."
  },
  {
    tags: ["upper-integrated"],
    topic: "Matter",
    q: "Which list names the three common states of matter?",
    choices: ["Solid, liquid and gas", "Metal, wood and plastic", "Acid, alkali and salt only", "Proton, neutron and soil"],
    answer: 0,
    why: "Matter is usually met as a solid, a liquid or a gas. Heating or cooling can change a substance from one state to another."
  },
  {
    tags: ["upper-integrated"],
    topic: "Separation",
    q: "Which method separates an insoluble solid from a liquid?",
    choices: ["Filtration", "Freezing the liquid into a new element", "Magnetising the water", "Burning the mixture"],
    answer: 0,
    why: "A filter lets the liquid pass and holds back insoluble particles such as sand. The liquid that passes through is the filtrate."
  },
  {
    tags: ["upper-integrated"],
    topic: "Separation",
    q: "How can salt be recovered from salt solution?",
    choices: ["By evaporating the water", "By filtration, because salt is insoluble", "By sieving with a coarse net", "By adding more water only"],
    answer: 0,
    why: "Salt is dissolved, so it passes through a filter. Evaporating the water leaves the salt behind."
  },
  {
    tags: ["upper-integrated"],
    topic: "Water",
    q: "At standard atmospheric pressure, what is the boiling point of pure water?",
    choices: ["100°C", "0°C", "50°C", "212°C as the Celsius value"],
    answer: 0,
    why: "Pure water boils at 100°C at standard atmospheric pressure. It freezes at 0°C."
  },
  {
    tags: ["upper-integrated"],
    topic: "Acids",
    q: "What colour does blue litmus turn in an acid?",
    choices: ["Red", "Blue, with no change", "Green and then colourless in every acid", "It disappears"],
    answer: 0,
    why: "Blue litmus is an indicator that turns red in acid. An alkali turns red litmus blue."
  },
  {
    tags: ["upper-integrated"],
    topic: "Forces",
    q: "What can a force do to a moving object?",
    choices: ["Change its speed or its direction", "Change its mass into a new element", "Remove gravity from the Earth", "Stop time"],
    answer: 0,
    why: "A force can speed an object up, slow it down or turn it. The object's mass does not change merely because a force acts."
  },
  {
    tags: ["upper-integrated"],
    topic: "Energy",
    q: "Which material is a good conductor of electricity?",
    choices: ["Copper", "Dry wood", "Rubber", "Plastic"],
    answer: 0,
    why: "Copper contains charges that can move, so it conducts electricity. Dry wood, rubber and plastic are insulators."
  },
  {
    tags: ["upper-integrated"],
    topic: "Magnetism",
    q: "Which object is attracted by a magnet?",
    choices: ["An iron nail", "A wooden ruler", "A piece of paper", "A plastic cup"],
    answer: 0,
    why: "Iron is a magnetic material, so a magnet attracts it. Wood, paper and plastic are not magnetic."
  },
  {
    tags: ["upper-integrated"],
    topic: "Earth and space",
    q: "What does the Earth orbit?",
    choices: ["The Sun", "The Moon only", "Mars", "A comet"],
    answer: 0,
    why: "The Earth travels in an orbit around the Sun, taking about one year. The Moon orbits the Earth."
  },
  {
    tags: ["upper-integrated"],
    topic: "Earth and space",
    q: "What does the Moon orbit?",
    choices: ["The Earth", "The Sun, with the Earth not involved", "Jupiter", "The pole star only"],
    answer: 0,
    why: "The Moon is a natural satellite of the Earth and orbits the Earth. The Earth, together with the Moon, orbits the Sun."
  },
  {
    tags: ["upper-integrated"],
    topic: "Ecology",
    q: "Which sequence is a food chain?",
    choices: ["Grass → rabbit → fox", "Fox → grass → rabbit", "Sun → fox → grass", "Soil → fox → rain"],
    answer: 0,
    why: "Grass produces food, the rabbit eats the grass and the fox can eat the rabbit. Arrows show energy passing along the chain."
  },
  {
    tags: ["upper-integrated"],
    topic: "Human body",
    q: "What is one function of the skeleton?",
    choices: ["To support the body", "To digest starch", "To make oxygen", "To reflect light"],
    answer: 0,
    why: "The skeleton supports the body, protects organs and, with muscles, allows movement. Digestion and gas exchange are jobs of other systems."
  },
  {
    tags: ["upper-integrated"],
    topic: "Plants",
    q: "Why does a green plant kept in permanent darkness become weak?",
    choices: ["It cannot photosynthesise without light", "Darkness gives it extra glucose", "It no longer needs water", "The soil becomes the Sun"],
    answer: 0,
    why: "Photosynthesis needs light. Without it the plant cannot make glucose and will use up its stored food."
  },
  {
    tags: ["upper-integrated"],
    topic: "Machines",
    q: "What kind of simple machine is a crowbar used to lift a rock?",
    choices: ["A lever", "A magnet", "A thermometer", "A lens"],
    answer: 0,
    why: "A crowbar turns about a pivot, so it is a lever. A small movement at the long end can produce a larger force at the short end."
  },
  {
    tags: ["upper-integrated"],
    topic: "Sound",
    q: "Why can sound not travel through a vacuum?",
    choices: ["There are no particles to pass the vibrations on", "Light and sound are the same thing", "A vacuum is a solid", "Sound only travels in a vacuum"],
    answer: 0,
    why: "Sound is a vibration of particles. In a vacuum there are no particles, so the vibration cannot be carried."
  },
  {
    tags: ["upper-integrated"],
    topic: "Heat",
    q: "How does heat travel through a metal spoon from the hot end to the handle?",
    choices: ["By conduction", "By the spoon boiling", "By photosynthesis", "By reflection of sound"],
    answer: 0,
    why: "In conduction, particles pass vibrations and, in a metal, free electrons carry energy along the solid. The handle warms without the metal itself moving along the spoon."
  },
  {
    tags: ["upper-integrated"],
    topic: "Resources",
    q: "What is one benefit of recycling used paper?",
    choices: ["Fewer new materials need to be taken from the environment", "Recycling creates more waste on purpose", "Paper cannot be reused", "It increases the number of trees cut for the same amount of paper"],
    answer: 0,
    why: "Recycling uses waste paper to make new products. That can reduce the demand for fresh raw material and the amount of rubbish thrown away."
  },
  {
    tags: ["upper-integrated"],
    topic: "Water",
    q: "In the water cycle, what is precipitation?",
    choices: ["Water falling as rain, snow or hail", "Water vapour rising only", "Salt being added to the sea", "A plant taking in carbon dioxide"],
    answer: 0,
    why: "After water vapour condenses into clouds, it can fall back to the surface. That fall is precipitation."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Basic concepts",
    q: "What is the basic economic problem?",
    choices: ["Unlimited wants and limited resources", "Unlimited resources and limited wants", "A lack of money in every household only", "Too many goods and no prices"],
    answer: 0,
    why: "Resources are scarce, but human wants are not. Choosing how to use scarce resources is the basic economic problem."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Basic concepts",
    q: "What is opportunity cost?",
    choices: ["The next best alternative given up", "The sum of all possible alternatives", "The money price only, with no alternative", "A tax on imports"],
    answer: 0,
    why: "Because resources have alternative uses, choosing one thing means forgoing another. Opportunity cost is the value of the next best option that is not chosen."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Production",
    q: "Which list gives the factors of production?",
    choices: ["Land, labour, capital and enterprise", "Price, tax, subsidy and rent only", "Import, export, tariff and quota", "Coin, note, cheque and card"],
    answer: 0,
    why: "Land means natural resources, labour is human effort, capital is made resources such as machines, and enterprise organises the other factors and takes risk. Together they are the factors of production."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Demand",
    q: "What does the law of demand state, other things being equal?",
    choices: ["A higher price leads to a lower quantity demanded", "A higher price leads to a higher quantity demanded", "Price and quantity demanded are unrelated", "Demand slopes upwards"],
    answer: 0,
    why: "As the price of a good rises, buyers tend to purchase less of it. The demand curve therefore slopes downwards."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Supply",
    q: "What does the law of supply state, other things being equal?",
    choices: ["A higher price leads to a higher quantity supplied", "A higher price leads to a lower quantity supplied", "Supply is fixed at every price", "Sellers supply most when the price is zero"],
    answer: 0,
    why: "A higher price makes production more rewarding, so firms are willing to offer more. The supply curve slopes upwards."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Price",
    q: "Where is the equilibrium price?",
    choices: ["Where quantity demanded equals quantity supplied", "Where demand is zero", "Where supply is zero", "At the highest possible price always"],
    answer: 0,
    why: "Equilibrium is the price at which the amount buyers want equals the amount sellers offer. There is then no tendency for the price to rise or fall."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Price",
    q: "A price is set above equilibrium. What is the result?",
    choices: ["A surplus", "A shortage", "Equilibrium", "A fall in supply to zero"],
    answer: 0,
    why: "At a price above equilibrium, quantity supplied is greater than quantity demanded. The unsold excess is a surplus."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Price",
    q: "A price is set below equilibrium. What is the result?",
    choices: ["A shortage", "A surplus", "Unlimited supply", "No demand"],
    answer: 0,
    why: "At a price below equilibrium, buyers want more than sellers offer. The unmet demand is a shortage."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Elasticity",
    q: "How is price elasticity of demand calculated?",
    choices: ["Percentage change in quantity demanded divided by percentage change in price", "Price divided by quantity", "Income divided by price", "Change in supply divided by tax"],
    answer: 0,
    why: "Elasticity compares the responsiveness of quantity demanded with the change in price, using percentages so the units do not matter. If the result is greater than 1, demand is elastic."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Elasticity",
    q: "Which good is most likely to have inelastic demand?",
    choices: ["A necessity with few substitutes", "A luxury with many substitutes", "A good that buyers can easily stop using", "A fashion item with many brands"],
    answer: 0,
    why: "If buyers cannot easily do without a good or switch to another, quantity demanded changes little when price changes. That is inelastic demand."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Production",
    q: "What is division of labour?",
    choices: ["Splitting production into separate tasks done by different workers", "One worker making an entire good with no specialisation", "A tax on wages", "Sharing profits equally by law"],
    answer: 0,
    why: "Division of labour gives each worker a particular task, which can raise skill and speed. A disadvantage is that the work may become repetitive."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Costs",
    q: "Which cost does not change when output changes in the short run?",
    choices: ["A fixed cost", "A variable cost", "Total variable cost", "The cost of raw materials per extra unit"],
    answer: 0,
    why: "Fixed costs, such as rent of a factory, stay the same whether output is high or low in the short run. Variable costs change with output."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Costs",
    q: "How is profit calculated?",
    choices: ["Total revenue minus total cost", "Total cost minus revenue if the aim is a normal profit figure", "Price plus quantity", "Wages plus rent only, ignoring sales"],
    answer: 0,
    why: "Total revenue is the money received from sales, and total cost is fixed cost plus variable cost. Profit is what remains when total cost is subtracted from total revenue."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Markets",
    q: "Which feature fits perfect competition?",
    choices: ["Many buyers and sellers, none of whom can set the market price alone", "One seller with high barriers to entry", "A few firms that dominate", "No freedom of entry and no information"],
    answer: 0,
    why: "In perfect competition each firm is a price taker because many rivals sell the same product. A monopoly, by contrast, has a single seller."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Markets",
    q: "What is a monopoly?",
    choices: ["A market with a single seller and barriers to entry", "A market with thousands of identical sellers", "A market with no prices", "A government budget"],
    answer: 0,
    why: "A monopolist is the only supplier of a product and is protected by barriers that stop rivals entering. It therefore has power over the price."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Money",
    q: "Which function of money solves the main problem of barter?",
    choices: ["Medium of exchange", "A store that cannot be spent", "A tax", "A subsidy"],
    answer: 0,
    why: "Barter needs a double coincidence of wants, because each person must want what the other offers. Money as a medium of exchange lets people sell and buy separately."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Money",
    q: "Which function allows money to be kept and used later?",
    choices: ["Store of value", "Medium of exchange only for immediate swaps", "Unit of account with no saving", "A tariff"],
    answer: 0,
    why: "If money keeps its value reasonably well, income can be saved and spent in the future. That function is a store of value."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Banking",
    q: "What is one role of a central bank?",
    choices: ["Issuing the country's currency", "Growing crops", "Setting household shopping lists", "Collecting school fees directly as its only job"],
    answer: 0,
    why: "A central bank issues notes and coins, acts as banker to the government and to commercial banks, and helps manage the monetary system. It is not an ordinary trading business."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Banking",
    q: "What do commercial banks mainly do with deposits?",
    choices: ["They keep a reserve and lend the rest to borrowers", "They burn the deposits", "They turn deposits into exports automatically", "They cannot make loans"],
    answer: 0,
    why: "Commercial banks accept deposits and lend to households and firms, keeping some cash in reserve. This financial intermediation links savers and borrowers."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Inflation",
    q: "What is inflation?",
    choices: ["A sustained rise in the general price level", "A one-day rise in the price of one fruit", "A fall in all prices", "An increase in the value of money"],
    answer: 0,
    why: "Inflation means that, on average, prices keep rising, so a unit of money buys less. A change in a single price is not, by itself, inflation."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Inflation",
    q: "What is demand-pull inflation?",
    choices: ["Prices rise because total demand is rising faster than output", "Prices rise only because oil supply has increased", "Prices fall because demand is high", "Wages are cut while demand is unchanged"],
    answer: 0,
    why: "If people, firms and government try to buy more than the economy can produce, sellers can raise prices. The pull of excess demand causes this type of inflation."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Trade",
    q: "What is comparative advantage?",
    choices: ["The ability to produce a good at a lower opportunity cost than another producer", "Producing every good more cheaply in money terms than all other countries, which is absolute advantage", "Refusing to trade", "Taxing all exports"],
    answer: 0,
    why: "Comparative advantage compares opportunity costs. A country gains by specialising in goods it produces at a relatively lower opportunity cost and trading for the rest."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Trade",
    q: "What is a tariff?",
    choices: ["A tax on imports", "A limit on the number of imports, which is a quota", "A gift to an exporter", "A type of money"],
    answer: 0,
    why: "A tariff raises the price of imported goods inside the country. A quota, by contrast, directly limits the quantity that may be imported."
  },
  {
    tags: ["waec-econ"],
    topic: "Trade",
    q: "What is the main aim of ECOWAS?",
    choices: ["To promote economic cooperation and integration among West African states", "To replace the United Nations", "To set the price of every good in Europe", "To abolish all farming"],
    answer: 0,
    why: "ECOWAS, the Economic Community of West African States, was established by the Treaty of Lagos in 1975. It works for trade, cooperation and integration in West Africa."
  },
  {
    tags: ["waec-econ"],
    topic: "Trade",
    q: "What is the balance of trade?",
    choices: ["The value of exported goods minus the value of imported goods", "The government's tax revenue", "The number of banks", "The population growth rate"],
    answer: 0,
    why: "The balance of trade, or visible balance, compares goods exported with goods imported. If exports exceed imports, the balance is in surplus."
  },
  {
    tags: ["waec-econ"],
    topic: "National income",
    q: "What does GDP measure?",
    choices: ["The value of goods and services produced in a country in a period", "Only the money in people's pockets", "The number of schools", "The area of farmland"],
    answer: 0,
    why: "Gross domestic product adds up the output produced within a country's borders over a period, usually a year. It is a measure of the size of the economy."
  },
  {
    tags: ["waec-econ"],
    topic: "Unemployment",
    q: "A worker is briefly out of work while moving from one job to another. What type of unemployment is this?",
    choices: ["Frictional", "Structural, caused by a permanent decline of an industry", "Seasonal only in every case", "Hidden unemployment of people who are not seeking work"],
    answer: 0,
    why: "Frictional unemployment is the short-term unemployment that occurs as people change jobs or enter the labour market. It is different from structural unemployment, where skills no longer match the jobs available."
  },
  {
    tags: ["waec-econ"],
    topic: "Demand",
    q: "Tea and coffee are substitutes. If the price of coffee rises, what is likely to happen to the demand for tea?",
    choices: ["It increases", "It falls", "It becomes zero", "It is unaffected because substitutes are unrelated"],
    answer: 0,
    why: "When coffee becomes more expensive, some buyers switch to tea. The demand curve for tea therefore shifts to the right."
  },
  {
    tags: ["waec-econ"],
    topic: "Demand",
    q: "Petrol and cars are complements. If the price of cars rises sharply, what is likely to happen to the demand for petrol?",
    choices: ["It decreases", "It increases", "It doubles for certain", "It is fixed by law"],
    answer: 0,
    why: "Complements are used together. If fewer cars are bought because their price has risen, less petrol is demanded."
  },
  {
    tags: ["waec-econ"],
    topic: "Production",
    q: "What are economies of scale?",
    choices: ["Falls in average cost as a firm produces more", "Rises in average cost as a firm produces more", "Taxes on large firms", "A shortage of labour"],
    answer: 0,
    why: "As output grows, a firm may buy inputs more cheaply or use machines more fully. Average cost then falls, which is an economy of scale."
  },
  {
    tags: ["waec-econ"],
    topic: "Public finance",
    q: "What is a progressive tax?",
    choices: ["A tax that takes a larger percentage of income as income rises", "A tax that takes the same percentage from everyone", "A tax only on imports", "A gift from the government"],
    answer: 0,
    why: "Under a progressive tax, the rate rises with income, so higher earners pay a larger fraction. A proportional tax takes the same percentage from each income."
  },
  {
    tags: ["waec-econ"],
    topic: "Public finance",
    q: "What is an indirect tax?",
    choices: ["A tax on goods and services, such as a sales tax", "A tax taken directly from income", "A tax on a person's name", "A subsidy"],
    answer: 0,
    why: "An indirect tax is collected through spending, often included in the price of a good. Income tax is a direct tax because it is taken from income."
  },
  {
    tags: ["waec-econ"],
    topic: "Markets",
    q: "Which feature makes national defence a public good?",
    choices: ["One person's protection does not reduce another's, and people cannot easily be excluded", "It can be sold in separate units to each citizen only", "It is used up when one person benefits", "It has a market price for each unit of safety"],
    answer: 0,
    why: "A public good is non-rival and non-excludable. Defence protects everyone in the country at the same time, and people who do not pay cannot easily be left unprotected."
  },
  {
    tags: ["waec-econ"],
    topic: "Inflation",
    q: "What is cost-push inflation?",
    choices: ["Prices rise because the costs of production rise", "Prices rise because households suddenly save all their income", "Prices fall as wages rise", "Demand increases while costs stay constant, which is demand-pull"],
    answer: 0,
    why: "If wages, fuel or imported materials become more expensive, firms' costs rise. They may pass those costs on as higher prices."
  },
  {
    tags: ["waec-econ"],
    topic: "Trade",
    q: "What happens to exports and imports if a country's currency depreciates?",
    choices: ["Exports become cheaper abroad and imports become dearer at home", "Exports become dearer and imports cheaper", "Neither price changes", "Trade stops"],
    answer: 0,
    why: "Depreciation means the currency buys less foreign currency, so foreign buyers find the country's goods cheaper and home buyers find imports dearer. Export volumes tend to rise and import volumes to fall."
  },
  {
    tags: ["waec-econ"],
    topic: "Trade",
    q: "What is invisible trade?",
    choices: ["Trade in services", "Trade in physical goods", "Smuggling", "The sale of banknotes as paper"],
    answer: 0,
    why: "Visible trade is trade in goods. Invisible trade is trade in services such as banking, insurance, tourism and shipping."
  },
  {
    tags: ["waec-econ"],
    topic: "Public finance",
    q: "What is a budget deficit?",
    choices: ["Government spending greater than government revenue", "Revenue greater than spending", "Exports greater than imports", "A balanced budget"],
    answer: 0,
    why: "The budget compares what the government spends with what it raises in taxes and other revenue. If spending is larger, the budget is in deficit."
  },
  {
    tags: ["waec-econ"],
    topic: "Markets",
    q: "What is an oligopoly?",
    choices: ["A market dominated by a few large firms", "A market with one seller", "A market with perfect information and countless firms", "A market with no barriers of any kind"],
    answer: 0,
    why: "In an oligopoly a small number of firms supply most of the market, so each must consider the reactions of the others. It is neither perfect competition nor a pure monopoly."
  },
  {
    tags: ["waec-econ"],
    topic: "Money",
    q: "Why is money a unit of account?",
    choices: ["It provides a common measure for valuing goods", "It must be eaten", "It cannot be counted", "It is always a commodity such as salt"],
    answer: 0,
    why: "Prices express the value of different goods in the same unit. That common measure is money acting as a unit of account."
  },
  {
    tags: ["waec-econ"],
    topic: "Unemployment",
    q: "Workers lose jobs because a mine closes and their skills are not needed in growing industries. What unemployment is this?",
    choices: ["Structural", "Frictional unemployment lasting a few days between similar jobs", "A surplus of vacancies in mining", "Seasonal work that returns next month in the same mine"],
    answer: 0,
    why: "Structural unemployment happens when the pattern of industry changes and workers' skills no longer match the jobs available. Retraining or moving may be needed."
  },
  {
    tags: ["waec-econ"],
    topic: "Production",
    q: "What reward does land receive in the traditional classification of factor incomes?",
    choices: ["Rent", "Wages", "Interest", "Profit"],
    answer: 0,
    why: "In the usual classification, land earns rent, labour earns wages, capital earns interest and enterprise earns profit. The reward is the income paid to that factor."
  },
  {
    tags: ["waec-econ"],
    topic: "Trade",
    q: "What is a quota?",
    choices: ["A limit on the quantity of a good that may be imported", "A tax on income", "A gift of foreign currency", "A type of bank deposit"],
    answer: 0,
    why: "A quota restricts the physical amount of an import. Unlike a tariff, it does not work by adding a tax to the price."
  },
  {
    tags: ["waec-econ"],
    topic: "Banking",
    q: "What does it mean to say a central bank is the lender of last resort?",
    choices: ["It can lend to commercial banks when they cannot obtain funds elsewhere", "It lends only to households for shopping", "It refuses all loans", "It prints goods rather than money"],
    answer: 0,
    why: "If a commercial bank faces a shortage of funds, the central bank can provide liquidity as a last source of lending. This role helps maintain confidence in the banking system."
  },
  {
    tags: ["upper-econ", "waec-econ"],
    topic: "Production",
    q: "What is the reward earned by labour in the traditional classification?",
    choices: ["Wages", "Rent", "Interest", "A tariff"],
    answer: 0,
    why: "Labour is the human effort used in production, and its payment is wages. Rent is linked to land and interest to capital."
  },
  {
    tags: ["gcse-geo", "upper-geo", "waec-geo"],
    topic: "Rivers",
    q: "Which process makes pebbles in a river smaller and rounder as they knock together?",
    choices: ["Attrition", "Hydraulic action", "Longshore drift", "Subduction"],
    answer: 0,
    why: "Attrition is the wearing down of the load as particles collide. The collisions chip the corners away, so the pebbles become smaller and rounder."
  },
  {
    tags: ["jamb-geo"],
    topic: "Weather",
    q: "Which instrument measures rainfall?",
    choices: ["A rain gauge", "A barometer", "A wind vane", "A thermometer"],
    answer: 0,
    why: "A rain gauge collects precipitation so the depth of rainfall can be measured. A barometer measures air pressure and a wind vane shows wind direction."
  },
  {
    tags: ["jamb-agri"],
    topic: "Livestock",
    q: "Which feed is roughage for a ruminant?",
    choices: ["Hay or fresh grass", "A bottle of cooking oil only", "Cocoa beans as the whole diet", "Dry cement"],
    answer: 0,
    why: "Roughage is bulky fibrous feed such as grass or hay. Ruminants are adapted to digest this fibrous material."
  },
  {
    tags: ["jamb-econ"],
    topic: "Basic concepts",
    q: "What does a point inside a production possibility curve show?",
    choices: ["Resources are not fully used", "The economy is producing beyond its resources", "Opportunity cost is zero", "Only one good can ever be made"],
    answer: 0,
    why: "The curve shows the maximum combinations of two goods when resources are fully used. A point inside the curve means some resources are idle or used inefficiently."
  },
  {
    tags: ["jamb-econ"],
    topic: "Demand",
    q: "What is the difference between an extension of demand and an increase in demand?",
    choices: ["An extension is a movement along the curve; an increase is a shift of the curve", "They are identical", "An increase is always caused by a higher price", "An extension shifts the curve to the left"],
    answer: 0,
    why: "A change in the good's own price causes a movement along the demand curve, called an extension or contraction. A change in income, tastes or the price of another good shifts the whole curve."
  },
  {
    tags: ["jamb-econ"],
    topic: "Supply",
    q: "A fall in the cost of raw materials will usually do what to the supply curve?",
    choices: ["Shift it to the right", "Shift it to the left", "Leave it unchanged", "Make it vertical at a quantity of zero"],
    answer: 0,
    why: "Lower costs make production more profitable at each price, so firms supply more. The supply curve shifts to the right."
  },
  {
    tags: ["jamb-econ"],
    topic: "Price",
    q: "A maximum price is set below equilibrium. What is likely?",
    choices: ["A shortage", "A surplus", "No change in quantity", "A surplus of unsold goods"],
    answer: 0,
    why: "A maximum price, or price ceiling, that is below equilibrium keeps the price too low for the market to clear. Quantity demanded then exceeds quantity supplied."
  },
  {
    tags: ["jamb-econ"],
    topic: "Elasticity",
    q: "The price of a good rises by 10% and quantity demanded falls by 5%. What is the price elasticity of demand?",
    choices: ["0.5, so demand is inelastic", "2, so demand is elastic", "15, so demand is perfectly elastic", "0, so demand is perfectly inelastic"],
    answer: 0,
    why: "Elasticity is 5% divided by 10%, which is 0.5. Because this is less than 1, demand is inelastic."
  },
  {
    tags: ["jamb-econ"],
    topic: "Demand",
    q: "What happens to demand for an inferior good when consumers' incomes rise?",
    choices: ["Demand falls", "Demand rises", "Demand becomes perfectly elastic", "The good disappears"],
    answer: 0,
    why: "An inferior good is one that people buy less of as they become richer, often switching to a preferred alternative. Its demand therefore falls when income rises."
  },
  {
    tags: ["jamb-econ"],
    topic: "Demand",
    q: "What is derived demand?",
    choices: ["Demand for a factor that comes from the demand for the good it helps to make", "Demand that never changes", "Demand for a free good", "Demand created only by a tariff"],
    answer: 0,
    why: "Firms demand labour or machines because people demand the product those factors make. The factor's demand is derived from demand for the final good."
  },
  {
    tags: ["jamb-econ"],
    topic: "Production",
    q: "What is a capital good?",
    choices: ["A good used to produce other goods, such as a machine", "A good eaten immediately, such as a meal", "A tax", "A household's savings account only"],
    answer: 0,
    why: "Capital goods are made resources used in further production. Consumer goods, by contrast, satisfy wants directly."
  },
  {
    tags: ["jamb-econ"],
    topic: "Money",
    q: "What was a main difficulty of barter?",
    choices: ["Both people had to want each other's goods at the same time", "Money was too easy to carry", "Prices were always written down", "Banks already existed"],
    answer: 0,
    why: "Barter requires a double coincidence of wants. Money removes that difficulty by acting as a medium of exchange."
  },
  {
    tags: ["jamb-econ"],
    topic: "Money",
    q: "Which items are normally legal tender in a modern economy?",
    choices: ["Notes and coins issued by the authority", "A personal cheque", "A private IOU", "A bus ticket"],
    answer: 0,
    why: "Legal tender is money that a creditor must accept in settlement of a debt, within any legal limits. Notes and coins issued for that purpose qualify; a personal cheque does not have to be accepted."
  },
  {
    tags: ["jamb-econ"],
    topic: "Inflation",
    q: "What is deflation?",
    choices: ["A sustained fall in the general price level", "A sustained rise in the general price level", "A rise in the money supply only", "A tax cut"],
    answer: 0,
    why: "Deflation means the average level of prices falls over a period, so money gains purchasing power. Inflation is the opposite movement."
  },
  {
    tags: ["jamb-econ"],
    topic: "Public finance",
    q: "A government pays part of the cost of fertiliser so farmers pay less. What is this payment?",
    choices: ["A subsidy", "A tariff", "A quota", "A fine"],
    answer: 0,
    why: "A subsidy is money given to lower the cost of producing or buying a good. It tends to increase the quantity sold and can lower the price to buyers."
  },
  {
    tags: ["jamb-econ"],
    topic: "Trade",
    q: "What is devaluation?",
    choices: ["An official reduction in the value of a currency in a fixed exchange-rate system", "A market rise in a floating currency", "A ban on exports", "A tax on income"],
    answer: 0,
    why: "Under a fixed rate, the government can officially lower the currency's value; that is devaluation. A fall in a floating rate is depreciation, not a formal devaluation."
  },
  {
    tags: ["jamb-econ"],
    topic: "Trade",
    q: "What does the balance of payments record?",
    choices: ["A country's economic transactions with the rest of the world", "Only the government's internal budget", "Only bus fares", "The number of commercial banks"],
    answer: 0,
    why: "The balance of payments includes trade in goods and services and financial flows with other countries. It is broader than the visible balance of trade."
  },
  {
    tags: ["jamb-econ"],
    topic: "Policy",
    q: "Which pair is an example of fiscal policy?",
    choices: ["Changing government spending and taxation", "Changing only the weather", "Changing the colour of banknotes", "Closing every school"],
    answer: 0,
    why: "Fiscal policy uses the government budget, through spending and taxes, to influence the economy. Monetary policy instead uses interest rates or the money supply."
  },
  {
    tags: ["jamb-econ"],
    topic: "Policy",
    q: "Which action is monetary policy?",
    choices: ["The central bank changing the policy interest rate", "The government building a road, funded by a new tax", "A firm advertising a drink", "A household saving coins at home"],
    answer: 0,
    why: "Monetary policy works through the supply of money and the cost of borrowing. A change in the central bank's interest rate is a monetary-policy tool."
  },
  {
    tags: ["jamb-econ"],
    topic: "National income",
    q: "If the marginal propensity to consume is 0.8, what is the simple multiplier?",
    choices: ["5", "0.8", "1.8", "0.2"],
    answer: 0,
    why: "The simple multiplier is 1 / (1 − MPC). 1 / (1 − 0.8) = 1 / 0.2 = 5."
  },
  {
    tags: ["jamb-econ"],
    topic: "Trade",
    q: "What is the infant-industry argument for protection?",
    choices: ["A new industry may need temporary protection until it can compete", "Every industry should be protected forever", "Imports should never be restricted", "Protection always lowers all prices"],
    answer: 0,
    why: "A young industry may have high costs until it grows and learns. Temporary protection is argued to give it time to become competitive."
  },
  {
    tags: ["jamb-econ"],
    topic: "Population",
    q: "What is optimum population?",
    choices: ["The population that, with given resources, maximises output per person", "The largest possible population", "A population of zero", "Only the urban population"],
    answer: 0,
    why: "Optimum population is the size that gives the highest output per head with the existing resources and technology. A larger or smaller population would give a lower average output."
  },
  {
    tags: ["jamb-econ"],
    topic: "Labour",
    q: "What is occupational mobility of labour?",
    choices: ["The ability of workers to move from one type of job to another", "The ability to move house only", "The speed of a machine", "A tax on wages"],
    answer: 0,
    why: "Occupational mobility means changing occupation, which may require new skills. Geographical mobility is movement from one place to another."
  },
  {
    tags: ["jamb-econ"],
    topic: "Location",
    q: "Why might a cement works locate near a limestone quarry?",
    choices: ["The raw material is bulky and costly to transport", "Limestone has no weight", "Customers refuse local goods", "Quarries must be in city centres"],
    answer: 0,
    why: "If a raw material is heavy and loses bulk in processing, transport costs are lower when the factory is near the source. Cement production uses large quantities of limestone."
  },
  {
    tags: ["jamb-econ"],
    topic: "Markets",
    q: "What is a price floor set above equilibrium likely to cause?",
    choices: ["A surplus", "A shortage", "A fall of supply to zero", "Perfect competition"],
    answer: 0,
    why: "A minimum price above equilibrium encourages more supply and less demand. Goods are left unsold, which is a surplus."
  },
  {
    tags: ["jamb-econ"],
    topic: "Costs",
    q: "A firm has fixed costs of 200 and variable costs of 50. What is total cost?",
    choices: ["250", "150", "4", "10000"],
    answer: 0,
    why: "Total cost is fixed cost plus variable cost. 200 + 50 = 250."
  },
  {
    tags: ["jamb-econ"],
    topic: "Revenue",
    q: "A firm sells 20 units at 5 each. What is its total revenue?",
    choices: ["100", "25", "15", "4"],
    answer: 0,
    why: "Total revenue is price multiplied by quantity sold. 20 × 5 = 100."
  },
  {
    tags: ["jamb-econ"],
    topic: "Trade",
    q: "What is dumping in international trade?",
    choices: ["Selling exports below the normal cost or home price", "Giving free samples of a new textbook in school", "Balancing the budget", "Raising the exchange rate"],
    answer: 0,
    why: "Dumping means exporting a good at a price below its cost of production or below the price charged at home. Importing countries may treat it as unfair competition."
  },
  {
    tags: ["jamb-econ"],
    topic: "Banking",
    q: "What is a cheque?",
    choices: ["A written instruction to a bank to pay money from a depositor's account", "A coin", "A tax form", "A share certificate"],
    answer: 0,
    why: "A cheque tells the bank to transfer money from the writer's account to the person named. It is a means of payment, not legal tender in itself."
  },
  {
    tags: ["jamb-econ"],
    topic: "Production",
    q: "What is specialisation?",
    choices: ["Concentrating on a particular task or product", "Producing every good in small amounts with no skill", "Refusing to trade", "Taxing all output"],
    answer: 0,
    why: "Specialisation means a person, firm or country focuses on what it does relatively well. Output can rise, but trade is then needed to obtain other goods."
  },
  {
    tags: ["jamb-econ"],
    topic: "Inflation",
    q: "Who is most likely to lose from unexpected inflation?",
    choices: ["A person on a fixed income", "A borrower who repays a fixed sum with money that has lost value", "A firm that can raise its prices immediately", "Nobody, because all prices and incomes are unchanged"],
    answer: 0,
    why: "If prices rise and a person's income stays fixed, that person can buy less. Borrowers may gain if they repay fixed debts with money of lower value, while lenders and fixed-income receivers lose."
  },
  {
    tags: ["jamb-econ"],
    topic: "Markets",
    q: "What is a merit good?",
    choices: ["A good that is under-consumed if left only to the market, such as education", "A good that harms the user and others, such as a polluting activity", "A free good with no opportunity cost", "A good that cannot be produced"],
    answer: 0,
    why: "Merit goods, such as education and basic healthcare, are thought to be provided in too small a quantity by the market alone because people undervalue their benefits. Governments often support them."
  },
  {
    tags: ["jamb-econ"],
    topic: "Markets",
    q: "What is an externality?",
    choices: ["A cost or benefit that affects someone who is not part of the transaction", "The price printed on a packet", "A tax paid by the seller only", "The wage of the seller"],
    answer: 0,
    why: "An externality spills over to a third party. Pollution is a negative externality, while a neighbour's bees pollinating a farm can be a positive one."
  },
  {
    tags: ["jamb-econ"],
    topic: "Unemployment",
    q: "Hotel workers in a tourist town lose work outside the holiday months. What unemployment is this?",
    choices: ["Seasonal", "Structural unemployment caused by a mine closing forever", "Frictional unemployment of one day between identical jobs", "A surplus of tourists"],
    answer: 0,
    why: "Seasonal unemployment happens because demand for some jobs changes regularly with the time of year. The workers may be employed again when the season returns."
  },
  {
    tags: ["jamb-econ"],
    topic: "National income",
    q: "Why can real GDP be more useful than money GDP when comparing years?",
    choices: ["Real GDP removes the effect of price changes", "Money GDP ignores output", "Real GDP counts only coins", "Price changes never affect money GDP"],
    answer: 0,
    why: "Money, or nominal, GDP can rise just because prices have risen. Real GDP is adjusted for inflation, so it shows changes in the volume of output."
  },
  {
    tags: ["jamb-econ"],
    topic: "Production",
    q: "What is the main aim of a private firm in a market economy?",
    choices: ["Profit", "To make losses on purpose", "To avoid all customers", "To set taxes"],
    answer: 0,
    why: "Private firms usually produce in order to make profit, though they may also seek growth or a larger market share. Profit is revenue minus cost."
  },
  {
    tags: ["jamb-econ"],
    topic: "Demand",
    q: "If two goods are complements, what is the cross elasticity of demand?",
    choices: ["Negative", "Always positive", "Always zero", "Infinite for every pair"],
    answer: 0,
    why: "Cross elasticity measures how demand for one good responds to the price of another. For complements it is negative, because a higher price of one reduces demand for the other."
  },
  {
    tags: ["jamb-econ"],
    topic: "Supply",
    q: "What is joint supply?",
    choices: ["Production of one good automatically yields another, such as beef and hides", "Two firms merging", "A tax on two goods", "Supply that never changes"],
    answer: 0,
    why: "Joint supply occurs when two products come from the same process. Increasing beef production also increases the supply of hides."
  },
  {
    tags: ["jamb-econ"],
    topic: "Money",
    q: "What does a rise in the general price level do to the value of money?",
    choices: ["It reduces the value of money", "It increases the value of money", "It leaves purchasing power unchanged", "It abolishes prices"],
    answer: 0,
    why: "If prices rise, each unit of money buys fewer goods. The purchasing power, or value, of money therefore falls."
  },
  {
    tags: ["jamb-econ"],
    topic: "Trade",
    q: "Which policy removes barriers to imports and exports?",
    choices: ["Free trade", "A complete ban on all imports", "A high tariff on every good", "A quota of zero"],
    answer: 0,
    why: "Free trade allows goods and services to move without tariffs, quotas or similar barriers. Protection does the opposite."
  },
  {
    tags: ["jamb-econ"],
    topic: "Banking",
    q: "Why do commercial banks keep a cash reserve?",
    choices: ["To meet customers' withdrawals", "To stop all lending forever", "To pay farmers a subsidy", "To print new notes"],
    answer: 0,
    why: "Depositors may ask for cash at any time, so a bank cannot lend every deposit. A reserve lets it meet normal withdrawals while lending the remainder."
  },
  {
    tags: ["jamb-econ"],
    topic: "Population",
    q: "A census is used mainly to do what?",
    choices: ["Count the population and collect information about it", "Set the price of bread", "Replace the budget", "Abolish taxes"],
    answer: 0,
    why: "A census counts people and often records age, occupation and housing. Governments use it to plan services."
  },
  {
    tags: ["jamb-econ"],
    topic: "Labour",
    q: "What is geographical mobility of labour?",
    choices: ["Workers moving from one place to another for work", "Workers changing only their job title in the same chair", "Machines moving themselves", "Goods being exported"],
    answer: 0,
    why: "Geographical mobility is the ease with which workers can move between areas. Housing costs or family ties can limit it."
  },
  {
    tags: ["jamb-econ"],
    topic: "Costs",
    q: "What happens to average fixed cost as output rises?",
    choices: ["It falls", "It rises in proportion to output", "It stays equal to total cost", "It becomes a variable cost"],
    answer: 0,
    why: "Total fixed cost is spread over more units as output increases. Average fixed cost, which is total fixed cost divided by output, therefore falls."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Nigeria",
    q: "In which year did Nigeria become independent?",
    choices: ["1960", "1914", "1999", "1885"],
    answer: 0,
    why: "Nigeria gained independence from Britain on 1 October 1960. The year 1914 was the amalgamation, not independence."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Nigeria",
    q: "What happened in Nigeria in 1914?",
    choices: ["The Northern and Southern protectorates were amalgamated", "Nigeria became independent", "The 1999 Constitution was written", "Abuja replaced Lagos as capital"],
    answer: 0,
    why: "In 1914 Lord Lugard amalgamated the Northern and Southern protectorates to form Nigeria. Independence came later, in 1960."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Nigeria",
    q: "Who carried out the 1914 amalgamation of Nigeria?",
    choices: ["Lord Lugard", "The United Nations", "The African Union", "A committee of ECOWAS"],
    answer: 0,
    why: "Frederick Lugard, as Governor-General, oversaw the joining of the Northern and Southern protectorates in 1914. ECOWAS and the African Union did not yet exist."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Culture",
    q: "For what is the ancient Nok culture of central Nigeria best known?",
    choices: ["Terracotta sculptures and early iron-working", "Building the pyramids of Egypt", "Writing the 1999 Constitution", "Founding ECOWAS"],
    answer: 0,
    why: "The Nok culture, in what is now central Nigeria, produced distinctive terracotta figures and worked iron. It is one of the best-known early cultures of the region."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Trade",
    q: "Which goods were central to the trans-Saharan trade?",
    choices: ["Gold from the south and salt from the desert", "Coal and computers", "Rubber and crude oil only", "Tea from China as the only goods"],
    answer: 0,
    why: "Traders crossed the Sahara with gold, salt, cloth, kola nuts and other goods. Gold moved north and salt was brought south, often by camel caravan."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Trade",
    q: "Which animal made long-distance travel across the Sahara possible for traders?",
    choices: ["The camel", "The horse only, with no camels used", "The elephant as the usual pack animal", "The donkey of the rainforest"],
    answer: 0,
    why: "Camels can travel for long periods with little water and carry heavy loads. They were the main transport of the trans-Saharan caravans."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Empires",
    q: "Which West African empires grew rich partly through control of trans-Saharan trade?",
    choices: ["Ghana, Mali and Songhai", "Benin, Kongo and Great Zimbabwe only", "The Roman and British empires", "None, because the trade avoided empires"],
    answer: 0,
    why: "The empires of Ghana, Mali and Songhai taxed and protected trade across the Sahara. Control of routes and of gold helped them prosper."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Colonial rule",
    q: "What was indirect rule in Northern Nigeria?",
    choices: ["British administration through existing traditional rulers", "Rule with no local chiefs at all", "Immediate independence in 1914", "Government by the United Nations"],
    answer: 0,
    why: "Under indirect rule, associated with Lugard, the British governed through emirs and other existing authorities. Local rulers collected tax and kept order under British supervision."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Colonial rule",
    q: "Which European country colonised the territory that became Nigeria?",
    choices: ["Britain", "France", "Portugal", "Germany"],
    answer: 0,
    why: "Nigeria was a British colony until independence in 1960. France colonised neighbouring territories such as Dahomey, now Benin, but not Nigeria as a whole."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Colonial rule",
    q: "Which export crops were important in the colonial economy of Nigeria?",
    choices: ["Cocoa, groundnuts and palm produce", "Only wheat and apples", "Only diamonds from South Africa", "No crops were exported"],
    answer: 0,
    why: "Colonial trade encouraged cash crops for export, including cocoa in the west, groundnuts in the north and palm oil in the south. These were produced for the market rather than only for local food."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Constitution",
    q: "Which constitution is the current basic law of Nigeria?",
    choices: ["The 1999 Constitution", "The 1914 amalgamation proclamation as a full modern constitution", "The independence speech of 1960 alone", "A British Act of 1807"],
    answer: 0,
    why: "Nigeria is governed under the 1999 Constitution, as amended. It provides for a federal republic with a presidential system."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Nationalism",
    q: "Which description fits the nationalist movement in Nigeria before 1960?",
    choices: ["A campaign by Nigerians for self-government and independence from Britain", "A movement to join the French empire", "A decision to remain a colony", "A war against the Nok culture"],
    answer: 0,
    why: "Nationalist leaders and parties pressed Britain for greater self-government. Their campaign led to independence on 1 October 1960."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Africa",
    q: "What was the main result of the Berlin Conference of 1884–1885?",
    choices: ["European powers set rules for partitioning Africa", "Nigeria became independent", "The trans-Saharan trade began", "The African Union was founded"],
    answer: 0,
    why: "At Berlin, European states agreed how they would claim African territory, without African participation. The conference speeded the partition of the continent."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Trade",
    q: "In which year did Britain abolish its transatlantic slave trade?",
    choices: ["1807", "1960", "1914", "1999"],
    answer: 0,
    why: "The British Parliament passed the Act abolishing the British slave trade in 1807. This did not immediately free all enslaved people, but it made the trade illegal for British subjects."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Civil war",
    q: "When was the Nigerian Civil War?",
    choices: ["1967 to 1970", "1914 to 1918", "1960 to 1963", "1999 to 2003"],
    answer: 0,
    why: "The Nigerian Civil War, also known as the Biafran war, was fought from 1967 to 1970. It followed the attempted secession of the Eastern Region."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "International",
    q: "In which year was the Organisation of African Unity founded?",
    choices: ["1963", "2002", "1945", "1975"],
    answer: 0,
    why: "The OAU was founded in 1963 to promote unity and independence in Africa. It was replaced by the African Union in 2002."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "International",
    q: "What replaced the Organisation of African Unity in 2002?",
    choices: ["The African Union", "ECOWAS", "The United Nations", "The British Empire"],
    answer: 0,
    why: "The African Union was launched in 2002 as the successor to the OAU. It is a continental body, whereas ECOWAS is a West African regional organisation founded in 1975."
  },
  {
    tags: ["upper-hist", "waec-hist"],
    topic: "Nigeria",
    q: "In which year did Nigeria become a republic?",
    choices: ["1963", "1960", "1914", "1885"],
    answer: 0,
    why: "Nigeria became independent in 1960 and a republic in 1963, when the British monarch ceased to be head of state. The 1963 change followed independence rather than replacing the 1914 amalgamation."
  },
  {
    tags: ["upper-business"],
    topic: "Ownership",
    q: "What is a sole trader?",
    choices: ["A business owned and controlled by one person", "A company with shares sold on a stock exchange", "A government ministry", "A partnership of twenty firms"],
    answer: 0,
    why: "A sole trader is a one-person business. The owner keeps the profit but also has unlimited liability for the debts."
  },
  {
    tags: ["upper-business"],
    topic: "Ownership",
    q: "What does unlimited liability mean for a sole trader?",
    choices: ["The owner can be required to pay business debts from personal possessions", "The owner can lose only the money invested", "The business cannot borrow", "The government pays all debts"],
    answer: 0,
    why: "There is no legal separation between the sole trader and the business. If the business cannot pay its debts, the owner's personal assets may be used."
  },
  {
    tags: ["upper-business"],
    topic: "Ownership",
    q: "What is limited liability in a limited company?",
    choices: ["Shareholders can lose only the amount they invested", "Shareholders must pay all the company's debts from their homes", "The company cannot own assets", "Workers own every decision automatically"],
    answer: 0,
    why: "A limited company is a separate legal person. Shareholders' personal risk is limited to the capital they have contributed."
  },
  {
    tags: ["upper-business"],
    topic: "Ownership",
    q: "What is a partnership?",
    choices: ["A business owned by two or more people who share the work and the profit", "A business owned by one person", "A charity that cannot trade", "A government department"],
    answer: 0,
    why: "Partners pool capital and skills and share profits, usually under a partnership agreement. In an ordinary partnership they also share responsibility for debts."
  },
  {
    tags: ["upper-business"],
    topic: "Finance",
    q: "A firm sells goods for 800 and its total costs are 500. What is its profit?",
    choices: ["300", "1300", "500", "800"],
    answer: 0,
    why: "Profit is revenue minus cost. 800 − 500 = 300."
  },
  {
    tags: ["upper-business"],
    topic: "Finance",
    q: "What is the break-even point?",
    choices: ["The output at which total revenue equals total cost", "The output at which profit is largest", "The point where revenue is zero", "The point where fixed cost disappears"],
    answer: 0,
    why: "At break-even the firm covers all its costs but makes no profit and no loss. Below that output it makes a loss; above it, a profit."
  },
  {
    tags: ["upper-business"],
    topic: "Marketing",
    q: "Which list is the marketing mix of the four Ps?",
    choices: ["Product, price, place and promotion", "Profit, plan, people and tax", "Land, labour, capital and enterprise", "Rent, wages, interest and profit"],
    answer: 0,
    why: "The four Ps are the product offered, its price, the place or distribution, and promotion. Together they form the marketing mix."
  },
  {
    tags: ["upper-business"],
    topic: "Finance",
    q: "What does a cash-flow forecast show?",
    choices: ["Expected money coming in and going out over a period", "Only the profit at the end of the year", "The names of competitors", "The colour of the product"],
    answer: 0,
    why: "A cash-flow forecast lists receipts and payments by time. It warns the firm if it may run short of cash even when it expects a profit."
  },
  {
    tags: ["upper-business"],
    topic: "Growth",
    q: "What is a franchise?",
    choices: ["The right to trade under another firm's name and system in return for a fee", "A tax on imports", "A government grant with no conditions", "A type of unlimited partnership only"],
    answer: 0,
    why: "The franchisee uses the franchisor's brand and methods and usually pays a fee or a share of revenue. The franchisee still owns their outlet."
  },
  {
    tags: ["upper-business"],
    topic: "Objectives",
    q: "Which aim is most important to a new small firm that is short of cash?",
    choices: ["Survival", "Maximising the number of countries it serves in its first week", "Becoming a monopoly immediately", "Paying no attention to customers"],
    answer: 0,
    why: "A new firm must cover its costs and avoid running out of cash if it is to continue. Survival often comes before growth."
  },
  {
    tags: ["upper-business"],
    topic: "People",
    q: "Who is a stakeholder in a business?",
    choices: ["Anyone affected by the business, such as owners, workers, customers and the local community", "Only the managing director", "Only foreign competitors", "Only the tax office"],
    answer: 0,
    why: "Stakeholders have an interest in the firm's decisions. Owners, employees, customers, suppliers and the community can all be affected."
  },
  {
    tags: ["upper-business"],
    topic: "Marketing",
    q: "What is market research?",
    choices: ["Gathering information about customers and the market", "Building a factory", "Paying wages", "Closing the accounts"],
    answer: 0,
    why: "Market research finds out what customers want, what they will pay and what rivals offer. The firm uses it to reduce the risk of launching the wrong product."
  },
  {
    tags: ["upper-business"],
    topic: "Finance",
    q: "Which item is a fixed cost for a small bakery?",
    choices: ["The monthly rent of the shop", "The flour used for each loaf", "The paper bags that vary with sales", "The yeast bought for each batch"],
    answer: 0,
    why: "Rent must be paid even if no bread is sold, so it is fixed. Flour, bags and yeast vary with the number of loaves and are variable costs."
  },
  {
    tags: ["upper-business"],
    topic: "Finance",
    q: "What is an asset?",
    choices: ["Something of value that the business owns", "A debt the business owes", "A loss", "A tax"],
    answer: 0,
    why: "Assets are resources owned by the business, such as cash, stock and equipment. Liabilities are amounts the business owes."
  },
  {
    tags: ["upper-business"],
    topic: "Trade",
    q: "What does a wholesaler do?",
    choices: ["Buys in bulk from producers and sells in smaller quantities to retailers", "Sells only to the final household and never to shops", "Makes the raw material in a mine", "Sets the country's interest rate"],
    answer: 0,
    why: "A wholesaler breaks bulk between the producer and the retailer. Retailers then sell to consumers."
  },
  {
    tags: ["upper-business"],
    topic: "People",
    q: "Why might a firm offer training to its workers?",
    choices: ["To improve their skills and productivity", "To reduce their knowledge", "To avoid having any staff", "Training has no effect on output"],
    answer: 0,
    why: "Training helps workers do tasks more accurately and quickly. A more skilled workforce can raise the quality and quantity of output."
  },
  {
    tags: ["upper-business"],
    topic: "Growth",
    q: "What is an internal economy of scale?",
    choices: ["A fall in average cost that a firm gains as it grows larger", "A rise in average cost caused by growth", "A tax reduction given to every small firm", "A fall in demand"],
    answer: 0,
    why: "As a firm increases output it may use machines more fully or buy inputs more cheaply. Those savings inside the firm are internal economies of scale."
  },
  {
    tags: ["upper-business"],
    topic: "Ownership",
    q: "What is a cooperative?",
    choices: ["A business owned and run by its members for their mutual benefit", "A company owned by one outside investor with no members", "A government army", "A sole trader with unlimited staff"],
    answer: 0,
    why: "In a cooperative the members own the business and share in decisions and benefits. A farming cooperative, for example, may buy inputs or sell crops together."
  },
  {
    tags: ["alevel-psych"],
    topic: "Approaches",
    q: "Which approach explains behaviour mainly through learning by association and consequences?",
    choices: ["The behaviourist approach", "The biological approach only", "The psychodynamic approach", "The humanistic approach"],
    answer: 0,
    why: "Behaviourists such as Pavlov and Skinner studied classical and operant conditioning. They explain behaviour as learned from the environment rather than from unconscious conflict."
  },
  {
    tags: ["alevel-psych"],
    topic: "Approaches",
    q: "Which approach studies mental processes such as memory and attention?",
    choices: ["The cognitive approach", "The behaviourist approach, which rejects studying mental processes", "The biological approach only as hormones", "The humanistic approach as self-actualisation only"],
    answer: 0,
    why: "Cognitive psychology uses models of the mind, including memory stores and schemas. It differs from behaviourism, which focused on observable stimulus and response."
  },
  {
    tags: ["alevel-psych"],
    topic: "Memory",
    q: "In the multi-store model, which are the three stores in order?",
    choices: ["Sensory register, short-term memory, long-term memory", "Long-term memory, sensory register, short-term memory", "Central executive, phonological loop, visuospatial sketchpad", "Encoding, storage and retrieval as three stores"],
    answer: 0,
    why: "Atkinson and Shiffrin's model passes information from the sensory register to short-term memory and then, with rehearsal, to long-term memory. The working-memory components belong to a later model."
  },
  {
    tags: ["alevel-psych"],
    topic: "Memory",
    q: "What capacity did Miller suggest for short-term memory?",
    choices: ["About 7 items, plus or minus 2", "Unlimited items", "One item", "About 100 items"],
    answer: 0,
    why: "Miller described short-term memory as holding about seven chunks, give or take two. Chunking groups information so that more can be held."
  },
  {
    tags: ["alevel-psych"],
    topic: "Memory",
    q: "Which component of the working-memory model directs attention and coordinates the other parts?",
    choices: ["The central executive", "The phonological loop", "The visuospatial sketchpad", "The sensory register of the multi-store model"],
    answer: 0,
    why: "Baddeley's central executive manages the slave systems and allocates attention. The phonological loop holds speech-based information and the visuospatial sketchpad holds visual and spatial information."
  },
  {
    tags: ["alevel-psych"],
    topic: "Social influence",
    q: "What did Asch's line study investigate?",
    choices: ["Conformity to a majority giving an obviously wrong answer", "Obedience to an order to give electric shocks", "The effect of sleep on memory", "Attachment in infants"],
    answer: 0,
    why: "Participants judged the length of lines while confederates sometimes gave the same wrong answer. Asch was studying how far people would conform to a unanimous majority."
  },
  {
    tags: ["alevel-psych"],
    topic: "Social influence",
    q: "What was Milgram studying when participants were told to give electric shocks?",
    choices: ["Obedience to authority", "Conformity in judging line length", "Classical conditioning of dogs", "The capacity of short-term memory"],
    answer: 0,
    why: "An experimenter in authority instructed participants to continue. Milgram was measuring obedience, not conformity to a group of equals."
  },
  {
    tags: ["alevel-psych"],
    topic: "Research methods",
    q: "Which ethical right lets a participant leave a study at any time?",
    choices: ["The right to withdraw", "Deception", "A duty to continue whatever the harm", "Confidentiality of the researcher's password only"],
    answer: 0,
    why: "Participants must be free to stop without penalty. That right to withdraw is a standard ethical protection, along with informed consent and protection from harm."
  },
  {
    tags: ["alevel-psych"],
    topic: "Research methods",
    q: "In an experiment on revision technique and test score, which variable is the dependent variable?",
    choices: ["The test score", "The revision technique", "The time of day if it was held constant", "The consent form"],
    answer: 0,
    why: "The dependent variable is the outcome that is measured, here the test score. The revision technique is the independent variable that the researcher changes."
  },
  {
    tags: ["alevel-psych"],
    topic: "Research methods",
    q: "Why does a correlation not prove that one variable causes another?",
    choices: ["The two variables may both be influenced by a third factor", "A correlation is always zero", "Only negative correlations can be calculated", "Experiments cannot measure variables"],
    answer: 0,
    why: "A correlation shows that two variables change together, not why they do. Another variable may cause both, so a separate experiment is needed to test causation."
  },
  {
    tags: ["alevel-psych"],
    topic: "Biopsychology",
    q: "Which part of a neuron receives signals from other neurons?",
    choices: ["The dendrites", "The myelin sheath as a receiver of chemicals", "The nucleus of a muscle cell", "The synapse gap itself, which is empty space"],
    answer: 0,
    why: "Dendrites carry incoming signals towards the cell body. The axon then carries an impulse away from the cell body towards the axon terminals."
  },
  {
    tags: ["alevel-psych"],
    topic: "Biopsychology",
    q: "How is a signal passed chemically across a synapse?",
    choices: ["Neurotransmitter is released and binds to receptors on the next neuron", "The axon touches the next cell with no gap", "Blood carries the impulse across", "DNA moves across the cleft"],
    answer: 0,
    why: "When an impulse arrives, vesicles release neurotransmitter into the synaptic cleft. The chemical binds to receptors and may trigger a new impulse in the next neuron."
  },
  {
    tags: ["alevel-psych"],
    topic: "Biopsychology",
    q: "Which division of the autonomic nervous system prepares the body for fight or flight?",
    choices: ["The sympathetic division", "The parasympathetic division", "The somatic system that only digests food", "The spinal reflex with no brain involved in every case"],
    answer: 0,
    why: "The sympathetic division increases heart rate and breathing and redirects blood to the muscles. The parasympathetic division restores the body towards rest."
  },
  {
    tags: ["alevel-psych"],
    topic: "Biopsychology",
    q: "Which brain area is most associated with speech production?",
    choices: ["Broca's area", "The visual cortex", "The auditory canal", "The cerebellum as the only language area"],
    answer: 0,
    why: "Broca's area, in the frontal lobe, is involved in producing fluent speech. Damage can cause slow, effortful speech while understanding remains relatively better."
  },
  {
    tags: ["alevel-psych"],
    topic: "Approaches",
    q: "In classical conditioning, what is a conditioned stimulus?",
    choices: ["A previously neutral stimulus that now produces a learned response", "A stimulus that automatically produces a reflex before any learning", "A reward given after a behaviour", "A punishment"],
    answer: 0,
    why: "Before conditioning, a bell does not make a dog salivate; food does. After the bell is paired with food, the bell becomes a conditioned stimulus that produces a conditioned response."
  },
  {
    tags: ["alevel-psych"],
    topic: "Approaches",
    q: "In operant conditioning, what is negative reinforcement?",
    choices: ["Removing an unpleasant stimulus after a behaviour, which makes the behaviour more likely", "Adding a punishment to stop a behaviour", "Ignoring behaviour", "Pairing a bell with food"],
    answer: 0,
    why: "Reinforcement increases a behaviour. Negative reinforcement does so by taking away something unpleasant, whereas punishment is intended to decrease a behaviour."
  },
  {
    tags: ["alevel-psych"],
    topic: "Attachment",
    q: "In Ainsworth's Strange Situation, how does a securely attached infant typically behave when the caregiver returns?",
    choices: ["The infant seeks comfort and is then soothed", "The infant ignores the caregiver", "The infant is inconsolable and also resists comfort", "The infant shows no attachment behaviour at any point"],
    answer: 0,
    why: "Secure infants are upset by separation but are quickly comforted on reunion. Avoidant infants may not seek comfort, and resistant infants both seek and resist it."
  },
  {
    tags: ["alevel-psych"],
    topic: "Research methods",
    q: "What is a disadvantage of a repeated-measures design?",
    choices: ["Participants may do better on the second task because of practice", "It needs twice as many participants as an independent-groups design for the same comparison", "Participant variables are larger than in independent groups", "It cannot use a dependent variable"],
    answer: 0,
    why: "The same people take part in every condition, so differences between people are controlled. They may, however, improve or become tired, which are order effects."
  },
  {
    tags: ["jamb-econ"],
    topic: "Markets",
    q: "A normal good has positive income elasticity. What does that mean?",
    choices: ["Demand rises when income rises", "Demand falls when income rises", "Demand does not depend on income", "The good is free"],
    answer: 0,
    why: "Income elasticity is the responsiveness of demand to income. A positive value means buyers purchase more of the good as their incomes increase, which is the definition of a normal good."
  },
  {
    tags: ["waec-gov"],
    topic: "Concepts",
    q: "What is political power?",
    choices: ["The ability to make people or institutions do what one wants in public life", "Only the possession of money", "A school's timetable", "A type of soil"],
    answer: 0,
    why: "Power is the ability to influence or compel behaviour. In politics it is used to make and enforce public decisions."
  },
  {
    tags: ["waec-gov"],
    topic: "Concepts",
    q: "How is authority different from bare power?",
    choices: ["Authority is power that is accepted as rightful", "Authority is always illegal", "Authority needs no obedience", "Authority and power are unrelated words for wealth"],
    answer: 0,
    why: "Authority is legitimate power: people recognise the holder's right to give orders. Power that is not accepted as rightful may rely on force alone."
  },
  {
    tags: ["waec-gov"],
    topic: "Concepts",
    q: "What is legitimacy?",
    choices: ["The acceptance that a government has the right to rule", "The size of the army", "A tax rate", "The number of political parties"],
    answer: 0,
    why: "A government is legitimate when citizens accept its right to exercise authority. Legitimacy can come from elections, tradition or the law."
  },
  {
    tags: ["waec-gov"],
    topic: "Concepts",
    q: "What is sovereignty?",
    choices: ["Supreme power to make decisions for a state", "A local council by-law only", "A pressure group", "A school rule"],
    answer: 0,
    why: "Sovereignty means final authority within a territory, not subject to a higher body inside that state. A sovereign state decides its own laws."
  },
  {
    tags: ["waec-gov"],
    topic: "Democracy",
    q: "What is democracy?",
    choices: ["Government based on the will of the people", "Rule by one person with no elections", "Rule by the army alone", "Government with no laws"],
    answer: 0,
    why: "Democracy means rule by the people, usually through elections and accountable institutions. Citizens choose representatives and can remove them at later elections."
  },
  {
    tags: ["waec-gov"],
    topic: "Rule of law",
    q: "Which statement best expresses the rule of law?",
    choices: ["Everyone, including rulers, is subject to the law", "Rulers are above the law", "Only the poor must obey the law", "The army replaces the courts"],
    answer: 0,
    why: "The rule of law means the law is supreme and applies equally. No official is entitled to act outside it."
  },
  {
    tags: ["waec-gov"],
    topic: "Constitution",
    q: "What is a constitution?",
    choices: ["The body of rules by which a state is governed", "A party's election slogan", "A budget speech", "A census form"],
    answer: 0,
    why: "A constitution sets out the main institutions of government and their powers, and often the rights of citizens. It is the basic law of the state."
  },
  {
    tags: ["waec-gov"],
    topic: "Constitution",
    q: "Nigeria's constitution is best described as which type?",
    choices: ["A written constitution", "An unwritten constitution like that of the United Kingdom", "No constitution at all", "A collection of party manifestos only"],
    answer: 0,
    why: "Nigeria has a single written constitution, the 1999 Constitution as amended. The United Kingdom's constitution is unwritten in the sense that it is not contained in one codified document."
  },
  {
    tags: ["waec-gov"],
    topic: "Separation of powers",
    q: "Which institution makes laws in a separation-of-powers system?",
    choices: ["The legislature", "The judiciary", "The civil service alone", "A pressure group"],
    answer: 0,
    why: "The legislature debates and passes laws. The executive carries them out, and the judiciary interprets them and settles disputes."
  },
  {
    tags: ["waec-gov"],
    topic: "Separation of powers",
    q: "What is the main job of the executive?",
    choices: ["To carry out and enforce the laws", "To interpret the constitution in court", "To replace the electorate", "To print school textbooks only"],
    answer: 0,
    why: "The executive implements policy and enforces the law. In Nigeria the president heads the executive."
  },
  {
    tags: ["waec-gov"],
    topic: "Separation of powers",
    q: "What is the main job of the judiciary?",
    choices: ["To interpret the law and settle disputes", "To pass the annual budget as the legislature", "To command the army", "To conduct a census"],
    answer: 0,
    why: "Courts apply the law to cases and can interpret the constitution. They do not make the general laws, which is the legislature's role."
  },
  {
    tags: ["waec-gov"],
    topic: "Nigeria",
    q: "How is Nigeria's system of government best described?",
    choices: ["A federal republic with a presidential system", "A unitary monarchy", "A confederation with no central government", "A parliamentary system with a prime minister as head of government"],
    answer: 0,
    why: "Nigeria is a federation of states with a republican constitution. The president is both head of state and head of government."
  },
  {
    tags: ["waec-gov"],
    topic: "Nigeria",
    q: "What are the two houses of Nigeria's National Assembly?",
    choices: ["The Senate and the House of Representatives", "The House of Lords and the House of Commons", "The Supreme Court and the Cabinet", "The state assemblies only"],
    answer: 0,
    why: "Nigeria's legislature is bicameral. It consists of the Senate and the House of Representatives, together called the National Assembly."
  },
  {
    tags: ["waec-gov"],
    topic: "Elections",
    q: "What is the franchise?",
    choices: ["The right to vote", "The right to avoid all laws", "A government contract", "A type of tax"],
    answer: 0,
    why: "The franchise is the right to vote in an election. Universal adult suffrage means that right belongs to adult citizens, subject to lawful exceptions."
  },
  {
    tags: ["waec-gov"],
    topic: "Elections",
    q: "Which body organises federal elections in Nigeria?",
    choices: ["The Independent National Electoral Commission", "The Supreme Court acting as a political party", "ECOWAS alone", "The United Nations General Assembly"],
    answer: 0,
    why: "INEC, the Independent National Electoral Commission, registers voters and conducts federal and other elections in Nigeria. It is the electoral body, not a court or a foreign organisation."
  },
  {
    tags: ["waec-gov"],
    topic: "Elections",
    q: "Why is a secret ballot used?",
    choices: ["So voters can choose without intimidation", "So party agents can see every choice", "To stop counting", "To abolish parties"],
    answer: 0,
    why: "A secret ballot keeps each person's vote private. Voters are then freer from threats or bribery."
  },
  {
    tags: ["waec-gov"],
    topic: "Participation",
    q: "How is a pressure group different from a political party?",
    choices: ["A pressure group seeks to influence policy, while a party seeks to win office and govern", "A pressure group always forms the government", "A party never contests elections", "There is no difference"],
    answer: 0,
    why: "Political parties nominate candidates and aim to control government. Pressure groups try to influence decisions on particular interests without usually becoming the government themselves."
  },
  {
    tags: ["waec-gov"],
    topic: "Participation",
    q: "What is public opinion?",
    choices: ["The views of the public on issues of common concern", "A law passed by the Senate", "A court judgment", "A secret treaty"],
    answer: 0,
    why: "Public opinion is what citizens think about public questions. Governments and parties pay attention to it through elections, the media and polls."
  },
  {
    tags: ["waec-gov"],
    topic: "International",
    q: "In which year was the United Nations founded?",
    choices: ["1945", "1960", "1914", "2002"],
    answer: 0,
    why: "The United Nations was founded in 1945 after the Second World War. Its aims include international peace and cooperation."
  },
  {
    tags: ["waec-gov"],
    topic: "International",
    q: "Which country is a permanent member of the UN Security Council?",
    choices: ["China", "Nigeria", "Ghana", "Kenya"],
    answer: 0,
    why: "The five permanent members are China, France, Russia, the United Kingdom and the United States. Nigeria is a UN member but not a permanent member of the Security Council."
  },
  {
    tags: ["waec-gov"],
    topic: "International",
    q: "What is the African Union?",
    choices: ["The continental organisation of African states that succeeded the OAU", "A committee of the Nigerian Senate", "A West African currency", "A single national political party"],
    answer: 0,
    why: "The African Union, formed in 2002, replaced the Organisation of African Unity. It brings together African states to promote unity, peace and development."
  },
  {
    tags: ["waec-gov"],
    topic: "International",
    q: "Which organisation is a regional body of West African states?",
    choices: ["ECOWAS", "The UN Security Council", "The House of Representatives", "INEC"],
    answer: 0,
    why: "ECOWAS is the Economic Community of West African States, founded in 1975. It is regional, whereas the United Nations is global."
  },
  {
    tags: ["waec-gov"],
    topic: "Federalism",
    q: "What does federalism divide?",
    choices: ["Powers between a central government and component states", "The country into one government with no states", "Only the army from the police, with no constitution", "Private businesses from one another"],
    answer: 0,
    why: "In a federation, the constitution shares power between the centre and the states. Nigeria uses this arrangement."
  },
  {
    tags: ["waec-gov"],
    topic: "Systems",
    q: "Where is power concentrated in a unitary system?",
    choices: ["At the central government", "Equally in many sovereign states with a weak centre", "In every village with no centre", "In the courts only"],
    answer: 0,
    why: "A unitary constitution places final authority in the national government. Local councils exist only with powers the centre allows."
  },
  {
    tags: ["waec-gov"],
    topic: "Systems",
    q: "What is a confederation?",
    choices: ["A loose association of states that keep most sovereignty", "A single state with a very strong centre", "A military government", "A one-party state"],
    answer: 0,
    why: "In a confederation the member states remain largely sovereign and the central body has limited powers. A federation gives the centre stronger constitutional authority."
  },
  {
    tags: ["waec-gov"],
    topic: "Separation of powers",
    q: "What are checks and balances?",
    choices: ["Powers that let each branch limit the others", "A rule that one branch does everything", "The counting of ballot papers only", "A type of tax"],
    answer: 0,
    why: "Checks and balances stop any one branch from becoming absolute. For example, a legislature may pass a law and a court may review whether it fits the constitution."
  },
  {
    tags: ["waec-gov"],
    topic: "Judiciary",
    q: "Why should the judiciary be independent?",
    choices: ["So cases can be decided according to law rather than political pressure", "So judges can ignore the constitution", "So the executive can instruct verdicts", "Independence is unnecessary"],
    answer: 0,
    why: "Judicial independence protects fair trials and the rule of law. Judges should not be controlled by the government of the day when deciding cases."
  },
  {
    tags: ["waec-gov"],
    topic: "Rights",
    q: "What are fundamental human rights?",
    choices: ["Basic freedoms guaranteed to individuals, such as liberty and fair hearing", "Privileges of rulers only", "Taxes", "Military ranks"],
    answer: 0,
    why: "Fundamental rights protect people against arbitrary power. Nigeria's constitution guarantees rights such as personal liberty and a fair hearing."
  },
  {
    tags: ["waec-gov"],
    topic: "Citizenship",
    q: "A person born in Nigeria of Nigerian parents is a citizen by what means?",
    choices: ["Birth", "A foreign treaty only", "Winning a lottery", "Joining a pressure group"],
    answer: 0,
    why: "Citizenship by birth follows from being born in the circumstances the constitution recognises, including birth to Nigerian parents. Naturalisation is a later grant to a foreigner."
  },
  {
    tags: ["waec-gov"],
    topic: "Administration",
    q: "What is the role of the civil service?",
    choices: ["To advise ministers and carry out government policy on a permanent basis", "To stand as a political party", "To replace the courts", "To command the armed forces as politicians"],
    answer: 0,
    why: "Civil servants are career officials who remain when governments change. They implement decisions and provide advice, while ministers are politically responsible."
  },
  {
    tags: ["waec-gov"],
    topic: "Local government",
    q: "Why is local government described as the government closest to the people?",
    choices: ["It provides local services and is based in the community", "It signs treaties of defence", "It amends the federal constitution alone", "It issues the national currency"],
    answer: 0,
    why: "Local councils deal with community needs such as markets, local roads and sanitation. They are nearer to daily life than the federal government."
  },
  {
    tags: ["waec-gov"],
    topic: "Elections",
    q: "What is a by-election?",
    choices: ["An election to fill a seat that has become vacant between general elections", "The first election of a new country", "A vote inside a cabinet", "A census"],
    answer: 0,
    why: "If a legislator dies or resigns, a by-election chooses a replacement for that constituency or district. It is not a full general election."
  },
  {
    tags: ["waec-gov"],
    topic: "Parties",
    q: "What is a one-party system?",
    choices: ["A system in which only one party is allowed to govern", "A system with many competing parties", "A system with no government", "Rule by judges"],
    answer: 0,
    why: "In a one-party state a single party holds power and rivals are banned or made ineffective. A multi-party system allows competition."
  },
  {
    tags: ["waec-gov"],
    topic: "Parties",
    q: "What is an advantage of a multi-party system?",
    choices: ["Voters have a choice of programmes and leaders", "It abolishes elections", "It guarantees that one party rules forever", "It removes the courts"],
    answer: 0,
    why: "Competition among parties gives citizens alternatives at elections. It also allows opposition to criticise the government."
  },
  {
    tags: ["waec-gov"],
    topic: "Military rule",
    q: "What is a coup d'état?",
    choices: ["An unconstitutional seizure of government, often by force", "A lawful election", "A constitutional amendment passed by the legislature", "A census"],
    answer: 0,
    why: "A coup overthrows the existing government outside the rules of the constitution, commonly by soldiers. It is not a democratic change of power."
  },
  {
    tags: ["waec-gov"],
    topic: "Nigeria",
    q: "How can a Nigerian president be removed for gross misconduct under the constitution?",
    choices: ["By impeachment through the National Assembly", "By a decision of a local market", "By a foreign newspaper", "By the civil service acting alone"],
    answer: 0,
    why: "The constitution provides impeachment as the process by which the legislature can remove the president for gross misconduct. It is a legal process, not a coup."
  },
  {
    tags: ["waec-gov"],
    topic: "Legislature",
    q: "What is a veto in a presidential system?",
    choices: ["The president's refusal to assent to a bill, which the legislature may be able to override", "A vote by schoolchildren", "A local tax", "A military parade"],
    answer: 0,
    why: "A veto lets the executive reject a bill passed by the legislature. The constitution may allow the legislature to override that refusal by a special majority."
  },
  {
    tags: ["waec-gov"],
    topic: "Legislature",
    q: "What is delegated legislation?",
    choices: ["Detailed rules made by ministers or other bodies under a power given by an Act", "A law made only by a village meeting with no statute", "A judgment of the Supreme Court", "A party manifesto"],
    answer: 0,
    why: "Parliament or the National Assembly may authorise another body to fill in details of a law. Those regulations are delegated legislation and remain under the parent Act."
  },
  {
    tags: ["waec-gov"],
    topic: "International",
    q: "Nigeria belongs to which voluntary association of states that were mostly linked with Britain?",
    choices: ["The Commonwealth", "The Security Council as a permanent member", "A unitary parliament in London", "The House of Lords"],
    answer: 0,
    why: "Nigeria is a member of the Commonwealth, an association of independent states, many of which were once under British rule. Membership does not make Nigeria a British colony."
  },
  {
    tags: ["waec-gov"],
    topic: "Federalism",
    q: "Which matter is normally controlled by the federal government rather than by one state alone?",
    choices: ["Foreign affairs", "A village market stall allocation only", "The colour of a school uniform in one town", "A family's private meal"],
    answer: 0,
    why: "Foreign policy and defence concern the whole country, so they are federal responsibilities. A single state does not conduct its own foreign relations."
  },
  {
    tags: ["waec-gov"],
    topic: "Rights",
    q: "Which idea belongs to the rule of law?",
    choices: ["Equality before the law", "Punishment without a trial", "Secret laws known only to rulers", "Different laws for friends of the government"],
    answer: 0,
    why: "Equality before the law means the same law applies to ordinary citizens and officials. Arbitrary punishment and secret laws contradict the rule of law."
  },
  {
    tags: ["waec-gov"],
    topic: "Nigeria",
    q: "Who presides over the Senate of Nigeria?",
    choices: ["The President of the Senate", "The Speaker of the House of Representatives", "The Chief Justice", "A state governor"],
    answer: 0,
    why: "The Senate elects a President of the Senate to preside over its sittings. The Speaker presides over the House of Representatives, not the Senate."
  },
  {
    tags: ["waec-gov"],
    topic: "Nigeria",
    q: "Who is the chief executive of a Nigerian state?",
    choices: ["The governor", "The president of the country acting as the only state official", "The Senate President", "A local councillor alone"],
    answer: 0,
    why: "Each state has an elected governor who heads the state executive. The president heads the federal executive, not the day-to-day executive of one state."
  },
  {
    tags: ["jamb-gov"],
    topic: "Concepts",
    q: "Power that is exercised according to the constitution is best called what?",
    choices: ["Legal authority", "A coup", "Anarchy", "Barter"],
    answer: 0,
    why: "Legal authority comes from the constitution and the laws made under it. A coup takes power outside those rules."
  },
  {
    tags: ["jamb-gov"],
    topic: "Concepts",
    q: "A government that controls the offices of state but is not recognised as lawful is said to have what?",
    choices: ["De facto power without legitimacy", "A written constitution by that fact alone", "Universal suffrage", "Judicial independence"],
    answer: 0,
    why: "De facto means it holds power in fact. Without acceptance or a lawful claim, that power lacks legitimacy."
  },
  {
    tags: ["jamb-gov"],
    topic: "Systems",
    q: "In a parliamentary system, who is usually the head of government?",
    choices: ["The prime minister", "A hereditary monarch who also runs every ministry", "The chief justice", "The electoral commission"],
    answer: 0,
    why: "In a parliamentary system the prime minister leads the government and is accountable to the legislature. A monarch or ceremonial president may be head of state without running the government."
  },
  {
    tags: ["jamb-gov"],
    topic: "Systems",
    q: "In a presidential system, the president is both what?",
    choices: ["Head of state and head of government", "Only a ceremonial figure with a prime minister governing", "Head of the judiciary", "Speaker of the legislature"],
    answer: 0,
    why: "A presidential system combines the roles of head of state and head of government in the president. Nigeria uses this arrangement."
  },
  {
    tags: ["jamb-gov"],
    topic: "Constitution",
    q: "A constitution that is difficult to amend is described as what?",
    choices: ["Rigid", "Flexible in the sense that a simple vote of one minister changes it", "Unwritten by definition", "Unitary"],
    answer: 0,
    why: "A rigid constitution needs a special procedure, often a large majority, before it can be changed. A flexible constitution can be amended by the ordinary law-making process."
  },
  {
    tags: ["jamb-gov"],
    topic: "Constitution",
    q: "The United Kingdom is the usual example of which kind of constitution?",
    choices: ["An uncodified constitution", "A single written document adopted in 1999", "A federal constitution with states", "A constitution with no conventions"],
    answer: 0,
    why: "The United Kingdom's constitution is found in statutes, court decisions and conventions rather than in one codified document. Nigeria's constitution is codified."
  },
  {
    tags: ["jamb-gov"],
    topic: "Legislature",
    q: "A legislature with two chambers is called what?",
    choices: ["Bicameral", "Unicameral", "Unitary", "Confederal"],
    answer: 0,
    why: "Bicameral means two houses, such as Nigeria's Senate and House of Representatives. A unicameral legislature has only one chamber."
  },
  {
    tags: ["jamb-gov"],
    topic: "Legislature",
    q: "Before a bill becomes an Act in Nigeria, what must normally happen?",
    choices: ["It must be passed by both houses and receive presidential assent", "It must be approved only by a local government", "It must be signed by a foreign ambassador", "It becomes law as soon as one member proposes it"],
    answer: 0,
    why: "A bill is debated in the National Assembly and must pass both the Senate and the House of Representatives. It becomes an Act when the president assents to it, subject to any constitutional override."
  },
  {
    tags: ["jamb-gov"],
    topic: "Judiciary",
    q: "What is judicial review?",
    choices: ["The power of the courts to decide whether an action or law agrees with the constitution", "The power of the army to dismiss judges", "A second reading of a bill", "A census of the courts"],
    answer: 0,
    why: "Judicial review lets a court test public actions against the constitution. An action that is inconsistent with the constitution can be declared invalid."
  },
  {
    tags: ["jamb-gov"],
    topic: "Constitution",
    q: "If a statute conflicts with the constitution in Nigeria, which prevails?",
    choices: ["The constitution", "The statute, always", "A party manifesto", "A newspaper editorial"],
    answer: 0,
    why: "The constitution is the supreme law. Any law that is inconsistent with it is void to the extent of the inconsistency."
  },
  {
    tags: ["jamb-gov"],
    topic: "Elections",
    q: "What is universal adult suffrage?",
    choices: ["The right of adult citizens to vote, without qualifications of wealth or sex", "Voting reserved for property owners", "Voting by soldiers only", "Appointment instead of election"],
    answer: 0,
    why: "Universal adult suffrage extends the vote to adults generally, rather than to a wealthy or male minority. Lawful rules on age and registration still apply."
  },
  {
    tags: ["jamb-gov"],
    topic: "Elections",
    q: "What is a constituency?",
    choices: ["An area that elects a representative", "The cabinet room", "A military barracks", "A government budget"],
    answer: 0,
    why: "A constituency, or electoral district, is the geographical area represented by a member of the legislature. Voters in that area choose the representative."
  },
  {
    tags: ["jamb-gov"],
    topic: "Participation",
    q: "A vote in which the people accept or reject a specific proposal is called what?",
    choices: ["A referendum", "A coup", "A by-law", "An impeachment"],
    answer: 0,
    why: "A referendum puts a particular question directly to the voters. It is a form of direct democracy, unlike an election that chooses representatives."
  },
  {
    tags: ["jamb-gov"],
    topic: "Systems",
    q: "Rule by a small privileged group is called what?",
    choices: ["Oligarchy", "Democracy", "Universal suffrage", "Federalism"],
    answer: 0,
    why: "An oligarchy is government by a few, often a wealthy or powerful group. Democracy, by contrast, rests on the wider people."
  },
  {
    tags: ["jamb-gov"],
    topic: "Systems",
    q: "A state headed by a king or queen who inherits the position is what?",
    choices: ["A monarchy", "A republic", "A federation by definition", "An electoral commission"],
    answer: 0,
    why: "In a monarchy the head of state inherits the office. A republic has no hereditary monarch, and Nigeria is a republic."
  },
  {
    tags: ["jamb-gov"],
    topic: "Rights",
    q: "Which freedom allows people to meet peacefully to discuss public issues?",
    choices: ["Freedom of assembly", "A duty to serve in a private army", "Freedom from paying any lawful tax", "The right of a judge to campaign for a party while judging"],
    answer: 0,
    why: "Freedom of assembly protects peaceful public meetings. It is limited by laws that prevent violence, but a peaceful political meeting is a basic civil liberty."
  },
  {
    tags: ["jamb-gov"],
    topic: "Administration",
    q: "Ministers in the federal cabinet are politically responsible, while civil servants are expected to be what?",
    choices: ["Neutral and permanent", "Candidates at every election", "Judges", "Members of the Senate by virtue of their posts"],
    answer: 0,
    why: "Civil servants serve successive governments and are expected not to campaign as party politicians. Ministers answer publicly for policy."
  },
  {
    tags: ["jamb-gov"],
    topic: "Nigeria",
    q: "Who presides over Nigeria's House of Representatives?",
    choices: ["The Speaker", "The President of the Senate", "The Chief Justice", "The governor of Lagos"],
    answer: 0,
    why: "Members of the House of Representatives elect a Speaker to preside. The President of the Senate presides in the other chamber."
  },
  {
    tags: ["jamb-gov"],
    topic: "Nigeria",
    q: "State executives in Nigeria are assisted by officials commonly called what?",
    choices: ["Commissioners", "Senators of the federal legislature", "Permanent members of the Security Council", "Justices of the Supreme Court"],
    answer: 0,
    why: "A state governor appoints commissioners to head state ministries. Federal ministers serve the president, not a state governor."
  },
  {
    tags: ["jamb-gov"],
    topic: "Nigeria",
    q: "What is the federal character principle intended to promote?",
    choices: ["Fair representation of Nigeria's different parts in public institutions", "Rule by one region only", "The abolition of states", "A one-party system"],
    answer: 0,
    why: "Federal character aims to reflect the country's diversity in appointments and institutions so that sections of the federation are not excluded. It supports national balance."
  },
  {
    tags: ["jamb-gov"],
    topic: "International",
    q: "Which UN organ includes all member states?",
    choices: ["The General Assembly", "The Security Council, which has only fifteen members", "The International Court alone", "ECOWAS"],
    answer: 0,
    why: "Every member state is represented in the General Assembly. The Security Council is a smaller body with five permanent members and ten elected members."
  },
  {
    tags: ["jamb-gov"],
    topic: "International",
    q: "What special voting power do the permanent members of the Security Council have?",
    choices: ["A veto on substantive decisions", "The right to dissolve national parliaments", "Control of every country's budget", "No special power"],
    answer: 0,
    why: "A substantive resolution of the Security Council fails if a permanent member casts a veto. That power is not held by the non-permanent members."
  },
  {
    tags: ["jamb-gov"],
    topic: "International",
    q: "The World Health Organization is an agency of which body?",
    choices: ["The United Nations", "The Nigerian National Assembly", "A single political party", "A state house of assembly"],
    answer: 0,
    why: "WHO is a specialised agency of the United Nations and works on international public health. It is not an organ of one country's legislature."
  },
  {
    tags: ["jamb-gov"],
    topic: "Citizenship",
    q: "A foreigner who meets the legal conditions and is granted citizenship has become a citizen by what?",
    choices: ["Naturalisation", "Birth alone, with no process", "Election as a governor", "Membership of a pressure group"],
    answer: 0,
    why: "Naturalisation is the legal process by which a non-citizen becomes a citizen. Citizenship by birth does not require that later grant."
  },
  {
    tags: ["jamb-gov"],
    topic: "Military rule",
    q: "A government run by soldiers after they have seized power is called what?",
    choices: ["Military government", "A constitutional democracy", "A parliamentary monarchy", "An electoral commission"],
    answer: 0,
    why: "Military government places soldiers in political control, usually after a coup. It is not based on a competitive election."
  },
  {
    tags: ["jamb-gov"],
    topic: "Rule of law",
    q: "Punishment only after a fair trial in an ordinary court supports which principle?",
    choices: ["The rule of law", "Arbitrary rule", "A secret police state", "Government by decree with no courts"],
    answer: 0,
    why: "The rule of law requires that people be punished only for breaching a known law, and by a proper court. Secret or arbitrary punishment contradicts it."
  },
  {
    tags: ["jamb-gov"],
    topic: "Federalism",
    q: "Powers that the constitution leaves to the states, rather than giving them expressly to the centre, are called what?",
    choices: ["Residual powers", "Exclusive federal powers", "Vetoes", "Treaties"],
    answer: 0,
    why: "Residual powers are those not listed as belonging to the federal government and therefore remaining with the states, or as the constitution provides. Exclusive powers are those reserved to the centre."
  },
  {
    tags: ["jamb-gov"],
    topic: "Legislature",
    q: "The minimum number of members who must be present before a house can validly sit is called what?",
    choices: ["A quorum", "A veto", "A franchise", "A tariff"],
    answer: 0,
    why: "A quorum is the attendance required for proceedings to be valid. Without it, the house cannot properly take decisions."
  },
  {
    tags: ["jamb-gov"],
    topic: "Parties",
    q: "An organised group that nominates candidates in order to win elections and form a government is what?",
    choices: ["A political party", "A pressure group that refuses to contest elections", "A civil service department", "A court"],
    answer: 0,
    why: "Parties seek political power through elections and offer programmes to voters. Pressure groups typically influence government without taking office themselves."
  },
  {
    tags: ["jamb-gov"],
    topic: "Rights",
    q: "Freedom of the press mainly protects what?",
    choices: ["The right to publish information and opinion without unlawful censorship", "The right of officials to ban all criticism", "A duty to print only government speeches", "Ownership of a radio by the army"],
    answer: 0,
    why: "A free press can report and criticise public affairs. Laws against defamation or incitement may set limits, but prior political censorship defeats the freedom."
  },
  {
    tags: ["jamb-gov"],
    topic: "Elections",
    q: "Drawing constituency boundaries to favour one party is known as what?",
    choices: ["Gerrymandering", "A secret ballot", "Judicial review", "Naturalisation"],
    answer: 0,
    why: "Gerrymandering manipulates electoral boundaries so that one party's votes count for more seats. It undermines fair representation."
  },
  {
    tags: ["jamb-gov"],
    topic: "Administration",
    q: "A public corporation set up by law to provide a service, such as a national utility, is owned by whom?",
    choices: ["The state", "A private sole trader by definition", "A foreign monarch", "No one"],
    answer: 0,
    why: "A public corporation is created by statute and owned by the government to run a public service. It is not a private one-person business."
  },
  {
    tags: ["jamb-gov"],
    topic: "International",
    q: "Which aim is stated in the Charter of the United Nations?",
    choices: ["To maintain international peace and security", "To amalgamate all countries into one state", "To abolish national constitutions", "To conduct Nigeria's local elections"],
    answer: 0,
    why: "The UN Charter commits members to maintain peace and security and to cooperate on international problems. It does not replace each member's constitution."
  },
  {
    tags: ["jamb-gov"],
    topic: "Nigeria",
    q: "The head of the Nigerian judiciary is who?",
    choices: ["The Chief Justice of Nigeria", "The Speaker", "The Inspector-General acting as a judge", "The Senate President"],
    answer: 0,
    why: "The Chief Justice of Nigeria heads the judiciary and presides over the Supreme Court. The Speaker and Senate President belong to the legislature."
  },
  {
    tags: ["jamb-gov"],
    topic: "Local government",
    q: "A by-law is made by which level of authority?",
    choices: ["A local authority, under powers given by a higher law", "The UN Security Council", "A private company with no statute", "A pressure group"],
    answer: 0,
    why: "By-laws are local rules made by a council using authority granted by statute. They must stay within that authority."
  },
  {
    tags: ["jamb-gov"],
    topic: "Citizenship",
    q: "Which duty commonly accompanies citizenship?",
    choices: ["Obeying the law", "Refusing every tax regardless of the law", "Commanding the armed forces", "Vetoing Acts of the National Assembly"],
    answer: 0,
    why: "Citizens enjoy rights and also owe duties, including obedience to lawful rules. Paying lawful taxes and respecting the rights of others are part of that duty."
  },
  {
    tags: ["jamb-gov"],
    topic: "Democracy",
    q: "A constitution that can be changed by the same process as an ordinary law is called what?",
    choices: ["Flexible", "Rigid", "Federal by that fact", "Unwritten in every case"],
    answer: 0,
    why: "Flexibility refers to the ease of amendment. If the ordinary legislative majority can amend the constitution, it is flexible rather than rigid."
  },
  {
    tags: ["jamb-gov"],
    topic: "Separation of powers",
    q: "If the executive, legislature and judiciary are combined in one person, which danger follows?",
    choices: ["Unchecked arbitrary rule", "Stronger protection of rights by definition", "Automatic democracy", "The end of all laws"],
    answer: 0,
    why: "Separating the branches limits abuse because each can restrain the others. Combining them removes those checks."
  },
  {
    tags: ["jamb-gov"],
    topic: "Elections",
    q: "An electoral register is a list of what?",
    choices: ["People entitled to vote", "All laws passed since 1999", "Members of the cabinet only", "Countries in the African Union"],
    answer: 0,
    why: "The register, or voters' roll, lists qualified voters. A person who is not on it cannot normally cast a ballot."
  },
  {
    tags: ["jamb-gov"],
    topic: "International",
    q: "ECOWAS differs from the African Union because ECOWAS does what?",
    choices: ["It brings together West African states rather than the whole continent", "It replaces the United Nations", "It is Nigeria's National Assembly", "It conducts only local government elections"],
    answer: 0,
    why: "ECOWAS is a regional community of West African countries. The African Union is continental and includes states from the whole of Africa."
  },
  {
    tags: ["waec-td"],
    topic: "Projection",
    q: "In first-angle orthographic projection, where is the plan placed relative to the front view?",
    choices: ["Below the front view", "Above the front view", "Inside the front view", "It is not drawn"],
    answer: 0,
    why: "In first-angle projection the object is imagined in the first quadrant, and the views are projected onto planes behind it. The plan is therefore placed below the front view."
  },
  {
    tags: ["waec-td"],
    topic: "Projection",
    q: "In third-angle orthographic projection, where is the plan placed?",
    choices: ["Above the front view", "Below the front view", "Behind the title block only", "On a separate sheet with no alignment"],
    answer: 0,
    why: "In third-angle projection the viewing plane is between the observer and the object. The plan is placed above the front view, the opposite of first-angle projection."
  },
  {
    tags: ["waec-td"],
    topic: "Lines",
    q: "Which line is used for the visible outline of an object?",
    choices: ["A thick continuous line", "A thin dashed line", "A thin chain line", "A wavy line"],
    answer: 0,
    why: "Visible edges are drawn with a thick continuous line so they stand out. Dashed lines are reserved for hidden edges."
  },
  {
    tags: ["waec-td"],
    topic: "Lines",
    q: "Which line shows a hidden edge?",
    choices: ["A dashed line", "A thick continuous line", "A thick chain line with no dashes", "A double wavy line"],
    answer: 0,
    why: "Edges that cannot be seen from the chosen view are shown dashed. This tells the reader the feature exists without confusing it with a visible outline."
  },
  {
    tags: ["waec-td"],
    topic: "Lines",
    q: "Which line is used as a centre line?",
    choices: ["A thin chain line", "A thick continuous line", "A thick dashed line", "A freehand scribble"],
    answer: 0,
    why: "Centre lines mark axes of symmetry and the centres of circles. The conventional symbol is a thin chain, long dash alternating with a short dash."
  },
  {
    tags: ["waec-td"],
    topic: "Dimensioning",
    q: "Dimension lines and extension lines are drawn as which type of line?",
    choices: ["Thin continuous lines", "Thick continuous lines", "Thick dashed lines", "Extra-thick outlines"],
    answer: 0,
    why: "Dimension and extension lines are thin so they are not mistaken for the object's outline. The outline remains the thick continuous line."
  },
  {
    tags: ["waec-td"],
    topic: "Scales",
    q: "A drawing at a scale of 1:2 shows the object at what size?",
    choices: ["Half full size", "Twice full size", "Full size", "One fifth full size"],
    answer: 0,
    why: "The scale 1:2 means one unit on the drawing represents two units on the object. The drawing is therefore half the true size."
  },
  {
    tags: ["waec-td"],
    topic: "Scales",
    q: "A drawing at a scale of 2:1 shows the object at what size?",
    choices: ["Twice full size", "Half full size", "The same size", "Ten times full size"],
    answer: 0,
    why: "The scale 2:1 means two units on the drawing represent one unit on the object. The drawing is an enlargement to twice full size."
  },
  {
    tags: ["waec-td"],
    topic: "Layout",
    q: "What information belongs in the title block of a drawing?",
    choices: ["The title, scale, name of the draughtsperson and date", "Only the hidden lines", "The locus of a point", "A photograph of the workshop"],
    answer: 0,
    why: "The title block identifies the drawing and records how to read it, including the scale and who produced it. It is placed in a consistent corner of the sheet."
  },
  {
    tags: ["waec-td"],
    topic: "Loci",
    q: "What is the locus of a point that stays the same distance from two fixed points?",
    choices: ["The perpendicular bisector of the line joining the two points", "A circle centred on one of the points only", "A straight line through both points", "An ellipse of any size"],
    answer: 0,
    why: "Every point on the perpendicular bisector is equidistant from the two fixed points. That line is therefore the required locus."
  },
  {
    tags: ["waec-td"],
    topic: "Loci",
    q: "What is the locus of a point that moves at a constant distance from a fixed point?",
    choices: ["A circle", "A straight line", "A rectangle", "A triangle"],
    answer: 0,
    why: "A constant distance from one fixed point is a radius. The path is a circle with that point as its centre."
  },
  {
    tags: ["waec-td"],
    topic: "Projection",
    q: "In a standard isometric drawing, at what angle to the horizontal are the receding axes usually drawn?",
    choices: ["30°", "45°", "90°", "15°"],
    answer: 0,
    why: "Isometric axes are arranged so that the two receding axes are at 30° to the horizontal and the vertical axis stays vertical. Equal measurements can then be set along each axis."
  },
  {
    tags: ["waec-td"],
    topic: "Projection",
    q: "What does an orthographic projection show?",
    choices: ["Flat views of an object, such as the front, plan and end view", "A coloured perspective painting only", "The stress in a beam", "A freehand cartoon"],
    answer: 0,
    why: "Orthographic projection represents a three-dimensional object by related two-dimensional views. Each view looks straight at one face."
  },
  {
    tags: ["waec-td"],
    topic: "Sections",
    q: "At what angle are section lines usually drawn when a view is hatched?",
    choices: ["45°", "0°, parallel to the outline only", "90° to every edge", "15°"],
    answer: 0,
    why: "Hatching shows the material actually cut by the section plane and is conventionally drawn at 45°. Adjacent parts are hatched in different directions so they can be distinguished."
  },
  {
    tags: ["waec-td"],
    topic: "Sketching",
    q: "Which practice improves a freehand sketch?",
    choices: ["Using light construction lines and keeping the proportions of the object", "Pressing a single heavy line with no plan", "Ignoring the relative sizes of the parts", "Adding dimensions that contradict the shape"],
    answer: 0,
    why: "Light construction lines let the draughtsperson set out proportions before darkening the outlines. A sketch should still show the true relationships of length, width and height."
  },
  {
    tags: ["waec-td"],
    topic: "Dimensioning",
    q: "How should an extension line meet the outline of an object?",
    choices: ["A small gap is left between the outline and the start of the extension line", "The extension line should cross the outline many times", "The extension line should be thicker than the outline", "Extension lines are not used"],
    answer: 0,
    why: "Leaving a small gap stops the extension line from being confused with part of the object. The dimension itself is placed along the thin dimension line."
  },
  {
    tags: ["waec-gov"],
    topic: "Elections",
    q: "What is an electoral constituency used for?",
    choices: ["It is the area whose voters elect a representative", "It is the room where the cabinet meets", "It is a military rank", "It is a tax on imports"],
    answer: 0,
    why: "A constituency is the geographical unit that returns a member to the legislature. Voters who live in it choose that representative."
  },
  {
    tags: ["jamb-gov"],
    topic: "Participation",
    q: "Which channel is a common way of expressing public opinion?",
    choices: ["Newspapers, radio and peaceful protest", "A secret trial with no record", "A private diary that nobody reads", "A closed military order"],
    answer: 0,
    why: "Public opinion is communicated through the media, elections and lawful protest. A secret trial or a private unread diary does not express the public's view."
  },
  {
    tags: ["jamb-gov"],
    topic: "Rule of law",
    q: "Which practice contradicts the rule of law?",
    choices: ["Punishing a person who has broken no known law", "Trying an accused person in open court", "Applying the same statute to officials and citizens", "Publishing the laws"],
    answer: 0,
    why: "The rule of law requires a known law and a proper process before punishment. Punishing someone who has broken no law is arbitrary rule."
  },
];

export const counts = questions.reduce((m, q) => { for (const t of q.tags) m[t] = (m[t] || 0) + 1; return m; }, {});
