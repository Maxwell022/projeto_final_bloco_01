export class ProdutoNaoEncontrado extends Error{
    constructor(id: number) {
        super(`❌ Produto com ID ${id} não encontrado!`);
        this.name = "ProdutoNaoEncontrado";
    }
}