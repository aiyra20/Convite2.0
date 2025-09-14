// // ---------------------
// // Função de Confete 🎉
// // ---------------------
// function soltarConfete() {
//     const duration = 1 * 1000; // 1s
//     const end = Date.now() + duration;

//     (function frame() {
//         confetti({
//             particleCount: 6,
//             angle: 60,
//             spread: 55,
//             origin: { x: 0 }
//         });
//         confetti({
//             particleCount: 6,
//             angle: 120,
//             spread: 55,
//             origin: { x: 1 }
//         });

//         if (Date.now() < end) {
//             requestAnimationFrame(frame);
//         }
//     })();
// }

// // ---------------------
// // Quando a página carrega
// // ---------------------
// document.addEventListener("DOMContentLoaded", () => {
//     // ---------------------
//     // Versão 1: Modal + Confete
//     // ---------------------
//     const abrir = document.getElementById("abrir");
//     const fechar = document.getElementById("fechar");
//     const modal = document.getElementById("modal");
//     const confirmar = document.getElementById("confirmar");
//     const msg = document.getElementById("msg");

//     if (abrir && fechar && modal && confirmar && msg) {
//         // Abrir modal
//         abrir.addEventListener("click", () => {
//             modal.style.display = "flex";
//             soltarConfete();
//         });

//         // Fechar modal
//         fechar.addEventListener("click", () => {
//             modal.style.display = "none";
//         });

//         // Fechar modal clicando fora dele
//         window.addEventListener("click", (e) => {
//             if (e.target === modal) {
//                 modal.style.display = "none";
//             }
//         });

//         // Botão de confirmar presença (toggle)
//         confirmar.addEventListener("click", () => {
//             if (!confirmar.classList.contains("confirmed")) {
//                 confirmar.textContent = "Cancelar Confirmação";
//                 confirmar.classList.add("confirmed", "pulse");
//                 msg.textContent = "Presença confirmada! 🎉";
//                 soltarConfete();
//                 setTimeout(() => confirmar.classList.remove("pulse"), 900);
//             } else {
//                 confirmar.textContent = "Confirmar Presença";
//                 confirmar.classList.remove("confirmed");
//                 msg.textContent = "";
//             }
//         });
//     }

//     // ---------------------
//     // Versão 2: Convite simples (Confirmar / Negar)
//     // ---------------------
//     const btnConfirmar = document.getElementById("btnConfirmar");
//     const btnNegar = document.getElementById("btnNegar");
//     const resposta = document.getElementById("resposta");

//     if (btnConfirmar && btnNegar && resposta) {
//         btnConfirmar.addEventListener("click", () => {
//             resposta.textContent = "🎉 Que bom! Sua presença está confirmada!";
//             resposta.style.color = "green";
//             soltarConfete();
//         });

//         btnNegar.addEventListener("click", () => {
//             resposta.textContent = "😢 Que pena! Sentiremos sua falta!";
//             resposta.style.color = "red";
//         });
//     }
// });

document.addEventListener("DOMContentLoaded", () => {
    const abrir = document.getElementById("abrir");
    const fechar = document.getElementById("fechar");
    const modal = document.getElementById("modal");
    const confirmar = document.getElementById("confirmar");
    const negar = document.getElementById("negar");
    const msg = document.getElementById("msg");

    // Função para soltar confete
    function soltarConfete() {
        const duration = 1 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 6,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 6,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        })();
    }

    // Abrir modal
    abrir.addEventListener("click", () => {
        modal.style.display = "flex";
        soltarConfete();
    });

    // Fechar modal
    fechar.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.style.display = "none";
    });

    // Confirmar Presença
    confirmar.addEventListener("click", () => {
        confirmar.classList.add("confirmed", "pulse");
        negar.classList.remove("denied"); // remove estilo negado se estiver ativo
        msg.textContent = "Presença confirmada! te espero lá 🎉";
        soltarConfete();
        setTimeout(() => confirmar.classList.remove("pulse"), 900);
    });

    // Negar Presença
    negar.addEventListener("click", () => {
        negar.classList.add("denied", "pulse");
        confirmar.classList.remove("confirmed"); // remove estado confirmado
        msg.textContent = "Poxa! tudo bem, te espero na próxima!❤";
        setTimeout(() => negar.classList.remove("pulse"), 900);
    });
});
