describe('Transações', () => {
    beforeEach(() => {
        cy.visit('https://devfinance-agilizei.netlify.app/');
    });

    it('Cadastrar uma nova entrada', () => {
        criarTransacao("Freela", 250);
        criarTransacao("Freelas", 22);
    });

    it('Cadastrar uma saída', () => {
        criarTransacao("Freela saída", -250);
    });

    it('Remover Transação', () => {
        criarTransacao("Teste", 250);
        cy.contains('.description', "Teste").parent().find("img").click();
        //apos criar a transação faz um contains pega a description que foi criada
        //caso houver mais de uma transação ele pega uma especifica que tenha o texto teste
        //pega o parent e procura onde tem a img e da um click
        //parent navegamos para o componente pai do elemento como description e um td com o parent vamos para o
        //tr e procuramos o img 
        //podemos fazer com siblings().children('img').click() ele pega os irmaos do objeto no caso outros td
        //e procura pelos filhos do td que tenham a img 
    });
});

//.get selecionamos o id do elemento que queremos ex: #description seleciona o input com id description
//funções para facilitar e diminuir repetição de funções
function criarTransacao(descricao: string, valor: number){
    cy.contains("a", "Nova Transação").click();
    cy.get('#description').type(descricao);
    cy.get('#amount').type(String(valor));
    cy.get('#date').type("2026-01-07");
    cy.contains('button', 'Salvar').click();
    cy.contains(".description", descricao).should("have.text", descricao);
}

//contains podemos passar apenas o texto ou primeiro o seletor exemplo <a> e depois o texto dentro desse seletor
//cy.contains("a", "Nova Transação").click();//verifica se contem o texto nova transação se sim da um click
//cy.get('#description').type("Freela");//pega o id description de um input e type digita dentro do input
//cy.get('#amount').type(250);
//cy.get('#date').type("2026-01-07");
//cy.contains('button', 'Salvar').click();
//nesse get ele mapeia o tbody tr e acha o td com class description e que tenha o texto freela
//cy.get("tbody tr td.description").should("have.text", "Freela");
//cy.get("tbody tr td img").click();

//beforeEach para executar algo antes dos testes
//afterEach para executar algo depois dos testes