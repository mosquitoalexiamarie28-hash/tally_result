let totals = [0, 0, 0];

function saveContestant(num) {
  let t = document.getElementById("talent" + num).value;
  let p = document.getElementById("production" + num).value;
  let g = document.getElementById("gown" + num).value;

  let total = (t * 0.3) + (p * 0.2) + (g * 0.5);
  totals[num - 1] = total;
  
  document.getElementById("total" + num).textContent = total.toFixed(2);
  console.log("Contestant " + num + " total: " + total.toFixed(2));
  alert("Contestant " + num + " total saved: " + total.toFixed(2));
}

function showRanking() {
  let c1 = totals[0];
  let c2 = totals[1];
  let c3 = totals[2];

  console.log("Totals:", c1, c2, c3);

  let ranking = "";

  // Compare totals using if else if else
  if (c1 > c2 && c1 > c3) {
    if (c2 > c3) {
      ranking = "1st: Contestant 1\n2nd: Contestant 2\n3rd: Contestant 3";
    } else {
      ranking = "1st: Contestant 1\n2nd: Contestant 3\n3rd: Contestant 2";
    }
  } 
  else if (c2 > c1 && c2 > c3) {
    if (c1 > c3) {
      ranking = "1st: Contestant 2\n2nd: Contestant 1\n3rd: Contestant 3";
    } else {
      ranking = "1st: Contestant 2\n2nd: Contestant 3\n3rd: Contestant 1";
    }
  } 
  else if (c3 > c1 && c3 > c2) {
    if (c1 > c2) {
      ranking = "1st: Contestant 3\n2nd: Contestant 1\n3rd: Contestant 2";
    } else {
      ranking = "1st: Contestant 3\n2nd: Contestant 2\n3rd: Contestant 1";
    }
  } 
  else {
    ranking = "There is a tie in the scores.";
  }

  alert(ranking);
  console.log("Ranking:\n" + ranking);
}

  