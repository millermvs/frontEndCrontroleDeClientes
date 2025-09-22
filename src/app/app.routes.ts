import { Routes } from '@angular/router';
import { CadastrarCliente } from './components/pages/cadastrar-cliente/cadastrar-cliente';
import { ConsultarCliente } from './components/pages/consultar-cliente/consultar-cliente';
import { ConsultaCpf } from './components/pages/consulta-cpf/consulta-cpf';

export const routes: Routes = [

    {
        path: 'pages/cadastrar-cliente',
        component: CadastrarCliente
    },

    {
        path: 'pages/consultar-cliente',
        component: ConsultarCliente
    },
    {
        path: 'pages/consulta-cpf',
        component: ConsultaCpf
    }

];
