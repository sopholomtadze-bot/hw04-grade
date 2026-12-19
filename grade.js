// grade.js - grade for a score from 0 to 100
const score = 87;
let grade;

if (score >= 91) {
  grade = "A";

} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";

let message;
switch (grade) {
  case "A":
    message = "უმაღლესი შედეგია!";
    break;
  case "B":
    message = "ძალიან კარგი შედეგია!";
    break;
  case "C":
    message = "კარგი შედეგია.";
    break;
  case "D":
    message = "დამაკმაყოფილებელია, მაგრამ მეტი შეგიძლია.";
    break;
  case "E":
    message = "საკმარისია ჩასაბარებლად.";
    break;
  case "F":
    message = "სამწუხაროდ, ვერ ჩააბარე.";
    break;
  default:
    message = "არასწორი შეფასება.";
    break;
}

console.log(`ქულა: ${score}`);
console.log(`შეფასება: ${grade} (${status})`);
console.log(`შეტყობინება: ${message}`);