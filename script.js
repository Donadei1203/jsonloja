const preencherFormulario = (endereco) => {
    document.getElementById("estado").value = endereco.uf
    document.getElementById("cidade").value = endereco.localidade
    document.getElementById("rua").value = endereco.logradouro
    document.getElementById("ddd").value = endereco.ddd
    
}

//Autopreenchido
const CepValido = (cep) => {
    if (cep.length == 8) {
        return true;
    } else {
        return false;
    }
}

//Buscar API
const pesquisaCep = async () => {
    const cep = document.getElementById("cep").value;
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    if(CepValido(cep)) {
        const dados = await fetch(url);
        const endereco = await dados.json();
        preencherFormulario(endereco);
    }
}

document.getElementById("cep").addEventListener("focusout", pesquisaCep);



function formatarForm() {


    let contacadastro = new Object();

    //cadastro
    contacadastro.nome = document.getElementById("nome").value
    contacadastro.sobrenome = document.getElementById("sobrenome").value
    contacadastro.rg = document.getElementById("rg").value
    contacadastro.cpf = document.getElementById("cpf").value
    contacadastro.nacionalidade = document.getElementById("nacionalidade").value
    contacadastro.naturalidade = document.getElementById("naturalidade").value
    contacadastro.altura = document.getElementById("altura").value
    contacadastro.peso = document.getElementById("peso").value

    //endereço
    contacadastro.cep = document.getElementById("cep").value
    contacadastro.estado = document.getElementById("estado").value
    contacadastro.cidade = document.getElementById("cidade").value
    contacadastro.rua = document.getElementById("rua").value
    contacadastro.numero = document.getElementById("numero").value
    contacadastro.ddd = document.getElementById("ddd").value
    contacadastro.complemento = document.getElementById("comp").value

    let formJson = JSON.stringify(contacadastro)

    console.log(formJson)
    console.log(contacadastro.valueOf())
    alert("Cadastrado com sucesso!")
}