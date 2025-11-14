import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    procurarPorId(numero: number): void;
    listarTodos(): void;
    cadastrar(conta: Produto): void;
	atualizar(conta: Produto): void;
	deletar(numero: number): void;

    buscarPorNome(nome: string): void;
    buscarPorMarca(marca: string): void;
}