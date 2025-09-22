import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-cadastrar-cliente',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, NgxMaskDirective],
  providers: [provideNgxMask({ dropSpecialCharacters: false })],
  templateUrl: './cadastrar-cliente.html',
  styleUrls: ['./cadastrar-cliente.css']
})
export class CadastrarCliente {
  private http = inject(HttpClient);
  private fb = inject(FormBuilder);
  mensagem = signal<string>('');
  tipoMensagem = signal<string>('');


  formCadastrarCliente: FormGroup = this.fb.group({
    nome: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÿ\s]{1,100}$/)]),
    cpf: new FormControl('', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]),
    dataNasc: new FormControl('', [Validators.required, Validators.pattern(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/)]),
    whatsapp: new FormControl('', [Validators.required, Validators.pattern(/^\(\d{2}\)\d{5}-\d{4}$/)]),
    rua: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÿ\s]{1,100}$/)]),
    numero: new FormControl('', [Validators.required, Validators.maxLength(20)]),
    bairro: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÿ\s'-]{1,100}$/)]),
    cidade: new FormControl('', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÿ\s]{1,100}$/)]),
    estado: new FormControl('RJ', [Validators.required]),
    pais: new FormControl('Brasil', [Validators.required, Validators.pattern(/^[A-Za-zÀ-ÿ\s]{1,100}$/)]),
    complemento: new FormControl('', [Validators.maxLength(20)])
  });

  formCep = new FormGroup({
    cep: new FormControl('', [Validators.required, Validators.pattern(/^\d{8}$/)])
  })

  toTitleCase(value: string): string {
    return value.replace(/\w\S*/g, (txt) =>
      txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
    );
  }

  private formatDateBRtoISO(dateStr: string): string {
    // Exemplo: "14/11/1989" → ["14","11","1989"]
    const [dia, mes, ano] = dateStr.split('/');
    return `${ano}-${mes}-${dia}`; // "1989-11-14"
  }


  private onlyDigits(v: any): string {
    return (v ?? '').toString().replace(/\D/g, '');
  }

  consultarCep() {
    this.formCadastrarCliente.patchValue({
      numero:''
    })
    const cep = this.formCep.get('cep')?.value;
    const url = environment.apiViaCep + cep + '/json/';
    var erroCep = "Cep não encontrado";

    this.http.get(url)
      .subscribe({
        next: (endereco: any) => {
          if (endereco?.erro) {
            this.mensagem.set(erroCep);
            this.tipoMensagem.set("danger");
            this.formCadastrarCliente.patchValue({
              rua: '',
              numero: '',
              bairro: '',
              cidade: '',
              estado: '',
              pais: "Brasil"
            });
            // Fecha em 5 segundos (5000 ms)
            setTimeout(() => {
              this.mensagem.set('');
            }, 5000);
            return
          }
          this.formCadastrarCliente.patchValue({
            rua: endereco.logradouro,
            bairro: endereco.bairro,
            cidade: endereco.localidade,
            estado: endereco.uf,
            pais: "Brasil",
          });
        },
        error: (e) => {
          this.mensagem.set(e.error);
        }
      });
  }

  cadastrarCliente() {
    if (this.formCadastrarCliente.invalid) return;

    const raw = this.formCadastrarCliente.getRawValue();

    let whatsapp = this.onlyDigits(raw.whatsapp);

    if (!whatsapp.startsWith('55')) {
      whatsapp = '55' + whatsapp;
    }
    const payload = {
      nome: raw.nome,
      cpf: this.onlyDigits(raw.cpf), // idem para CPF
      dataNasc: this.formatDateBRtoISO(raw.dataNasc),
      whatsapp, // já convertido para 552199999999
      cep: this.onlyDigits(this.formCep.get('cep')?.value),
      rua: raw.rua,
      numero: String(raw.numero),
      bairro: raw.bairro,
      cidade: raw.cidade,
      estado: raw.estado,
      pais: raw.pais,
      complemento: raw.complemento ?? ''
    };

    this.http.post(environment.apiCasdastrarCliente, payload)
      .subscribe({
        next: (response: any) => {
          this.formCadastrarCliente.reset(),
            this.formCep.reset(),
            this.mensagem.set("Cliente, " + response.nome + ", foi cadastrado."),
            this.tipoMensagem.set("success")
            // Fecha em 5 segundos (5000 ms)
            setTimeout(() => {
              this.mensagem.set('');
            }, 5000);
        },
        error: (e: any) => {
          this.mensagem.set(e.error)
          this.tipoMensagem.set("danger")
          // Fecha em 5 segundos (5000 ms)
            setTimeout(() => {
              this.mensagem.set('');
            }, 5000);
        }
      })
  }
}


