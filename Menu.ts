import readlinesync = require("readline-sync");

let opcao: number;

function menu(){
    console.log("*****************************************************\n");
    console.log("                UM NOME MUITO FODA                 \n");
    console.log("*****************************************************\n");
    console.log("            1 - Cadastrar Produto                          ");
    console.log("            2 - Listar todos os Produtos               ");
    console.log("            3 - Buscar Produto por ID              ");
    console.log("            4 - Atualizar Dados do Produto             ");
    console.log("            5 - Apagar Produto                         ");
    console.log("            6 - Comprar Produtos                                ");
    console.log("            7 - Colocar Produto no Estoque                            ");
    console.log("            8 - Sair                                 ");
    console.log("\n*****************************************************\n");
}

export function main(){

    while(true){
        menu();

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if(opcao === 8){
            console.log("\nUM NOME MUITO FODA - UM INSLOGAM MUITO FODA!");
            sobre();
            process.exit(0);
        } else
            processarOpcao(opcao);
    }
}

function processarOpcao(opcao: number): void {
    switch(opcao){
        case 1:
            console.log("\n\nCadastrar Produto\n\n");
            //cadastrarProduto();
            break;
        case 2:
            console.log("\n\nListar todos os Produtos\n\n");
            //listarProdutos();
            break;
        case 3:
            console.log("\n\nBuscar Produto por ID\n\n");
            //buscarProduto();
            break;
        case 4:
            console.log("\n\nAtualizar Dados do Produto\n\n");
            //atualizarProduto();
            break;
        case 5:
            console.log("\n\nApagar Produto\n\n");
            //apagarProduto();
            break;
        case 6:
            console.log("\n\nComprar Produtos\n\n");
            //comprarProdutos();
            break;
        case 7:
            console.log("\n\nColocar Produto no Estoque\n\n");
            //reporEstoque();
            break;
        default:
            console.log("\nOpção Inválida!\n");
            keyPress();
            break;
    }
}

export function sobre(): void{
    console.log("\n****************************************************************************************");
    console.log("Projeto Desenvolvido por: ");
    console.log("Marcos dos Santos - marcosvsantos0220@gmail.com");
    console.log("github.com/Maxwell022");
    console.log("****************************************************************************************");  
}

function keyPress(): void{
    console.log("\nPressione enter para continuar...")
    readlinesync.prompt();
}

function cadastrarProdutosTeste(): void{

}

//cadastrarProdutosTeste();
main();