const reponses = ["a", "b", "a", "b", "a", "b", "a", "b", "a", "b"];
const form = document.getElementById("quiz");
const resultat = document.getElementById("resultat");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    let note = 0;
    let corrige = "";

    for (let i = 0; i < reponses.length; i++) {
        const nom = "q" + (i + 1);
        if (form.elements[nom].value === reponses[i]) {
            note++;
        }
        const bonne = form.querySelector(`input[name="${nom}"][value="${reponses[i]}"]`);
        const texte = bonne.parentElement.textContent.trim()
            .replace("<", "&lt;");
        corrige += `<li>${texte}</li>`;
    }

    resultat.innerHTML = `<h3>Ta note : ${note} / ${reponses.length}</h3>
        <p>Réponses correctes :</p><ol>${corrige}</ol>`;
});