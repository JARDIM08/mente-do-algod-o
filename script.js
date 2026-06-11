function calcularCiclo(){
  const plantio = document.getElementById('plantio').value;
  if(!plantio){
    alert("Informe a data de plantio!");
    return;
  }

  const hoje = new Date();
  const plantioData = new Date(plantio);
  const dias = Math.floor((hoje - plantioData)/(1000*60*60*24));

  let fase = "";
  let diasRestantes = 0;

  if(dias < 15){
    fase = "Emergência 🌱";
    diasRestantes = 15 - dias;
  }else if(dias < 50){
    fase = "Crescimento 🌿";
    diasRestantes = 50 - dias;
  }else if(dias < 90){
    fase = "Florescimento 🌼";
    diasRestantes = 90 - dias;
  }else if(dias < 140){
    fase = "Formação do Capulho ☁️";
    diasRestantes = 140 - dias;
  }else{
    fase = "Pronto para Colheita 🚜";
    diasRestantes = 0;
  }

  document.getElementById('resultadoCiclo').innerHTML = `Fase Atual: <b>${fase}</b><br>Dias restantes para próxima fase: <b>${diasRestantes}</b>`;
  document.getElementById('faseAtual').textContent = fase;
  document.getElementById('diasColheita').textContent = diasRestantes;
}

function calcularLucro(){
  const area = Number(document.getElementById('area').value);
  const producao = Number(document.getElementById('producao').value);
  const preco = Number(document.getElementById('preco').value);

  if(!area || !producao || !preco){
    alert("Preencha todos os campos!");
    return;
  }

  const totalArrobas = area * producao;
  const lucro = totalArrobas * preco;

  document.getElementById('resultadoLucro').innerHTML = `Lucro estimado: <b>R$ ${lucro.toLocaleString()}</b>`;
  document.getElementById('lucroEstimado').textContent = `R$ ${lucro.toLocaleString()}`;
}
