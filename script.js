console.log("JavaScript is linked and ready to go!");

let reviews = {
  deltarune: "",
  cyberpunk: "",
  omori: "",
  persona: "",
  bloons: "",
};

let currentGame = "deltarune";

function changePictureCyberPunk() {
  currentGame = "cyberpunk";
  loadReview();
  document.getElementById("banner").src = "images/cyberpunkbanner2.jpg";
  document.getElementById("img1").src = "images/cyberpunk2.jpg";
  document.getElementById("img2").src = "images/cyberpunk3.gif";
  document.getElementById("img3").src = "images/cyberpunkd.png";
}
function changePictureOmori() {
  currentGame = "omori";
  loadReview();
  document.getElementById("banner").src = "images/omoribanner3.jpg";
  document.getElementById("img1").src = "images/omori1.png";
  document.getElementById("img2").src = "images/omori3.gif";
  document.getElementById("img3").src = "images/omorid.png";
}
function changePictureBloons() {
  currentGame = "bloons";
  loadReview();
  document.getElementById("banner").src = "images/btd6banner5.png";
  document.getElementById("img1").src = "images/btd6.jpg";
  document.getElementById("img2").src = "images/btd63.gif";
  document.getElementById("img3").src = "images/btd6d.png";
}
function changePicturePersona() {
  currentGame = "persona";
  loadReview();
  document.getElementById("banner").src = "images/p4gbanner3.jpg";
  document.getElementById("img1").src = "images/p4g.jpg";
  document.getElementById("img2").src = "images/p4gif.gif";
  document.getElementById("img3").src = "images/p4gd.png";
}
function changePictureDeltarune() {
  currentGame = "deltarune";
  loadReview();
  document.getElementById("banner").src = "images/dbanner2.jpg";
  document.getElementById("img1").src = "images/deltarune.png";
  document.getElementById("img2").src = "images/deltarunegif.gif";
  document.getElementById("img3").src = "images/deltaruned.png";
}
function postReview() {
  let review = document.getElementById("reviewInput").value;

  if (review.trim() === "") {

    return;
  }

  reviews[currentGame] = review;

  document.getElementById("reviewText").textContent = review;
  document.getElementById("reviewArea").style.display = "none";
  document.getElementById("reviewDisplay").style.display = "block";
}
function loadReview() {
  let review = reviews[currentGame];

  if (review === "") {
    document.getElementById("reviewInput").value = "";
    document.getElementById("reviewArea").style.display = "";
    document.getElementById("reviewDisplay").style.display = "none";
  } else {
    document.getElementById("reviewText").textContent = review;
    document.getElementById("reviewArea").style.display = "none";
    document.getElementById("reviewDisplay").style.display = "block";
  }
}
