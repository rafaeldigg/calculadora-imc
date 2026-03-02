function calcularIMC(peso, altura) {
    return peso / (altura * altura);
}

let peso = 70;
let altura = 1.75;

let imc = calcularIMC(peso, altura);

console.log("Seu IMC é:", imc.toFixed(2));