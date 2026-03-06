export default class Descritor {
    descrever(empresa) {
        let out = `Razão social: ${empresa.razaoSocial}\n`;
        out += `Nome fantasia: ${empresa.nomeFantasia}\n`;
        out += `cnpj: ${empresa.cnpj}\n`;
        out += `Endereco\nRua: ${empresa.endereco.rua} Bairro: ${empresa.endereco.bairro} Cidade: ${empresa.endereco.cidade} numero: ${empresa.endereco.numero}\n`;
        out += `----------------\n`;
        out += `funcionários:\n`;
        
        empresa.funcionarios.forEach(f => {
            out += `Nome: ${f.nome}\n`;
            out += `matricula: ${f.matricula}\n`;
            out += `cpf: ${f.cpf}\n`;
            out += `Rua: ${f.endereco.rua} Bairro: ${f.endereco.bairro} Cidade: ${f.endereco.cidade} numero: ${f.endereco.numero}\n`;
        });
        console.log(out);
    }
}