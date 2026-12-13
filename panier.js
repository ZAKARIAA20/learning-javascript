let prix ="250";
let quantite= "3";//let ya3ni had prix ra 9ima jdida
const tauxTVA=0.20;
//EX2
//en affiche le type de chaque variable 
console.log(typeof prix);
console.log(typeof quantite);
console.log(typeof tauxTVA);

console.log(prix+quantite);//concaténation deux chaines de caractere 

console.log(prix*quantite);// * et connait juste pour les nombres donc le systeme fait la conversion de 
// "250"=> 250 et "3"=> et fait 250*3 =750

let prixn=Number(prix);
let quantiten=Number(quantite);

let montantHT=prixn*quantiten;
let montanttva=montantHT*tauxTVA;
let montantttc=montantHT+montanttva;

console.log(montantHT);
console.log(montanttva);
console.log(montantttc);

//EX3
let produit={
    id:1,
    nom:"Clavier",
    prix:250,
    quantite:2,
    categorie:"informatique"
};
console.log(produit);
produit.prix=280;
produit.disponible=true;
produit.description=null;
console.log(produit);
delete produit.categorie;
console.log(produit.marque);//console affiche undefined est c'est normale puisque n'existe aucun propriéte existent s'appel marque


//EX5

let p1={
    nom:"Souris",
    prix:150
};
let p2=p1;//copie de reference donc p1 et p2 pointent sur le meme ref
p2.prix=200;// drna modification le prix f le meme reference li ki pointe 3lih p1 et p2 


console.log("PRIX P1 :",p1.prix);
console.log("PRIX P2 :",p2.prix);
// p1 et p2 pointent sur le meme ref qui contient le prix=200 c'est porquoi le resultat dans le console est 200 pour p1 et p2

//Q)3
// p1------------>ref1 prix=150
//P2------------->ref1 prix150
//p2.prix=200
//p1-------------->ref1 prix=200
//p2-------------->ref1 prix=200

let p3={
    ...p1//... khod ga3 dkchi li f p1 o 7oto f p3
}
p3.prix=300;

console.log(p1);
console.log(p2);
console.log(p3);

console.log(p1 === p2);  // k n9arno wach had 2 homa nafs l objet ya3ni wach 3ndhom nafs l ref 
console.log(p1 === p3);
