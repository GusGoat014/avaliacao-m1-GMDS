const catalogo = [
    { id: 1, titulo: "Matrix", ano: 1999, nota: 8.7, genero: "Ficção Científica" },
    { id: 2, titulo: "O Poderoso Chefão", ano: 1972, nota: 9.2, genero: "Drama" },
    { id: 3, titulo: "A Origem", ano: 2010, nota: 8.8, genero: "Ficção Científica" },
    { id: 4, titulo: "Interestelar", ano: 2014, nota: 8.6, genero: "Ficção Científica" },
    { id: 5, titulo: "Pulp Fiction", ano: 1994, nota: 8.9, genero: "Crime" },
  ];
 function listarFilmesDeGenero(genero){
     const listarFilmesDeGenero=catalogo.filter(catalogo => catalogo.genero===genero)
     return listarFilmesDeGenero
     
 }


function gerarListaDeTitulos(filmes){
     const gerarListaDeTitulos =filmes.map(filmes => filmes.titulo)
     return gerarListaDeTitulos
     
 }
 
function gerarRelatorioDeFilmes(anoMinimo){
    const gerarRelatorioDeFilmes=catalogo.filter(catalogo => catalogo.ano>=anoMinimo).map(catalogo=> catalogo.titulo)
    return gerarRelatorioDeFilmes
    
}

console.log(listarFilmesDeGenero("Ficção Científica"))
console.log(gerarListaDeTitulos(catalogo))
console.log(gerarRelatorioDeFilmes(2010))