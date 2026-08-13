const bonusScore = (scores) => {
  if (!Array.isArray(scores) || scores.length == 0) {
    return " Invalid";
  }
  for (score of scores) {
    if (typeof score !== "number") {
      return "Invalid";
    }
  }
  let afterBonusScore = scores.map((score) => {
    return score + 10;
  });

  let totalScore = afterBonusScore.reduce((sum, value) => {
    return sum + value;
  }, 0);

  return totalScore;
};

console.log(bonusScore([80, 65, 90, 75]));
console.log(bonusScore([100]));
console.log(bonusScore([0, 10]));
console.log(bonusScore([10, 20, 30]));
console.log(bonusScore([-10, 20]));
console.log(bonusScore([1.5, 2.5]));
console.log(bonusScore([80, "90", 70]));
console.log(bonusScore([80, null, 70]));
