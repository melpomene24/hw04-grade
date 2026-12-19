//grade.js -  grade for a score from 0 to 100
const score=100;
let grade;
if (score >=91)
{grade = "A";}
else  if(score>=85) {grade="B";}
else if(score>=73) {grade= "C";}
else if(score>=61) {grade= "D";}
else if(score>=51) {grade= "E";}
else if(score>=50) {grade= "F";}
else {grade= "needs review";}
console.log(grade);
//switch ოპერატორების დროააა
switch (grade) {case "A" : console.log ("excellent");
break;
case "B" : console.log ("good");
break;
case "C" : console.log ("satisfactory");
break;
case "D" : console.log ("needs improvement");
break;
case "E" : console.log ("below average");
break;
case "F" : console.log ("fail");
break;
default: console.log ("invalid score");
break;
}
//თერნარის დროა... გამსვლელი ქულა არის 51
const result = score >= 51? "passed" : "not passed";
console.log(result);
