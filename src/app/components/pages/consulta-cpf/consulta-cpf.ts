import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-consulta-cpf',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './consulta-cpf.html',
  styleUrl: './consulta-cpf.css'
})
export class ConsultaCpf {

  private http = inject(HttpClient);


  formCpf = new FormGroup({
    cpf: new FormControl('',[Validators.required, Validators.pattern(/^\d{11}$/)])
  })

  consultarCpf(){
    this.http.post(environment.apiConsultarCpf,this.formCpf.value)
    .subscribe({
      next (response){
        console.log(response);
      },
      error (e){
        console.log(e.error);
      }



    })

  }

}
