let students = [
 {name:"Rachit Soni", marks:[95, 85, 93]},
 {name:"Satish Prema Karni", marks:[60, 63, 30]},
 {name:"Abhishekh Rathi", marks:[64, 60, 95]},
 {name:"Shaik Afroz", marks:[30, 53, 33]}
];

function calculateResults(){

 let container = document.getElementById("output");
 container.innerHTML = "";
 let results = students.map(student => {

  let total = student.marks.reduce((sum, mark) => sum + mark, 0);
  let average = total / student.marks.length;
  let grade = "";
  if(average >= 80) grade = "A";
  else if(average >= 60) grade = "B";
  else if(average >= 40) grade = "C"
  else grade = "Fail!";

  return {
    name: student.name,
    total: total,
    average: average,
    grade: grade
  };
 });
 results.forEach(student => {

  let div = document.createElement("div");
  div.className = "card";

  div.innerHTML = `
    <h3>${student.name}</h3>
    <p>Total: ${student.total}</p>
    <p>Average: ${student.average.toFixed(2)}</p>
    <p>Grade: ${student.grade}</p>
  `;
  container.appendChild(div);
 });
}

