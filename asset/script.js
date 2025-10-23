let notes = [
  [85, 72, 90, 85], // Étudiant 1
  [60, 68, 75, 80], // Étudiant 2
  [95, 88, 90, 91], // Étudiant 3
  [45, 52, 60, 65], // Étudiant 4
];
console.log(notes);
console.log("Notes des étudiants ");
console.log("Note de l'étudiant 1 " + notes[0]);
console.log("Note de l'étudiant 2 " + notes[1]);
console.log("Note de l'étudiant 3 " + notes[2]);
console.log("Note de l'étudiant 4 " + notes[3]);

//utilisation de boucle pour afficher les notes de chaque étudiant
/*
for (let x of notes) {
    
  console.log("Notes de l'étudiant: "+ x);
    
}
*/
// moyenne des élèves
console.log("Moyenne des étudiants ");
let moyenneEtudiants = [];
moyenneEtudiants[0] = (notes[0][0] + notes[0][1] + notes[0][2] + notes[0][3]) / 4;
moyenneEtudiants[1] = (notes[1][0] + notes[1][1] + notes[1][2] + notes[1][3]) / 4;
moyenneEtudiants[2] = (notes[2][0] + notes[2][1] + notes[2][2] + notes[2][3]) / 4;
moyenneEtudiants[3] = (notes[3][0] + notes[3][1] + notes[3][2] + notes[3][3]) / 4;

for (let i = 0; i < moyenneEtudiants.length; i++) {
  console.log("Moyenne de l'étudiant " + (i + 1) + " : " + Math.round(moyenneEtudiants[i]) + " %");
}




// faire une moyenne des notes de chaque cours
console.log("Moyenne des cours ");
let moyenneCours = [];

moyenneCours[0] = (notes[0][0] + notes[1][0] + notes[2][0] + notes[3][0]) / 4;
moyenneCours[1] = (notes[0][1] + notes[1][1] + notes[2][1] + notes[3][1]) / 4;
moyenneCours[2] = (notes[0][2] + notes[1][2] + notes[2][2] + notes[3][2]) / 4;
moyenneCours[3] = (notes[0][3] + notes[1][3] + notes[2][3] + notes[3][3]) / 4;

for (let i = 0; i < moyenneCours.length; i++) {
  console.log("Moyenne du cours  " + (i + 1) + " : " + Math.round(moyenneCours[i]) + " %");
}
//BONUS points
// afficher les cours réussis par l'étudiant 1
console.log("Bonus");

for (let i = 0; i < notes.length; i++) 
{
  if (notes[0][i] >= 60)
  {
    console.log("L'étudiant 1 a réussi le cours " + (i + 1));
  }
   else
  {
    console.log("L'étudiant 1 a échoué le cours " + (i + 1));
  }
}

// afficher les cours échoués par l'étudiant 2
for (let i = 0; i < notes.length; i++) 
{
  if (notes[1][i] >= 60)
  {
    console.log("L'étudiant 2 a réussi le cours " + (i + 1));
  }
   else
  {
    console.log("L'étudiant 2 a échoué le cours " + (i + 1));
  }
}

// afficher les cours réussis par l'étudiant 3
for (let i = 0; i < notes.length; i++) 
{
  if (notes[2][i] >= 60)
  {
    console.log("L'étudiant 3 a réussi le cours " + (i + 1));
  }
   else
  {
    console.log("L'étudiant 3 a échoué le cours " + (i + 1));
  }
}

// afficher les cours échoués par l'étudiant 4
for (let i = 0; i < notes.length; i++) 
{
  if (notes[3][i] >= 60)
  {
    console.log("L'étudiant 4 a réussi le cours " + (i + 1));
  }
  else
  {
    console.log("L'étudiant 4 a échoué le cours " + (i + 1));
  }
}
// fin de BONUS points

//affichier si les étudiants passe par la moyenne générale de 60%

console.log("Étudiants ayant réussi ou échoué selon la moyenne générale de 60% ");
let reussi = [];
let echoue = [];

for (let i = 0; i < moyenneEtudiants.length; i++) {
  if (moyenneEtudiants[i] >= 60) 
  {
    reussi.push(i + 1);
  }
  else 
  {
    echoue.push(i + 1);
  }
}
console.log("Étudiants ayant réussi : " + reussi.join(", ") +" Étudiants ayant échoué : " + echoue.join(", "));
