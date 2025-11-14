import { Produto } from "./Produto";

export class Pc extends Produto{
    private _processador: string;
    private _placaVideo: string;
    private _memoriaRAM: number;
    private _fonte: number;
    private _placaMae: string;

    constructor(id: number, nome: string, preco: number, marca: string, estoque: number, processador: string, placaVideo: string, memoriaRAM: number, fonte: number, placaMae: string) {
        
        super(id, nome, preco, marca, estoque);
        
        this._processador = processador;
        this._placaVideo = placaVideo;
        this._memoriaRAM = memoriaRAM;
        this._fonte = fonte;
        this._placaMae = placaMae;
    }
    
    public get processador(){
        return this._processador;
    }
    
    public set processador(processador: string){
        this._processador = processador;
    }
    
    public get placaVideo(){
        return this._placaVideo;
    }
    
    public set placaVideo(placaVideo: string){
        this._placaVideo = placaVideo;
    }
    
    public get memoriaRAM(){
        return this._memoriaRAM;
    }
    
    public set memoriaRAM(memoriaRAM: number){
        this._memoriaRAM = memoriaRAM;
    }
    
    public get fonte(){
        return this._fonte;
    }
    
    public set fonte(fonte: number){
        this._fonte = fonte;
    }

    public get placaMae(){
        return this._placaMae;
    }
    
    public set placaMae(placaMae: string){
        this._placaMae = placaMae;
    }
    
    calcularDesconto(): number {
        if (this._placaVideo.includes("RTX"))
            return 0.05
        return 0.25
    }

    public espec(): string {
        return `Processador: ${this._processador}, GPU: ${this._placaVideo}, RAM: ${this._memoriaRAM}GB, Fonte: ${this._fonte}W, Placa Mãe: ${this._placaMae}`;
    }
}