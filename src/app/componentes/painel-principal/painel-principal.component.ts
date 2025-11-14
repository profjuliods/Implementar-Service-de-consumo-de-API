import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService } from 'src/app/servicos/produto.service';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.component.html',
  styleUrls: ['./painel-principal.component.css']
})
export class PainelPrincipalComponent {
  produtos: any=[]

  constructor(private produtoService: ProdutoService, private router: Router) {}

  ngOnInit(): void{
    this.listarProdutos()
  }

  listarProdutos(){
    this.produtoService.obterProdutos().subscribe(dados => {
      this.produtos = dados
    })
  }

  editarProduto(id: number){
    this.router.navigate(['editar-produto', id])
  }

  excluirProduto(id: number) {
    if (confirm("Tem certeza que deseja excluir?")){
    this.produtoService.deletarProduto(id).subscribe(()=>{
        alert("Produto excluído")
        this.listarProdutos()
    })
    }
  }
}