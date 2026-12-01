const dateJour = document.getElementById("dateJour");
const aujourdHui = new Date();
dateJour.textContent = "Date : " + aujourdHui.toLocaleDateString("fr-FR");

const form = document.getElementById("formNotes");
const tbody = document.getElementById("corpsTableau");

function donnerAppreciation(note) {
  if (note >= 16) {
    return "Excellent";
  } else if (note >= 14) {
    return "Très Bien";
  } else if (note >= 12) {
    return "Bien";
  } else if (note >= 10) {
    return "Passable";
  } else {
    return "Faible";
  }
}

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const matiere = document.getElementById("matiere").value.trim();
  const devoir = parseFloat(document.getElementById("devoir").value);
  const examen = parseFloat(document.getElementById("examen").value);

  if (matiere === "" || isNaN(devoir) || isNaN(examen)) {
    return;
  }

  const finale = (devoir * 0.4) + (examen * 0.6);
  const appreciation = donnerAppreciation(finale);

  const ligne = document.createElement("tr");
  ligne.innerHTML = `
    <td>${matiere}</td>
    <td>${devoir}</td>
    <td>${examen}</td>
    <td>${finale.toFixed(2)}</td>
    <td>${appreciation}</td>
  `;

  tbody.appendChild(ligne);
  form.reset();
});