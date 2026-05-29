// let count = 0;

// function addSubject() {
//     count++;
//     const table = document.getElementById("subjectsTable");
//     const row = table.insertRow();

//     row.innerHTML = `
//         <td><input type="text" placeholder="Subject ${count}"></td>
//         <td><input type="number" min="0" max="100" placeholder="Enter Marks"></td>
//         <td><input type="number" min="1" value="3"></td>
//     `;
// }

// function getGradePoint(marks) {
//     if (marks >= 85) return 4.00;     // A+
//     if (marks >= 70) return 4.00;     // A
//     if (marks >= 65) return 3.70;     // A-
//     if (marks >= 60) return 3.30;     // B+
//     if (marks >= 55) return 3.00;     // B
//     if (marks >= 50) return 2.70;     // B-
//     if (marks >= 45) return 2.30;     // C+
//     if (marks >= 40) return 2.00;     // C
//     if (marks >= 35) return 1.70;     // C-
//     if (marks >= 30) return 1.30;     // D+
//     if (marks >= 25) return 1.00;     // D
//     return 0.00;                      // E
// }

// function calculateGPA() {
//     const table = document.getElementById("subjectsTable");
//     let totalCredits = 0;
//     let totalPoints = 0;

//     for (let i = 1; i < table.rows.length; i++) {
//         const marks = parseFloat(table.rows[i].cells[1].children[0].value);
//         const credit = parseInt(table.rows[i].cells[2].children[0].value);

//         if (!isNaN(marks) && !isNaN(credit)) {
//             const gradePoint = getGradePoint(marks);
//             totalCredits += credit;
//             totalPoints += gradePoint * credit;
//         }
//     }

//     if (totalCredits === 0) {
//         document.getElementById("result").innerText = "Your GPA: 0.00";
//         return;
//     }

//     const gpa = (totalPoints / totalCredits).toFixed(2);
//     document.getElementById("result").innerText = "Your GPA: " + gpa;
// }
// const gradePoints = {
//   "A+": 4.00,
//   "A": 4.00,
//   "A-": 3.70,
//   "B+": 3.30,
//   "B": 3.00,
//   "B-": 2.70,
//   "C+": 2.30,
//   "C": 2.00,
//   "C-": 1.70,
//   "D+": 1.30,
//   "D": 1.00,
//   "E": 0.00
// };

// function showSemester(num) {
//   const container = document.getElementById("semesterContainer");
//   container.innerHTML = `
//     <h3>Semester ${num}</h3>
//     <table id="table${num}">
//       <tr>
//         <th>Subject</th>
//         <th>Grade</th>
//         <th>Credits</th>
//       </tr>
//     </table>
//     <button class="add" onclick="addSubject(${num})">Add Subject</button>
//     <button class="calc" onclick="calculateGPA(${num})">Calculate GPA</button>
//     <button class="reset" onclick="resetSemester(${num})">Reset</button>
//     <h4 id="result${num}">Your GPA: 0.00 | Total Credits: 0</h4>
//   `;
// }

// function addSubject(sem) {
//   const table = document.getElementById(`table${sem}`);
//   const row = table.insertRow();
//   row.innerHTML = `
//     <td><input type="text" placeholder="Subject"></td>
//     <td>
//       <select>
//         ${Object.keys(gradePoints).map(grade => `<option value="${grade}">${grade}</option>`).join('')}
//       </select>
//     </td>
//     <td><input type="number" min="1" value="3"></td>
//   `;
// }

// function calculateGPA(sem) {
//   const table = document.getElementById(`table${sem}`);
//   let totalCredits = 0;
//   let totalPoints = 0;

//   for (let i = 1; i < table.rows.length; i++) {
//     const grade = table.rows[i].cells[1].children[0].value;
//     const credit = parseFloat(table.rows[i].cells[2].children[0].value);

//     if (!isNaN(credit)) {
//       const point = gradePoints[grade];
//       totalCredits += credit;
//       totalPoints += point * credit;
//     }
//   }

//   const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : "0.00";
//   document.getElementById(`result${sem}`).innerText =
//     `Your GPA: ${gpa} | Total Credits: ${totalCredits}`;
// }

// function resetSemester(sem) {
//   const table = document.getElementById(`table${sem}`);
//   while (table.rows.length > 1) {
//     table.deleteRow(1);
//   }
//   document.getElementById(`result${sem}`).innerText = "Your GPA: 0.00 | Total Credits: 0";
// }



// function openSemester(num) {
//   localStorage.setItem("currentSemester", num);
//   window.location.href = "semester.html";
// }

// function calculateSemesterGPA() {
//   const grades = document.querySelectorAll(".grade");
//   const credits = document.querySelectorAll(".credits");

//   let totalPoints = 0, totalCredits = 0;

//   grades.forEach((grade, i) => {
//     const g = parseFloat(grade.value);
//     const c = parseFloat(credits[i].value);
//     if (!isNaN(g) && !isNaN(c)) {
//       totalPoints += g * c;
//       totalCredits += c;
//     }
//   });

//   const gpa = totalPoints / totalCredits || 0;
//   document.getElementById("semesterGPA").innerText = gpa.toFixed(2);
//   document.getElementById("semesterCredits").innerText = totalCredits.toFixed(1);

//   // Save semester GPA and credits
//   const semNum = localStorage.getItem("currentSemester");
//   localStorage.setItem(`semester${semNum}GPA`, gpa);
//   localStorage.setItem(`semester${semNum}Credits`, totalCredits);
// }

