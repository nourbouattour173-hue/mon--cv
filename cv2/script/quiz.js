function calculerScore() {
    let score = 0;

    // Vérification simple pour chaque question
    if (document.getElementById("q1b").checked) score++;
    if (document.getElementById("q2b").checked) score++;
    if (document.getElementById("q3a").checked) score++;
    if (document.getElementById("q4a").checked) score++;
    if (document.getElementById("q5c").checked) score++;
    if (document.getElementById("q6b").checked) score++;
    if (document.getElementById("q7a").checked) score++;
    if (document.getElementById("q8b").checked) score++;
    if (document.getElementById("q9c").checked) score++;
    if (document.getElementById("q10a").checked) score++;

    // Message selon le score
    let message = "";
    if (score === 10) {
        message = "Excellent ! Vous maîtrisez très bien les connaissances en informatique.";
    } else if (score >= 7) {
        message = "Bien joué ! Vous avez de bonnes bases en informatique.";
    } else if (score >= 4) {
        message = "Pas mal, mais un peu plus de pratique serait utile.";
    } else {
        message = "Il faut continuer à apprendre, ne vous découragez pas !";
    }

    // Affichage du résultat et message
    document.getElementById("result").innerHTML = `
        <h2>Votre score : ${score} / 10</h2>
        <p>${message}</p>
        
    `;
}
