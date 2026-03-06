export default class Empresa {
    #cnpj; // Mantendo privado porque é bom, nunca se sabe...
    constructor(funcionarios, endereco, razaoSocial, nomeFantasia, cnpj) {
        this.funcionarios = funcionarios;
        this.endereco = endereco;
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
    }
    get cnpj() { return this.#cnpj; }
}