import perfilHomem06 from "@/assets/products/perfis/perfil-homem-06.webp.asset.json";
import perfilHomem07 from "@/assets/products/perfis/perfil-homem-07.webp.asset.json";
import perfilHomem09 from "@/assets/products/perfis/perfil-homem-09.webp.asset.json";
import perfilHomem08 from "@/assets/products/perfis/perfil-homem-08.webp.asset.json";
import perfilMulher04 from "@/assets/products/perfis/perfil-mulher-04.webp.asset.json";
import perfilMulher01 from "@/assets/products/perfis/perfil-mulher-01.webp.asset.json";
import perfilMulher03 from "@/assets/products/perfis/perfil-mulher-03.webp.asset.json";
import perfilMulher07 from "@/assets/products/perfis/perfil-mulher-07.webp.asset.json";
import perfilMulher06 from "@/assets/products/perfis/perfil-mulher-06.webp.asset.json";
import perfilMulher02 from "@/assets/products/perfis/perfil-mulher-02.webp.asset.json";
import patineteReview01 from "@/assets/products/patinete/patinete-review-01.webp.asset.json";
import patineteReview02 from "@/assets/products/patinete/patinete-review-02.webp.asset.json";
import patineteReview03 from "@/assets/products/patinete/patinete-review-03.webp.asset.json";
import patineteReview07 from "@/assets/products/patinete/patinete-review-07.webp.asset.json";
import patineteReview08 from "@/assets/products/patinete/patinete-review-08.webp.asset.json";
import patineteReview09 from "@/assets/products/patinete/patinete-review-09.webp.asset.json";
import patineteReview11 from "@/assets/products/patinete/patinete-review-11.webp.asset.json";
import patineteReview12 from "@/assets/products/patinete/patinete-review-12.webp.asset.json";
import patineteReview13 from "@/assets/products/patinete/patinete-review-13.webp.asset.json";
import patineteReview14 from "@/assets/products/patinete/patinete-review-14.webp.asset.json";
import patineteReview15 from "@/assets/products/patinete/patinete-review-15.webp.asset.json";
import patineteReview18 from "@/assets/products/patinete/patinete-review-18.webp.asset.json";
import patineteReview21 from "@/assets/products/patinete/patinete-review-21.webp.asset.json";
import patineteReview22 from "@/assets/products/patinete/patinete-review-22.webp.asset.json";
import patineteReview23 from "@/assets/products/patinete/patinete-review-23.webp.asset.json";
import patineteCapa from "@/assets/products/patinete/patinete-capa.webp.asset.json";
import patineteAutonomia from "@/assets/products/patinete/patinete-carrossel-autonomia.webp.asset.json";
import patineteRodagem from "@/assets/products/patinete/patinete-carrossel-rodagem.webp.asset.json";
import patineteDetalhes from "@/assets/products/patinete/patinete-carrossel-detalhes.webp.asset.json";
import patineteRosa from "@/assets/products/patinete/patinete-cor-rosa.webp.asset.json";
import patineteAzul from "@/assets/products/patinete/patinete-cor-azul.webp.asset.json";
import patineteBranca from "@/assets/products/patinete/patinete-cor-branca.webp.asset.json";
import esteiraReview01 from "@/assets/products/esteira/esteira-review-01.webp.asset.json";
import esteiraReview02 from "@/assets/products/esteira/esteira-review-02.webp.asset.json";
import esteiraReview03 from "@/assets/products/esteira/esteira-review-03.webp.asset.json";
import esteiraReview04 from "@/assets/products/esteira/esteira-jonas-foto-01.png.asset.json";
import esteiraReview05 from "@/assets/products/esteira/esteira-review-05.webp.asset.json";
import esteiraCarrossel01 from "@/assets/products/esteira/esteira-carrossel-01.webp.asset.json";
import esteiraCarrossel02 from "@/assets/products/esteira/esteira-carrossel-02.webp.asset.json";
import esteiraCarrossel03 from "@/assets/products/esteira/esteira-carrossel-03.webp.asset.json";
import esteiraCarrossel04 from "@/assets/products/esteira/esteira-carrossel-04.webp.asset.json";
import esteiraCarrossel05 from "@/assets/products/esteira/esteira-carrossel-05.webp.asset.json";
import esteiraCarrossel06 from "@/assets/products/esteira/esteira-carrossel-06.webp.asset.json";
import esteiraCarrossel07 from "@/assets/products/esteira/esteira-carrossel-07.webp.asset.json";
import type { Product } from "./products";

