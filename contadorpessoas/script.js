const app = document.getElementById("app");

let homens = 32;
let mulheres = 49;

function atualizar() {
  totalInput.value = homens + mulheres;
  homensInput.value = homens;
  mulheresInput.value = mulheres;
}

const container = document.createElement("div");
container.className = "container";

const header = document.createElement("div");
header.className = "header";

const totalLabel = document.createElement("h2");
totalLabel.innerText = "Total";
totalLabel.className = "total";

const resetBtn = document.createElement("button");
resetBtn.innerText = "⟳";
resetBtn.className = "reset";
resetBtn.onclick = () => {
  homens = 0;
  mulheres = 0;
  atualizar();
};

header.appendChild(totalLabel);
header.appendChild(resetBtn);

const totalInput = document.createElement("input");
totalInput.disabled = true;
totalInput.className = "total";

function criarSecao(titulo, isHomem) {
  const secao = document.createElement("div");
  secao.className = "secao";

  const img = document.createElement("img");
  img.className = "avatar";
  img.src = isHomem ? "imagens/homem.png" : "imagens/mulher.png";
  img.alt = isHomem ? "Homem" : "Mulher";

  const botoes = document.createElement("div");
  botoes.className = "botoes";

  const add = document.createElement("button");
  add.innerText = "+";
  add.className = "add";
  add.onclick = () => {
    isHomem ? homens++ : mulheres++;
    atualizar();
  };

  const sub = document.createElement("button");
  sub.innerText = "−";
  sub.className = "sub";
  sub.onclick = () => {
    if (isHomem && homens > 0) homens--;
    if (!isHomem && mulheres > 0) mulheres--;
    atualizar();
  };

  botoes.appendChild(add);
  botoes.appendChild(sub);

  const label = document.createElement("p");
  label.innerText = titulo;

  const input = document.createElement("input");
  input.disabled = true;
  input.className = "valor";

  secao.appendChild(img);
  secao.appendChild(botoes);
  secao.appendChild(label);
  secao.appendChild(input);

  return { secao, input };
}

const homensSec = criarSecao("Homens", true);
const mulheresSec = criarSecao("Mulheres", false);

const secoes = document.createElement("div");
secoes.className = "secoes";
secoes.appendChild(homensSec.secao);
secoes.appendChild(mulheresSec.secao);

const homensInput = homensSec.input;
const mulheresInput = mulheresSec.input;

container.appendChild(header);
container.appendChild(totalInput);
container.appendChild(secoes);
app.appendChild(container);

const style = document.createElement("style");
style.innerHTML = `
  body {
    font-family: Arial;
    background: #f2f2f2;
  }

  .container {
    width: 300px;
    margin: 50px auto;
    background: white;
    padding: 20px;
    border-radius: 10px;
    box-shadow: 0 0 15px rgba(0,0,0,0.1);
    text-align: center;
  }

  .header {
  position: relative;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.header h2 {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  margin: 0;
}

  .reset {
    border: none;
    background: none;
    font-size: 18px;
    cursor: pointer;
  }

  .total {
    width: 100px;
    margin: 10px 0 20px;
    text-align: center;
    font-size: 18px;
  }

  .secoes {
    display: flex;
    justify-content: space-around;
  }

  .secao {
    text-align: center;
  }

  .avatar {
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 10px;
}

  .botoes {
    display: flex;
    justify-content: center;
    gap: 10px;
    margin-bottom: 5px;
  }

  button {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: none;
    color: white;
    font-size: 18px;
    cursor: pointer;
  }
  
  .reset {
  color: black;
  }

  .add {
    background: #4CAF50;
  }

  .sub {
    background: #f44336;
  }

  .valor {
    width: 60px;
    text-align: center;
  }
`;
document.head.appendChild(style);

atualizar();
