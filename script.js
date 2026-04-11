function calcularIMC(){
    const peso = parseFloat(document.getElementById('peso').value.replace(',','.'));
    const altura = parseFloat(document.getElementById('altura').value.replace(',','.'));
    const resultadoDiv = document.getElementById('resultado');

    if (!peso || !altura || altura <= 0) {
        resultadoDiv.innerHTML  = `<p class="erro">Por favor, insira peso e altura Válidos!</p>;`
        return;
    }

    const imc = (peso / (altura * altura)).toFixed(2);
    let classificacao = '';

    if (imc < 18.5) {
        classificacao = 'abaixo do Peso';
    } else if (imc < 25) {
        classificacao ='Peso Normal';
    } else if (imc < 30) {
        classificacao ='Sobrepeso';
    } else if (imc < 35) {
        classificacao ='Obesidade Grau I';
    } else if (imc < 40) {
        classificacao ='Obesidade Grau II';
    } else {
        classificacao = 'Obesidade Grau III (Mórbida)';
    }

    resultadoDiv.innerHTML = `
        <h2>Seu IMC: <strong>${imc}</strong></h2>
        <p class="classificacao">${classificacao}</p>
    `;

}
