
const text = "Welcome to my website.";
const messageBox = document.getElementById("message");

// for (let i = 0; i < text.length; i++) {
//     setTimeout(() => {
//         messageBox.innerText += text[i];
//     }, i * 100);
// }

let index = 0;
let isDeleting = false;

const typeEffect = () => {

    if (!isDeleting && index <= text.length) {
        messageBox.innerText = text.substring(0, index);
        index++;
    }
    else if (isDeleting && index >= 0) {
        messageBox.innerText = text.substring(0, index);
        index--;
    }


    if (index > text.length) {
        isDeleting = true;
    }
    else if (index < 0) {
        isDeleting = false;
    }

    setTimeout(typeEffect, 100);
}

typeEffect();