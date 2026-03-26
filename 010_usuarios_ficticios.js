let user = [
  { id: 1,  nome: "Maria Paula Andrade",     area: "Contabilidade",          permissoes: ["Consultar", "Alterar Senha"] },
  { id: 2,  nome: "André Luís Teixeira",     area: "Comercial",              permissoes: ["Consultar", "Cadastrar"] },
  { id: 3,  nome: "Carlos Eduardo Lima",     area: "Recursos Humanos",       permissoes: ["Consultar", "Cadastrar", "Alterar Senha"] },
  { id: 4,  nome: "Fernanda Costa Silva",    area: "Tecnologia da Informação",permissoes: ["Consultar", "Cadastrar", "Alterar", "Admin", "Alterar Senha"] },
  { id: 5,  nome: "Roberto Mendes Souza",    area: "Financeiro",             permissoes: ["Consultar", "Cadastrar", "Alterar"] },
  { id: 6,  nome: "Juliana Ramos Pereira",   area: "Jurídico",               permissoes: ["Consultar"] },
  { id: 7,  nome: "Patrícia Oliveira",       area: "Marketing",              permissoes: ["Consultar", "Alterar Senha"] },
  { id: 8,  nome: "Thiago Nascimento",       area: "Logística",              permissoes: ["Consultar", "Cadastrar", "Alterar"] },
  { id: 9,  nome: "Camila Duarte Freitas",   area: "Compras",                permissoes: ["Admin", "Alterar Senha"] },
  { id: 10, nome: "Lucas Martins Borges",    area: "Atendimento ao Cliente", permissoes: ["Consultar", "Alterar Senha"] },
  { id: 11, nome: "Rafael Souza Cardoso",    area: "Engenharia",             permissoes: ["Consultar", "Cadastrar"] },
  { id: 12, nome: "Beatriz Lima Ferreira",   area: "Qualidade",              permissoes: ["Consultar", "Alterar"] },
  { id: 13, nome: "Diego Alves Monteiro",    area: "Segurança do Trabalho",  permissoes: ["Consultar", "Cadastrar", "Alterar", "Alterar Senha"] },
  { id: 14, nome: "Larissa Campos Vieira",   area: "Administrativo",         permissoes: ["Consultar"] },
  { id: 15, nome: "Marcelo Pinto Rocha",     area: "Financeiro",             permissoes: ["Admin", "Alterar Senha"] },
  { id: 16, nome: "Vanessa Torres Nunes",    area: "Recursos Humanos",       permissoes: ["Consultar", "Cadastrar", "Alterar Senha"] },
  { id: 17, nome: "Felipe Gomes Barros",     area: "Comercial",              permissoes: ["Consultar", "Cadastrar", "Alterar"] },
  { id: 18, nome: "Aline Ribeiro Castro",    area: "Marketing",              permissoes: ["Consultar"] },
  { id: 19, nome: "Gustavo Mendonça Silva",  area: "Tecnologia da Informação",permissoes: ["Admin", "Consultar", "Cadastrar", "Alterar", "Alterar Senha"] },
  { id: 20, nome: "Tatiane Freire Batista",  area: "Jurídico",               permissoes: ["Consultar", "Alterar Senha"] },
];

function buscarUser(){

    let idDigitado = document.getElementById("idUser").value;

let userEncontrado = user.find( u => u.id == idDigitado)

if (userEncontrado){
    document.getElementById("nome").innerText = userEncontrado.nome;
    document.getElementById("area").innerText = userEncontrado.area;
    document.getElementById("permissoes").innerText = userEncontrado.permissoes;
} 
else {
    document.getElementById("nome").innerText = "not found";
    document.getElementById("area").innerText = "not found";
    document.getElementById("permissoes").innerText = "not found";

}
}