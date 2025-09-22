const baserurl = "http://localhost:8080";
const viacepbaserurl = "https://viacep.com.br/ws/";

export const environment = {
    apiConsultarCpf : baserurl + '/api/v1/cliente/consultar',
    apiCasdastrarCliente : baserurl + '/api/v1/cliente/cadastrar',
    apiViaCep : viacepbaserurl
};
