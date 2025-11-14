import { Pc } from "./Pc";

export abstract class Produto {
    
    private _id: number;
    private _nome: string;
    private _preco: number;
    private _marca: string;
    private _estoque: number;
    
    constructor(id: number, nome: string, preco: number, marca: string, estoque: number) {
        this._id = id;
        this._nome = nome;
        this._preco = preco;
        this._marca = marca;
        this._estoque = estoque;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get nome() {
        return this._nome;
    }

    public set nome(nome: string) {
        this._nome = nome;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

    public get marca() {
        return this._marca;
    }

    public set marca(marca: string) {
        this._marca = marca;
    }

    abstract calcularDesconto(): number;


    public vender(quantidade: number = 1): boolean {
        if (this._estoque >= quantidade) {
            this._estoque -= quantidade;
            return true;
        }
        return false;
    }

    public reporEstoque(quantidade: number): void {
        this._estoque += quantidade;
    }

    public visualizar(): void {
        console.log(`\n=== ${this._nome} ===`);
        console.log(`ID: ${this._id}`);
        console.log(`Preço: R$ ${this._preco.toFixed(2)}`);
        console.log(`Marca: ${this._marca}`);
        console.log(`Quantidade em Estoque: ${this._estoque}`);
        
        if (this instanceof Pc) {
            const pc = this as Pc;
            console.log(`   Processador: ${pc.processador}`);
            console.log(`   Placa de Vídeo: ${pc.placaVideo}`);
            console.log(`   Memória RAM: ${pc.memoriaRAM}GB`);
            console.log(`   Fonte: ${pc.fonte}W`);
            console.log(`   Placa Mãe: ${pc.placaMae}`);
        }
    }
}