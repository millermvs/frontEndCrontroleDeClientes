import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-consultar-cliente',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './consultar-cliente.html',
  styleUrl: './consultar-cliente.css'
})
export class ConsultarCliente {
  private http = inject(HttpClient);

  formCep = new FormGroup({
    cep: new FormControl ('', [Validators.required])
  });

  buscarCep() {
    const cep = this.formCep.get('cep')?.value;
    const url = 'https://viacep.com.br/ws/' + cep + '/json/';

    this.http.get(url)
    .subscribe({
      next (cep){
        console.log(cep)
      },
    error (e){
      console.log(e.error)
    }
    });
  }
}