// function resetSemester() {
//   document.querySelectorAll("input").forEach(el => el.value = "");
//   document.querySelectorAll("select").forEach(el => el.value = "");
//   document.getElementById("semesterGPA").innerText = "0.00";
//   document.getElementById("semesterCredits").innerText = "0.00";
// }

// function clearAll() {
//   localStorage.clear();
//   document.getElementById("cumulativeGPA").innerText = "0.00";
//   document.getElementById("totalCredits").innerText = "0";
// }

// window.onload = function () {
//   if (document.getElementById("cumulativeGPA")) {
//     // Dashboard calculation
//     let totalPoints = 0, totalCredits = 0;
//     for (let i = 1; i <= 8; i++) {
//       const gpa = parseFloat(localStorage.getItem(`semester${i}GPA`));
//       const credits = parseFloat(localStorage.getItem(`semester${i}Credits`));
//       if (!isNaN(gpa) && !isNaN(credits)) {
//         totalPoints += gpa * credits;
//         totalCredits += credits;
//       }
//     }
//     const cumulativeGPA = totalPoints / totalCredits || 0;
//     document.getElementById("cumulativeGPA").innerText = cumulativeGPA.toFixed(2);
//     document.getElementById("totalCredits").innerText = totalCredits;
//   }

//   if (document.getElementById("semesterTitle")) {
//     const semNum = localStorage.getItem("currentSemester");
//     document.getElementById("semesterTitle").innerText = `Semester ${semNum}`;
//   }
// };







function openSemester(num) {
  localStorage.setItem("currentSemester", num);
  window.location.href = "semester.html";
}

// ➕ Add Subject Button
function addSubject() {
  const table = document.getElementById("subjectTable");
  const newRow = document.createElement("tr");

  newRow.innerHTML = `
    <td><input type="text" placeholder="Enter Subject"></td>
    <td>
      <select class="grade">
        <option value="">--</option>
        <option value="4.00">A+</option>
        <option value="4.00">A</option>
        <option value="3.70">A-</option>
        <option value="3.30">B+</option>
        <option value="3.00">B</option>
        <option value="2.70">B-</option>
        <option value="2.30">C+</option>
        <option value="2.00">C</option>
        <option value="1.70">C-</option>
        <option value="1.30">D+</option>
        <option value="1.00">D</option>
        <option value="0.00">E</option>
      </select>
    </td>
    <td><input type="number" class="credits" min="0"></td>
  `;
  table.appendChild(newRow);
}

// 🧮 GPA Calculation
function calculateSemesterGPA() {
  const grades = document.querySelectorAll(".grade");
  const credits = document.querySelectorAll(".credits");

  let totalPoints = 0, totalCredits = 0;

  grades.forEach((grade, i) => {
    const g = parseFloat(grade.value);
    const c = parseFloat(credits[i].value);
    if (!isNaN(g) && !isNaN(c)) {
      totalPoints += g * c;
      totalCredits += c;
    }
  });

  const gpa = totalPoints / totalCredits || 0;
  document.getElementById("semesterGPA").innerText = gpa.toFixed(2);
  document.getElementById("semesterCredits").innerText = totalCredits.toFixed(1);

  // Save in localStorage
  const semNum = localStorage.getItem("currentSemester");
  localStorage.setItem(`semester${semNum}GPA`, gpa);
  localStorage.setItem(`semester${semNum}Credits`, totalCredits);
}

// 🔄 Reset Button
function resetSemester() {
  document.getElementById("subjectTable").innerHTML = `
    <tr>
      <td><input type="text" placeholder="Enter Subject"></td>
      <td>
        <select class="grade">
          <option value="">--</option>
          <option value="4.00">A+</option>
          <option value="4.00">A</option>
          <option value="3.70">A-</option>
          <option value="3.30">B+</option>
          <option value="3.00">B</option>
          <option value="2.70">B-</option>
          <option value="2.30">C+</option>
          <option value="2.00">C</option>
          <option value="1.70">C-</option>
          <option value="1.30">D+</option>
          <option value="1.00">D</option>
          <option value="0.00">E</option>
        </select>
      </td>
      <td><input type="number" class="credits" min="0"></td>
    </tr>`;
  document.getElementById("semesterGPA").innerText = "0.00";
  document.getElementById("semesterCredits").innerText = "0.00";
}

// 🧹 Clear All
function clearAll() {
  localStorage.clear();
  document.getElementById("cumulativeGPA").innerText = "0.00";
  document.getElementById("totalCredits").innerText = "0";
}

// 🌐 Load data on each page
window.onload = function () {
  if (document.getElementById("cumulativeGPA")) {
    let totalPoints = 0, totalCredits = 0;
    for (let i = 1; i <= 8; i++) {
      const gpa = parseFloat(localStorage.getItem(`semester${i}GPA`));
      const credits = parseFloat(localStorage.getItem(`semester${i}Credits`));
      if (!isNaN(gpa) && !isNaN(credits)) {
        totalPoints += gpa * credits;
        totalCredits += credits;
      }
    }
    const cumulativeGPA = totalPoints / totalCredits || 0;
    document.getElementById("cumulativeGPA").innerText = cumulativeGPA.toFixed(2);
    document.getElementById("totalCredits").innerText = totalCredits;
  }

  if (document.getElementById("semesterTitle")) {
    const semNum = localStorage.getItem("currentSemester");
    document.getElementById("semesterTitle").innerText = `Semester ${semNum}`;
  }
};









