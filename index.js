// ==========================================
// EXERCÍCIO 1 - Adicionando itens à lista
// ==========================================
console.log("--- Exercício 1 ---");
let materiais = ["Caderno", "Lápis", "Borracha"];

// Adicionando elementos ao final usando push()
materiais.push("Caneta", "Régua");

console.log("Lista de materiais atualizada:", materiais);


// ==========================================
// EXERCÍCIO 2 - Removendo o primeiro aluno
// ==========================================
console.log("\n--- Exercício 2 ---");
let chamada = ["Ana", "Carlos", "João", "Maria"];

// shift() remove o primeiro elemento e o retorna
let alunoRemovido = chamada.shift();

console.log("Lista de chamada atualizada:", chamada);
console.log("Aluno removido:", alunoRemovido);


// ==========================================
// EXERCÍCIO 3 - Recortando a lista com slice()
// ==========================================
console.log("\n--- Exercício 3 ---");
let produtosLoja = ["Arroz", "Feijão", "Macarrão", "Leite", "Açúcar", "Café"];

// O slice pega do índice 2 (inclusive) até o 5 (exclusive)
let novaLista = produtosLoja.slice(2, 5);

console.log("Lista Original:", produtosLoja);
console.log("Nova Lista (recortada):", novaLista);


// ==========================================
// EXERCÍCIO 4 - Substituindo um item
// ==========================================
console.log("\n--- Exercício 4 ---");
let perifericos = ["Mouse", "Teclado", "Monitor", "Impressora"];

// "Monitor" está no índice 2. Vamos substituí-lo:
perifericos[2] = "Notebook";

console.log("Lista final de periféricos:", perifericos);


// ==========================================
// EXERCÍCIO 5 - Combinando listas
// ==========================================
console.log("\n--- Exercício 5 ---");
let frutas = ["Maçã", "Banana"];
let verduras = ["Alface", "Cenoura"];

// Combinando usando o método concat()
let feira = frutas.concat(verduras);

console.log("Lista de frutas:", frutas);
console.log("Lista de verduras:", verduras);
console.log("Lista combinada:", feira);


// ==========================================
// EXERCÍCIO 6 - Matriz de Notas (Array Bidimensional)
// ==========================================
console.log("\n--- Exercício 6 ---");
let notasEscola = [
  [8, 7, 9],  // Aluno 1 (Índice 0)
  [10, 6, 8], // Aluno 2 (Índice 1)
  [7, 9, 10]  // Aluno 3 (Índice 2)
];

// O segundo aluno está no índice 1
console.log("Todas as notas do segundo aluno:", notasEscola[1]);

// A primeira nota do terceiro aluno (linha índice 2, coluna índice 0)
console.log("A primeira nota do terceiro aluno:", notasEscola[2][0]);