import { ProdutoNaoEncontrado } from "../exceptions/ProdutoNaoEncontrado";
import { Pc } from "../model/Pc";
import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository{
   
    
    private listaProdutos: Array<Produto> = new Array<Produto>();
     id: number = 0;

    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(`\n✅ ${produto.constructor.name} ${produto.nome} cadastrado com sucesso!`);
    }

    public gerarId(): number {
        return ++this.id;
    }
    
    listarTodos(): void {
        for(let produto of this.listaProdutos){
            produto.visualizar();
        }
    }
    
    procurarPorId(id: number): void {
        try {
            let produto = this.buscarNoArray(id);
            
            if (produto === null) {
                throw new ProdutoNaoEncontrado(id);
            }
            
            produto.visualizar(); 
            
        } catch (error) {
            console.error("Erro: " + error); 
        }
    }

    private buscarNoArray(id: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.id === id) {
                return produto;
            }
        }
        return null;
    }

    atualizar(pc: Pc): void {
        let buscaPc = this.buscarNoArray(pc.id)

        if( buscaPc != null){
            this.listaProdutos[this.listaProdutos.indexOf(buscaPc)] = pc;
            console.log("Pc atualizado");
        } else
            console.log("Pc não encontrado");
    }
    deletar(numero: number): void {
        let buscaPc = this.buscarNoArray(numero)

        if(buscaPc != null){
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscaPc), 1);
            console.log("O Pc numero "+ numero + " foi deltato")
        } else
            console.log("Pc não encontrado");
    }
    
    
    
    
}