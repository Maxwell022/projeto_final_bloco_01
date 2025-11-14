import readlinesync = require("readline-sync");
import { ProdutoController } from "./src/controller/ProdutosController";
import { Pc } from "./src/model/Pc";

let opcao, preco, memoriaRAM, fonte, estoque, id: number;
let nome, marca, processador, placaVideo,placaMae : string;

function menu(){
    console.log("*****************************************************\n");
    console.log("                MUNDO TECH                 \n");
    console.log("*****************************************************\n");
    console.log("            1 - Cadastrar PC                          ");
    console.log("            2 - Listar todos os PCs               ");
    console.log("            3 - Buscar Produto por ID              ");
    console.log("            4 - Atualizar Dados do PC             ");
    console.log("            5 - Apagar PC                         ");;
    console.log("            6 - Sair                                 ");
    console.log("\n*****************************************************\n");
}

export function main(){

    while(true){
        menu();

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if(opcao === 6){
            console.log("\nMUNDO TECH - SEU MUNDO REPLETO DE TECNOLOGIA!");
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
            cadastrarProduto();
            break;
        case 2:
            console.log("\n\nListar todos os Produtos\n\n");
            
            produtos.listarTodos();

            break;
        case 3:
            console.log("\n\nBuscar Produto por ID\n\n");
            buscarProduto();
            break;
        case 4:
            console.log("\n\nAtualizar Dados do Produto\n\n");
            atualizarProduto();
            break;
        case 5:
            console.log("\n\nApagar Produto\n\n");
            apagarProduto();
            break;
        default:
            console.log("\nOpção Inválida!\n");
            keyPress();
            break;
    }
}

function cadastrarProduto(){
    console.log("Nome do PC: ");
    const nome = readlinesync.question("");
    
    console.log("Preço: ");
    const preco = readlinesync.questionFloat("");
    
    console.log("Marca: ");
    const marca = readlinesync.question("");
    
    console.log("Processador: ");
    const processador = readlinesync.question("");
    
    console.log("Placa de Vídeo: ");
    const placaVideo = readlinesync.question("");
    
    console.log("Memória RAM (GB): ");
    const memoriaRAM = readlinesync.questionInt("");
    
    console.log("Fonte (Watts): ");
    const fonte = readlinesync.questionInt("");
    
    console.log("Placa Mãe: ");
    const placaMae = readlinesync.question("");
    
    console.log("Estoque: ");
    const estoque = readlinesync.questionInt("");

    produtos.cadastrar(new Pc(produtos.gerarId(), nome, preco, marca, estoque, processador, placaVideo, memoriaRAM, fonte, placaMae))
    
}

function buscarProduto(){

    console.log("Digite o ID do PC: ");
    id = readlinesync.questionInt("");
    
    produtos.procurarPorId(id);

}

function atualizarProduto(){

    buscarProduto();

    console.log("\n📝 Digite os novos dados:");
    
    
    console.log("Novo nome: ");
    nome = readlinesync.question("");
    
    console.log("Novo preço: ");
    preco = readlinesync.questionFloat("");
    
    console.log("Nova marca: ");
    marca = readlinesync.question("");
    
    console.log("Novo processador: ");
    processador = readlinesync.question("");
    
    console.log("Nova placa de vídeo: ");
    placaVideo = readlinesync.question("");
    
    console.log("Nova memória RAM (GB): ");
    memoriaRAM = readlinesync.questionInt("");
    
    console.log("Nova fonte (Watts): ");
    fonte = readlinesync.questionInt("");
    
    console.log("Nova placa mãe: ");
    placaMae = readlinesync.question("");
    
    console.log("Novo estoque: ");
    estoque = readlinesync.questionInt("");

    produtos.atualizar(new Pc(id,nome,preco,marca,estoque,processador,placaVideo,memoriaRAM,fonte,placaMae));


}

function apagarProduto(){
    buscarProduto();
    produtos.deletar(id);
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

    produtos.cadastrar(
        new Pc(
            produtos.gerarId(),
            "PC Gamer Ultimate",
            4500.00,
            "ASUS",
            3,
            "Intel i9-13900K",
            "RTX 4080",
            32,
            850,
            "ASUS ROG Maximus"
        )
    );

    // PC Escritório
    produtos.cadastrar(
        new Pc(
            produtos.gerarId(), 
            "PC Escritório",
            1200.00,
            "Dell",
            10,
            "Intel i5-12400",
            "Intel UHD Graphics",
            8,
            500,
            "Dell OEM"
        )
    );

    // PC Gamer Médio
    produtos.cadastrar(
        new Pc(
            produtos.gerarId(),
            "PC Gamer Pro",
            2800.00,
            "MSI",
            5,
            "AMD Ryzen 7 5800X",
            "RTX 3060",
            16,
            650,
            "MSI B550"
        )
    );

    // PC Econômico
    produtos.cadastrar(
        new Pc(
            produtos.gerarId(),
            "PC Básico",
            800.00,
            "Positivo",
            15,
            "Intel Celeron",
            "Intel HD Graphics",
            4,
            350,
            "Positivo OEM"
        )
    );
}

let produtos: ProdutoController = new ProdutoController


cadastrarProdutosTeste();
main();