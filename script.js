document.addEventListener('DOMContentLoaded', () => {
    const livros = [
        {
            titulo: "Carta de Esperança Garcia",
            autor: "Esperança Garcia",
            descricao: "O icônico documento de resistência da primeira advogada do Piauí. Clique abaixo para ler o artigo completo.",
            imagem: "esperanca.jpg.jpeg",
            link: "ArtigoElioferreira1cartaesperancagarcia.pdf" // O seu PDF local
        },
        {
            titulo: "América Negra",
            autor: "Élio Ferreira",
            descricao: "Obra fundamental sobre a identidade afro-piauiense em destaque no cenário nacional.",
            imagem: "america.jpg.jpeg",
            link: "https://repositorio.ufpi.br/" 
        },
        {
            titulo: "O Mundo se Despedaça",
            autor: "Chinua Achebe",
            descricao: "O maior clássico da literatura africana moderna, narrando o impacto do colonialismo.",
            imagem: "mundo.jpg.jpeg",
            link: "https://www.google.com.br/books"
        }
    ];

    const container = document.getElementById('grid-livros');
    if (container) {
        container.innerHTML = "";
        livros.forEach(livro => {
            const card = document.createElement('div');
            card.className = "bg-white rounded-2xl shadow-xl overflow-hidden border border-stone-200 transition-all hover:-translate-y-2 flex flex-col";
            card.innerHTML = `
                <div class="h-80 overflow-hidden bg-stone-100">
                    <img src="${livro.imagem}" alt="${livro.titulo}" class="w-full h-full object-cover">
                </div>
                <div class="p-6 flex-grow flex flex-col justify-between">
                    <div>
                        <p class="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">Destaque</p>
                        <h3 class="text-xl font-bold text-stone-900 mb-1 leading-tight">${livro.titulo}</h3>
                        <p class="text-stone-500 font-semibold text-sm mb-4">${livro.autor}</p>
                        <p class="text-stone-600 text-sm mb-6 line-clamp-3">${livro.descricao}</p>
                    </div>
                    <a href="${livro.link}" target="_blank" class="w-full block text-center bg-[#1c1917] text-white py-3 rounded-xl hover:bg-[#d4af37] font-bold transition-colors">Acessar Obra</a>
                </div>
            `;
            container.appendChild(card);
        });
    }
});