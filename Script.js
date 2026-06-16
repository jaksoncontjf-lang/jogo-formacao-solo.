let clicks = 0;
let phase = 1;

const facts = [
    "A formação do solo começa com o intemperismo, que fragmenta a rocha por meio da chuva, vento e temperatura.",
    "Líquens e musgos (pioneiros) se instalam na rocha fragmentada, liberando ácidos que aceleram a decomposição mineral.",
    "Com o tempo, restos de plantas e animais se misturam aos minerais, criando os primeiros horizontes ricos em nutrientes.",
    "Parabéns! O solo está maduro e profundo, sustentando árvores e retendo água. Esse processo levou milhares de anos!"
];

function advanceErosion() {
    clicks++;
    document.getElementById('click-count').innerText = clicks;

    if (clicks >= 10 && phase === 1) {
        // Passa para a Fase 2 (Aparece o horizonte B / Rocha fragmentada)
        phase = 2;
        clicks = 0;
        document.getElementById('click-count').innerText = clicks;
        document.getElementById('horizon-B').classList.remove('hidden');
        document.getElementById('horizon-R').innerText = "Horizonte C (Rocha Alterada)";
        document.getElementById('description').innerText = "Fase 2: Instalação de organismos pioneiros (Líquens).";
        document.getElementById('educational-fact').innerHTML = `<strong>Fato Científico:</strong> ${facts[1]}`;
        document.getElementById('action-btn').innerText = "Crescer Líquens e Musgos (Cliques: 0/10)";
    } 
    else if (clicks >= 10 && phase === 2) {
        // Passa para a Fase 3 (Aparece o horizonte A)
        phase = 3;
        clicks = 0;
        document.getElementById('click-count').innerText = clicks;
        document.getElementById('horizon-A').classList.remove('hidden');
        document.getElementById('description').innerText = "Fase 3: Surgimento de plantas pequenas e mistura orgânica.";
        document.getElementById('educational-fact').innerHTML = `<strong>Fato Científico:</strong> ${facts[2]}`;
        document.getElementById('action-btn').innerText = "Decompor Matéria Orgânica (Cliques: 0/10)";
    } 
    else if (clicks >= 10 && phase === 3) {
        // Passa para a Fase 4 (Solo maduro, horizonte O)
        phase = 4;
        document.getElementById('horizon-O').classList.remove('hidden');
        document.getElementById('description').innerText = "Fase 4: Solo Maduro e Fértil!";
        document.getElementById('educational-fact').innerHTML = `<strong>Fato Científico:</strong> ${facts[3]}`;
        document.getElementById('action-btn').style.display = "none"; // Some com o botão
    }
}
