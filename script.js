let name = prompt("Ismingizni kiriting");


let text = "";

switch (name) {
    case "Ali":
        text = "Salom Ali, hush kelibsiz!";
        break;

    case "Nizom":
        text = "Salom Nizomhoja aka!";
        break;

    case "Kamila":
        text = "Salom Kamila!";
        break;

    default:
        text = "Salom " + name + "!";
        break;
}


let div = document.createElement("div");
div.style.fontSize = "30px";
div.style.marginTop = "40px";
div.textContent = text;

document.body.appendChild(div);


let gender = prompt("Jinsingizni tanlang: 1) O'g'il  2) Qiz");

let box = document.createElement("div");
box.style.fontSize = "30px";
box.style.marginTop = "40px";



switch (gender) {
    case "1":
        text = "Salom O‘G‘IL bola " + name;
        break;

    case "2":
        text = "Salom QIZ bola " + name;
        break;

    default:
        text = "Noto‘g‘ri tanlov kiritildi!";
}


box.textContent = text;
document.body.appendChild(box);


let color = prompt("O'g'il tanlasangiz 'boy', qiz tanlasangiz 'girl' deb yozing:");

let card = document.createElement("div");
card.style.width = "200px";
card.style.height = "120px";
card.style.borderRadius = "20px";
card.style.marginTop = "50px";
card.style.display = "flex";
card.style.justifyContent = "center";
card.style.alignItems = "center";
card.style.color = "white";
card.style.fontSize = "24px";

switch (color) {
    case "boy":
        card.style.background = "blue";
        card.innerHTML = "O'g'il bola";
        break;

    case "girl":
        card.style.background = "pink";
        card.style.color = "black";
        card.innerHTML = "Qiz bola";
        break;

    default:
        card.style.background = "gray";
        card.innerHTML = "Noto'g'ri tanlov";
        break;
}

document.body.appendChild(card);




