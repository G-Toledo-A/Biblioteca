import { getLivroData } from "./buscaDados.js";

//quando a página carrega
document.addEventListener("DOMContentLoaded",async function(){
    //pega a area em que os dados apareceram
    const conteudo = document.getElementById("prateleira");

    //tenta
    try{
        //usar da função, pegar os dados da api
        //ele manda um parametro básico pois a API n funciona sem parametros de busca
        let dados = await getLivroData('q=subject=fantasy&sort=random');

        //para cada dado pego
        //pega um máximo de 12 itens a principio
        const livros = dados.docs.slice(0,12).map(livro =>

            //exibe certas informações no terminal
            /*
            console.log(
                "titulo:", livro.title, "\n",
                "sub-titulo:", livro.subtitle, "\n",
                "nome do autor:", livro.author_name, "\n"
            )
            */
            
            `
            <div class="col">
                <!-- card 1-->
                <div class="card">
                    <img src="https://covers.openlibrary.org/b/id/${livro.cover_i}.jpg" class="card-img-top" alt="${livro.title}">
                        <h5 class="card-title">${livro.title}</h5>
                        <p class="card-text">${livro.subtitle}</p>
                        <p class="card-text">${livro.author_name}</p>
                    </div>
                </div>
            </div>
            `
        ).join('');

        conteudo.innerHTML = 
        `
        <div class="row row-cols-2 row-cols-md-6 row-cols-lg-12 g-2">
            ${livros}
        </div>
        `;
    }
    catch(erro){
        console.log("Não foi possível pegar os dados: ",erro);
    };
})

//pega a area que as imagens ficam


//pega o id da barra de pesquisa
const bPesquisa = document.getElementById("barraPesquisa");

//ao ser digitado
/*
bPesquisa = addEventListener("input",function(){
    //pega o que estiver dentro da barra e compara
});
*/