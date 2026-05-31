const studentNameInput = document.getElementById('studentName');
 const studentMarkInput = document.getElementById('studentMark');
  const errorMsg         = document.getElementById('errorMsg');
   const resultArea       = document.getElementById('resultArea');
    const resultContent    = document.getElementById('resultContent');
     const studentList      = document.getElementById('studentList');
      const studentCount     = document.getElementById('studentCount');
       const clearBtn         = document.getElementById('clearBtn');

let totalStudents = 0;
function checkGrade() {

  errorMsg.textContent = '';
const name = studentNameInput.value.trim();
  const mark = parseInt(studentMarkInput.value);
  if (name === '') {
    errorMsg.textContent = 'Please enter the student\'s name.';
     return;
  }
  if (studentMarkInput.value === '') {
    errorMsg.textContent = ' Please enter a mark.';
    return;
  } if (isNaN(mark) || mark < 0 || mark > 100) {
    errorMsg.textContent = ' Mark is supposed to be a number between 0 and 100.';
    return;
  }

let grade;
  let passed;

  if (mark >= 80 && mark <= 100) {
    grade  = '  Distinction';
    passed = true;
  } else if (mark >= 65 && mark <= 79) {
    grade  = '  Merit ';
    passed = true;
  } else if (mark >= 50 && mark <= 64) {
    grade  = 'Pass';
    passed = true;
  } else {
    grade  = 'Fail';
    passed = false;
  }


  const result = passed ? 'PASS' : 'FAIL';

    resultArea.classList.remove('hidden', 'result-pass', 'result-fail');
    resultArea.classList.add(passed ? 'result-pass' : 'result-fail');

     resultContent.innerHTML =
    '<div class="result-label">' + result + '</div>' +
    '<div class="result-name">' + name + '</div>' +
    '<div class="result-details">Scored <strong>' + mark + '/100</strong></div>' +
    '<span class="result-grade">' + grade + '</span>';

  totalStudents++;
  studentCount.textContent = totalStudents;

  const listItem = document.createElement('li');

    listItem.innerHTML =
    '<span class="list-name">' + name + '</span>' +
    '<span class="list-mark">Mark: ' + mark + '</span>' +
    '<span class="list-badge ' + (passed ? 'badge-pass' : 'badge-fail') + '">' +
      result + ' — ' + grade +
    '</span>';
    studentList.appendChild(listItem);
    clearBtn.classList.remove('hidden');
    studentNameInput.value = '  ';
    studentMarkInput.value = '  ';
    studentNameInput.focus();
}

function clearList() {
  studentList.innerHTML = ''; 
  totalStudents = 0;
  studentCount.textContent = '0';
  clearBtn.classList.add('hidden');
  resultArea.classList.add('hidden');
}
document.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    checkGrade();
  }
});

