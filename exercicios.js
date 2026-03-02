// Exercício 1
const idade = 20;

const resultado1 = idade >= 18 ? 'Maior de idade' : 'Menor de idade';

console.log(resultado1);

// Exercício 2
const numero = 7;

const resultado2 = numero % 2 === 0 ? 'Par' : 'Ímpar';

console.log(resultado2);

// Exercício 3
const nota = 6.5;

const situacao = nota >= 7 ? 'Aprovado' : nota >= 5 ? 'Recuperação' : 'Reprovado';

console.log(situacao);

// Exercício 4
const valorCompra = 120;

const valorFinal = valorCompra >= 100 ? valorCompra * 0.9 : valorCompra;

console.log(valorFinal);

// Exercício 5
const logado = false;

const mensagem = logado ? 'Bem-vindo!' : 'Faça login para continuar';

console.log(mensagem);

// Exercício 6
const usuarios = [
    { nome: 'Ana', ativo: true },
    { nome: 'Carlos', ativo: false },
    { nome: 'Bruna', ativo: true },
];

const usuariosFormatados = usuarios.map(
    (usuario) => `${usuario.nome} - ${usuario.ativo ? 'Ativo' : 'Inativo'}`,
);

console.log(usuariosFormatados);
