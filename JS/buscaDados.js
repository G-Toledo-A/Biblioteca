//pega o link base da API
const API = "https://openlibrary.org/search.json?";

//pega os dados de livros apartir da api
//item = é o dado pesquisado, complementa URL, ex: "...org/search.json?q=senhor+dos+aneis" apartir do "?" trata-se do "item"
//dado a forma como os filtros funcionam nessa API, só há possibilidade de 1 tem de parametro
export async function getLivroData(item = {}){
    //recebe listas de dados(livros)
    const listaLivros = await fetch(`${API}${item}`);

    //se n receber nada
    if (!listaLivros.ok){
        //joga erro no terminal da página
        throw new Error(console.log("resposta do servidor", listaLivros.status));

        //deve interromper a função
        return;   
    }

    //retorna a lista de dados em formato json
    return listaLivros.json();
};