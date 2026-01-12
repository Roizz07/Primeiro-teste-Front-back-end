document.addEventListener('DOMContentLoaded', function() {
    this.documentElementById('btn-buscar-cep').addEventListener('click', function() { //Chamando o botão buscar cep
        // AJAX - Asynchronous JavaScript And XML, ou seja, requisições assíncronas entre front e back end sem precisar atualizar a página
        const xhttp = new XMLHttpRequest(); //Criando o objeto XMLHttpRequest -> XMLHttpRequest é um objeto do JavaScript usado para fazer requisições HTTP de forma assíncrona
        const cep = document.getElementById('cep').value; //Pegando o valor do campo CEP
        const endpoint = `https://viacep.com.br/ws/${cep}/json/`; //Definindo o endpoint da API ViaCEP com o CEP 
        
        xhttp.open('GET', endpoint); //Configurando a requisição HTTP com o método GET e o endpoint
        xhttp.send(); //Enviando a requisição

        // https://viacep.com.br/ws/01001000/json //Exemplo de URL da API ViaCEP para buscar informações do CEP 01001-000
    })
})