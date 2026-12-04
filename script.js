const inputName = document.getElementById("input-name");
const inputWorkGrade = document.getElementById("input-workgrade");
const inputExamGrade = document.getElementById("input-examgrade");
const btnSubmit = document.getElementById("btn-submit");
const tableClass = document.getElementById("table-class");

btnSubmit.addEventListener('click', addStudent);

function addStudent() {
    const name = inputName.value.trim();
    const workGrade = parseFloat(inputWorkGrade.value);
    const examGrade = parseFloat(inputExamGrade.value);

    const isNameValid = name !== '';
    const isWorkValid = !isNaN(workGrade) && workGrade >= 0 && workGrade <= 10;
    const isExamValid = !isNaN(examGrade) && examGrade >= 0 && examGrade <= 10;

    if (isNameValid && isWorkValid && isExamValid) {
        const newStudent = document.createElement("tr");
        const newName = document.createElement("td");
        const newWorkGrade = document.createElement("td");
        const newExamGrade = document.createElement("td");
        const newMediaGrade = document.createElement("td");
        const newAction = document.createElement("td");
        const btnDelete = document.createElement("button");

        btnDelete.textContent = "Deletar";
        btnDelete.classList.add('btn-delete');

        btnDelete.addEventListener('click', () => {
            newStudent.remove();
        });

        const mediaGrade = (workGrade + examGrade) / 2;

        newName.textContent = name;
        newWorkGrade.textContent = workGrade.toFixed(1);
        newExamGrade.textContent = examGrade.toFixed(1);
        newMediaGrade.textContent = mediaGrade.toFixed(1);

        newStudent.append(newName, newWorkGrade, newExamGrade, newMediaGrade, newAction);
        newAction.appendChild(btnDelete);
        tableClass.appendChild(newStudent);

        inputName.value = '';
        inputWorkGrade.value = '';
        inputExamGrade.value = '';
    } else {
        alert('Preencha o nome e insira notas válidas entre 0 e 10.');
    }
}