export const referenceProductsPart1: Product[] = [
  {
    "id": "ref-20449",
    "title": "Patinete elétrico dobrável para adultos, pedal tripulado, compras ao ar livre, viagem",
    "shortName": "Patinete elétrico",
    "images": [
      patineteCapa.url,
      patineteAutonomia.url,
      patineteRodagem.url,
      patineteDetalhes.url
    ],
    "price": 77.9,
    "originalPrice": 989.16,
    "discountPercent": 91,
    "couponText": "Cupom de frete grátis · Sem gasto mínimo",
    "bonusText": "Desconto exclusivo",
    "rating": 5.0,
    "ratingCount": 5,
    "soldCount": 456,
    "deliveryDate": "em até 7 dias úteis",
    "shippingFee": 6.9,
    "freeShipping": true,
    "variations": [
      {
        "name": "preta",
        "image": patineteCapa.url,
        "images": [
          patineteCapa.url,
          patineteAutonomia.url,
          patineteRodagem.url,
          patineteDetalhes.url
        ]
      },
      {
        "name": "Rosa",
        "image": patineteRosa.url,
        "images": [
          patineteRosa.url,
          patineteAutonomia.url,
          patineteRodagem.url,
          patineteDetalhes.url
        ]
      },
      {
        "name": "azul",
        "image": patineteAzul.url,
        "images": [
          patineteAzul.url,
          patineteAutonomia.url,
          patineteRodagem.url,
          patineteDetalhes.url
        ]
      },
      {
        "name": "Branca",
        "image": patineteBranca.url,
        "images": [
          patineteBranca.url,
          patineteAutonomia.url,
          patineteRodagem.url,
          patineteDetalhes.url
        ]
      }
    ],
    "offers": [
      {
        "title": "Cupom de frete grátis",
        "description": "Sem gasto mínimo",
        "tone": "mint"
      }
    ],
    "creatorVideos": [],
    "reviewsTotal": 214,
    "reviewsAverage": 4.7,
    "reviewsWithMedia": "5",
    "reviewsBreakdown": [],
    "reviewsOrigin": "Avaliações publicadas na loja de referência",
    "sourceUrl": "https://loja.achadinap.shop/landings/store/achadinhos-na-promo-6/produto.php?produto_id=20449",
    "category": "Esporte e fitness",
    "reviews": [
      {
        "name": "Carlos Henrique",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Comprei para ir ao trabalho e me surpreendi demais. A bicicleta é leve, dobra fácil e a bateria dura muito mais do que eu imaginava. Muito confortável pra andar na cidade",
        "avatar": perfilHomem06.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          patineteReview07.url,
          patineteReview08.url,
          patineteReview09.url
        ]
      },
      {
        "name": "Mariana Souza",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Uso praticamente todos os dias para resolver coisas no centro e fazer compras. Muito prática, econômica e chama bastante atenção por onde passa.",
        "avatar": perfilMulher04.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          patineteReview13.url,
          patineteReview14.url,
          patineteReview15.url
        ]
      },
      {
        "name": "Rafael Almeida",
        "date": "2026-10-09 18:42:35",
        "stars": 5,
        "text": "Utilizo para trabalhar e lazer a bateria dura bastante só carrego 1 vez na semana. Vim opinar após 1 mês de uso e não houve nenhuma falha comprem sem medo. Não passa de 25km em linha reta mas caso queira desbloquear elevai até 32km em linha reta sobe ladeira mas não são todas e a velocidade reduzida, aplicativo do patinete horrível não tem em português mas a assistência dar suporte pelo whatsapp perfeitamente.",
        "avatar": perfilHomem07.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          patineteReview01.url,
          patineteReview02.url,
          patineteReview03.url
        ]
      },
      {
        "name": "Diego Martins",
        "date": "2026-09-27 10:15:02",
        "stars": 5,
        "text": "Valeu muito a pena o investimento. Muito prático de usar. Levo no porta malas do carro e quando estaciono, faço meus corres com ele.",
        "avatar": perfilHomem09.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          patineteReview11.url,
          patineteReview12.url,
          patineteReview18.url
        ]
      },
      {
        "name": "Patrícia Lima",
        "date": "2026-09-18 20:31:47",
        "stars": 5,
        "text": "O produto é exatamente igual ao anúncio, comprei como presente de aniversário para o meu marido, era algo que ele desejava muito. E ele amou.",
        "avatar": perfilMulher01.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          patineteReview21.url,
          patineteReview22.url,
          patineteReview23.url
        ]
      }
    ],
    "store": {
      "name": "Achadinhos da Thay",
      "storeReviews": "",
      "soldCount": "8829",
      "responseRate": "94%",
      "onTimeRate": "95%",
      "avatarColor": "var(--brand)"
    },
    "moreFromStore": [],
    "description": [
      "Patinete elétrico dobrável para adultos, pedal tripulado, compras ao ar livre, viagem."
    ],
    "specs": [],
    "differentials": [],
    "warranty": [],
    "recommendations": []
  },
  {
    "id": "ref-20455",
    "title": "Esteira Elétrica Ergométrica Ginástica Corrida Dobrável",
    "shortName": "Esteira elétrica",
    "images": [
      esteiraCarrossel01.url,
      esteiraCarrossel02.url,
      esteiraCarrossel03.url,
      esteiraCarrossel04.url,
      esteiraCarrossel05.url,
      esteiraCarrossel06.url,
      esteiraCarrossel07.url
    ],
    "price": 83.9,
    "originalPrice": 625.0,
    "discountPercent": 86,
    "couponText": "Cupom de frete grátis · Sem gasto mínimo",
    "bonusText": "Desconto exclusivo",
    "rating": 5.0,
    "ratingCount": 5,
    "soldCount": 4123,
    "deliveryDate": "em até 7 dias úteis",
    "shippingFee": 6.9,
    "freeShipping": true,
    "variations": [
      {
        "name": "120V",
        "image": esteiraCarrossel01.url,
        "images": [
          esteiraCarrossel01.url,
          esteiraCarrossel02.url,
          esteiraCarrossel03.url,
          esteiraCarrossel04.url,
          esteiraCarrossel05.url,
          esteiraCarrossel06.url,
          esteiraCarrossel07.url
        ]
      },
      {
        "name": "220V",
        "image": esteiraCarrossel01.url,
        "images": [
          esteiraCarrossel01.url,
          esteiraCarrossel02.url,
          esteiraCarrossel03.url,
          esteiraCarrossel04.url,
          esteiraCarrossel05.url,
          esteiraCarrossel06.url,
          esteiraCarrossel07.url
        ]
      }
    ],
    "offers": [
      {
        "title": "Cupom de frete grátis",
        "description": "Sem gasto mínimo",
        "tone": "mint"
      }
    ],
    "creatorVideos": [],
    "reviewsTotal": 231,
    "reviewsAverage": 4.7,
    "reviewsWithMedia": "4",
    "reviewsBreakdown": [],
    "reviewsOrigin": "Avaliações publicadas na loja de referência",
    "sourceUrl": "https://loja.achadinap.shop/landings/store/achadinhos-na-promo-6/produto.php?produto_id=20455",
    "category": "Esporte e fitness",
    "reviews": [
      {
        "name": "Leticia Ferreira",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Vale o preço ela e bem compacta facilmente de manusear, da pra guardar em baixo da cama. muito bom e recomendos",
        "avatar": perfilMulher03.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          esteiraReview01.url
        ]
      },
      {
        "name": "Mariana Queiroz",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Ótimo produto, boa qualidade 👏🏼.\r\nChego dentro do prazo.",
        "avatar": perfilMulher07.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          esteiraReview02.url
        ]
      },
      {
        "name": "Gabi silva",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Meu marido amou, todo dia ele caminha quando acorda",
        "avatar": perfilMulher06.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          esteiraReview03.url
        ]
      },
      {
        "name": "Jonas will",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Já testei 30 minutos de estreia , ela é silenciosa tem o painel marca distância minutos e calorias, muito bom para quem mora em apartamento nao ocupa tanto espaço.",
        "avatar": perfilHomem08.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": [
          esteiraReview04.url,
          esteiraReview05.url
        ]
      },
      {
        "name": "Roberta Miranda",
        "date": "2026-10-14 23:07:11",
        "stars": 5,
        "text": "Produto bom, fácil de montar e pratico.",
        "avatar": perfilMulher02.url,
        "avatarColor": "var(--muted-foreground)",
        "photos": []
      }
    ],
    "store": {
      "name": "Achadinhos da Thay",
      "storeReviews": "",
      "soldCount": "8829",
      "responseRate": "94%",
      "onTimeRate": "95%",
      "avatarColor": "var(--brand)"
    },
    "moreFromStore": [],
    "description": [
      "Os pedidos serão faturados no momento do envio! Visite nossa loja TOYACORP. Temos depósito próprio no Brasil e enviamos pelo Mercado Livre, produtos podem chegar até você em 1-2 dias, Você pode ver a data aproximada de entrega na imagem do caminhão abaixo do preço no canto superior direito. A data estimada de entrega é calculada diretamente pelo Mercado Livre. Aguardando sua compra.",
      "A Esteira Ergométrica HEROI TY068 e a escolha perfeita para quem deseja manter a forma sem sair de casa. Com design compacto e dobrável, ela se adapta facilmente a ambientes com espaço limitado, proporcionando praticidade no armazenamento.",
      "Características Principais:",
      "Motor Elétrico de 1,25 HP: Garante desempenho estável e silencioso durante os exercícios.",
      "Velocidade Máxima de 10 km/h: Ideal para caminhadas e corridas leves.",
      "Capacidade de Peso: Suporta usuários de até 120 kg.",
      "Sistema de Amortecimento: Reduz o impacto nas articulações, proporcionando maior conforto durante o uso.",
      "Design Dobrável com Rodas: Facilita o transporte e o armazenamento, ideal para residências com espaço reduzido.",
      "Voltagem: 127V e 220V",
      "Benefícios:",
      "Praticidade: Treine no conforto da sua casa, sem depender de academias.",
      "Economia de Espaço: Design dobrável que facilita o armazenamento.",
      "Monitoramento Eficiente: Painel digital que auxilia no acompanhamento dos treinos.",
      "Conforto e Segurança: Sistema de amortecimento que protege as articulações.",
      "A Esteira HEROI TY068 é ideal para quem busca uma opção acessível e eficiente para manter a saúde e o condicionamento físico em dia. Com avaliações positivas destacando seu ótimo custo-benefício e funcionamento silencioso, é uma excelente escolha para iniciantes e usuários intermediários."
    ],
    "specs": [],
    "differentials": [],
    "warranty": [],
    "recommendations": []
  },
];
