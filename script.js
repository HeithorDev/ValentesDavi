// 1. LISTA DE PRODUTOS
// Você pode adicionar, remover ou editar produtos aqui!
const listaDeProdutos = [
    {
        id: 1,
        nome: "Camiseta a tua graça me basta",
        categoria: "Roupas",
        preco: 69.90,
        imagem: "https://img.elo7.com.br/product/zoom/4987A80/kit-4-camisetas-gospel-crista-evangelica-tua-graca-deus-cruz-sorte.jpg",
        link: "#"
    },
    {
        id: 2,
        nome: "Caneca Fé Inabalável",
        categoria: "Canecas",
        preco: 39.90,
        imagem: "https://acdn-us.mitiendanube.com/stores/874/430/products/250-5b88e0f28563b418c217284125502731-1024-1024.jpg",
        link: "#"
    },
    {
        id: 3,
        nome: "Moletom Força e Honra",
        categoria: "Roupas",
        preco: 159.90,
        imagem: "https://cdn.awsli.com.br/230/230538/produto/49697733/2c86418f68.jpg", // Usei a imagem que você já tinha
        link: "#"
    },
    {
        id: 4,
        nome: "Copo Térmico",
        categoria: "Copos",
        preco: 89.90,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_844730-MLB89132890037_082025-F-copo-termico-inox-cristo-fe-em-deus-jesus-cristo-tampa500ml.webp", // Exemplo de um novo produto/imagem
        link: "#"
    }
    // Adicione mais produtos conforme necessário!
];

// 2. FUNÇÃO PARA GERAR O HTML DO CARD
function criarCardProduto(produto) {
    // Formata o preço para o padrão brasileiro (R$ X.XXX,XX)
    const precoFormatado = produto.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Retorna a string HTML do card (usando classes Bootstrap)
    return `
        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="${produto.imagem}" class="card-img-top" alt="${produto.nome}">
                <div class="card-body text-center">
                    <h5 class="card-title">${produto.nome}</h5>
                    <p class="card-text text-danger fw-bold">${precoFormatado}</p>
                    <a href="${produto.link}" class="btn valentes-btn-comprar">Ver Detalhes</a>
                </div>
            </div>
        </div>
    `;
}

// 3. FUNÇÃO PRINCIPAL PARA INSERIR OS PRODUTOS NO DOM
function exibirProdutos() {
    const container = document.getElementById('produtos-container');
    
    // Verifica se o container existe
    if (container) {
        let htmlContent = '';
        
        // Loop através da lista de produtos e gera o HTML de cada card
        listaDeProdutos.forEach(produto => {
            htmlContent += criarCardProduto(produto);
        });

        // Insere todo o HTML gerado dentro do container
        container.innerHTML = htmlContent;
    } else {
        console.error("Elemento 'produtos-container' não encontrado. Verifique o ID no HTML.");
    }
}

// 4. CHAMA A FUNÇÃO AO CARREGAR A PÁGINA
document.addEventListener('DOMContentLoaded', exibirProdutos);