import { Pc } from "../model/Pc";
import { Produto } from "../model/Produto";

export interface ProdutoRepository {

    procurarPorId(numero: number): void;
    listarTodos(): void;
    cadastrar(produto: Produto): void;
	atualizar(Pc: Pc): void;
	deletar(numero: number): void;

    procurarPorId(id: number): void;
}