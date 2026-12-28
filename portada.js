// Portada del sitio: idioma (inglés en el HTML; español y portugués aquí) y capturas del idioma elegido.
(function () {
  var TEXTOS = {
    es: {
      titulo: 'Mosaic Isles — Puzzle de bloques con 300 niveles, torneos diarios y fiestas',
      saltar: 'Ir al contenido',
      navGuia: 'Guía del juego',
      h1: 'Encaja las teselas. Libera las islas.',
      bajada: 'Un puzzle de bloques relajado con todo un mundo detrás: 300 niveles de aventura, un torneo nuevo cada día, ligas semanales y 13 fiestas al año. Sin anuncios. Sin registro.',
      jugar: 'Jugar en el navegador',
      como: 'Cómo se juega',
      notaPlat: 'Gratis en la web, sin instalar nada. Android y Steam llegan pronto.',
      distintoCeja: 'Lo que lo hace distinto',
      distintoT: 'Fácil de empezar. Con fondo para quedarse.',
      d1t: 'Una reserva',
      d1x: 'Guarda una pieza para después y úsala cuando más te convenga.',
      d2t: 'Combos que perdonan',
      d2x: 'La racha aguanta dos jugadas sin limpiar: una pieza incómoda no arruina una buena seguidilla.',
      d3t: 'Cohetes y prismas',
      d3x: 'Limpia 2 o 3 líneas de una vez y queda una tesela especial. Barre el tablero y se encadena con otras.',
      f1c: 'Aventura',
      f1t: '300 niveles en 20 islas',
      f1x: 'Ayuda a Tesi, una zorra mosaiquista, a liberar las islas de la banda de Tormenta. Cada isla suma algo propio: hielo, tableros con forma, bombas, candados, musgo y cintas transportadoras.',
      f1y: 'Los niveles difíciles traen un élite y cada isla termina con un jefe. Marcan dónde cae su próximo golpe, y puedes esquivarlo.',
      f2c: 'Competir',
      f2t: 'Un torneo nuevo cada día',
      f2x: 'Un tablero igual para todos, dos modificadores que cambian a diario y tres intentos para subir en una tabla de 50 jugadores. Todo lo que juegas da copas para las ligas semanales, de Bronce a Maestro.',
      f2y: 'Con amigos: regalos, retos de 1 minuto en la Arena y dúos cooperativos en los que dos tableros suman para abrir cofres.',
      f3c: 'Fiestas',
      f3t: '13 fiestas al año',
      f3x: 'De Año Nuevo a Navidad, cada fiesta trae tres minijuegos propios, un ranking, un jefe y premios exclusivos.',
      f3y: 'Y cuando terminas la Aventura, la Isla de la semana suma 15 niveles nuevos cada lunes.',
      f4c: 'Coleccionar',
      f4t: 'Un tablero a tu manera',
      f4x: '39 temas visuales, 27 de ellos animados. Gorros y disfraces para Tesi, efectos de línea y un perfil con avatares, fondos y marcos.',
      f4y: 'Reconstruye un edificio en cada isla con las estrellas de la Aventura: cada uno abre o mejora una parte del juego.',
      justoCeja: 'El trato',
      justoT: 'Sin anuncios, y justo con tu tiempo',
      justoX: 'Mosaic Isles no muestra anuncios ni vende cofres al azar. Todo el juego se puede completar sin pagar: las compras son opcionales.',
      j1t: 'Sin anuncios',
      j1x: 'Ninguno. Tampoco «opcionales».',
      j2t: 'Sin registro',
      j2x: 'Tu progreso se guarda en la nube sin correo ni contraseña.',
      j3t: 'Funciona sin conexión',
      j3x: 'Sigue jugando aunque no tengas internet.',
      j4t: 'Con un dedo',
      j4x: 'Solo arrastrar y soltar. Una práctica de 3 pasos con Tesi enseña el resto.',
      j5t: '14 idiomas',
      j5x: 'Del español y el inglés al japonés y el coreano.',
      j6t: 'Sin vidas',
      j6x: 'Juega todo lo que quieras, cuando quieras.',
      dondeCeja: 'Dónde jugar',
      dondeT: 'Elige tu pantalla',
      p1t: 'Navegador',
      p1x: 'Una demo gratuita en el teléfono o en la computadora. Sin instalar nada.',
      p1b: 'Jugar ahora',
      p2x: 'Gratis, con compras opcionales, en Google Play.',
      p3t: 'Windows y Linux',
      p3x: 'Una edición de pago sin compras dentro del juego, en Steam y en itch.io.',
      pronto: 'Próximamente',
      cierreT: 'Tesi te espera en la primera isla',
      cierreX: 'Tres pasos de práctica y ya estás jugando.',
      pieFaq: 'Preguntas frecuentes',
      piePriv: 'Política de privacidad',
      pieTerm: 'Términos de uso',
      pieContacto: 'Contacto',
      altInicio: 'Pantalla de inicio de Mosaic Isles',
      altMapa: 'El mapa de la aventura',
      altJefe: 'Aparece un élite de la banda',
      altTorneo: 'El torneo del día',
      altLiga: 'La liga semanal',
      altFiestas: 'La pantalla de fiestas',
      altSinfin: 'Un jefe de fiesta',
      altTemas: 'La tienda de temas',
      altNeon: 'El tema Neón',
    },
    pt: {
      titulo: 'Mosaic Isles — Quebra-cabeça de blocos com 300 níveis, torneios diários e festas',
      saltar: 'Ir para o conteúdo',
      navGuia: 'Guia do jogo',
      h1: 'Encaixe os azulejos. Liberte as ilhas.',
      bajada: 'Um quebra-cabeça de blocos relaxante com um mundo inteiro por trás: 300 níveis de aventura, um torneio novo todo dia, ligas semanais e 13 festas por ano. Sem anúncios. Sem cadastro.',
      jugar: 'Jogar no navegador',
      como: 'Como jogar',
      notaPlat: 'Grátis na web, sem instalar nada. Android e Steam chegam em breve.',
      distintoCeja: 'O que o torna diferente',
      distintoT: 'Fácil de começar. Com profundidade para ficar.',
      d1t: 'Uma reserva',
      d1x: 'Guarde uma peça para depois e use quando for melhor para você.',
      d2t: 'Combos que perdoam',
      d2x: 'A sequência aguenta duas jogadas sem limpar: uma peça incômoda não estraga uma boa série.',
      d3t: 'Foguetes e prismas',
      d3x: 'Limpe 2 ou 3 linhas de uma vez e fica um azulejo especial. Ele varre o tabuleiro e se encadeia com outros.',
      f1c: 'Aventura',
      f1t: '300 níveis em 20 ilhas',
      f1x: 'Ajude Tesi, uma raposa mosaicista, a libertar as ilhas do bando de Tormenta. Cada ilha traz algo próprio: gelo, tabuleiros com forma, bombas, cadeados, musgo e esteiras rolantes.',
      f1y: 'Os níveis difíceis trazem um elite e cada ilha termina com um chefe. Eles marcam onde cai o próximo golpe, e você pode esquivar.',
      f2c: 'Competir',
      f2t: 'Um torneio novo todo dia',
      f2x: 'Um tabuleiro igual para todos, dois modificadores que mudam diariamente e três tentativas para subir numa tabela de 50 jogadores. Tudo o que você joga dá troféus para as ligas semanais, de Bronze a Mestre.',
      f2y: 'Com amigos: presentes, desafios de 1 minuto na Arena e duplas cooperativas em que dois tabuleiros se somam para abrir baús.',
      f3c: 'Festas',
      f3t: '13 festas por ano',
      f3x: 'Do Ano Novo ao Natal, cada festa traz três minijogos próprios, um ranking, um chefe e prêmios exclusivos.',
      f3y: 'E, depois de terminar a Aventura, a Ilha da semana traz 15 níveis novos toda segunda-feira.',
      f4c: 'Colecionar',
      f4t: 'Um tabuleiro do seu jeito',
      f4x: '39 temas visuais, 27 deles animados. Chapéus e fantasias para Tesi, efeitos de linha e um perfil com avatares, fundos e molduras.',
      f4y: 'Reconstrua um edifício em cada ilha com as estrelas da Aventura: cada um abre ou melhora uma parte do jogo.',
      justoCeja: 'O combinado',
      justoT: 'Sem anúncios, e justo com o seu tempo',
      justoX: 'Mosaic Isles não mostra anúncios nem vende baús aleatórios. Dá para completar o jogo inteiro sem pagar: as compras são opcionais.',
      j1t: 'Sem anúncios',
      j1x: 'Nenhum. Nem «opcionais».',
      j2t: 'Sem cadastro',
      j2x: 'Seu progresso é salvo na nuvem sem e-mail nem senha.',
      j3t: 'Funciona offline',
      j3x: 'Continue jogando mesmo sem internet.',
      j4t: 'Com um dedo',
      j4x: 'É só arrastar e soltar. Um treino de 3 passos com Tesi ensina o resto.',
      j5t: '14 idiomas',
      j5x: 'Do português e do inglês ao japonês e ao coreano.',
      j6t: 'Sem vidas',
      j6x: 'Jogue o quanto quiser, quando quiser.',
      dondeCeja: 'Onde jogar',
      dondeT: 'Escolha a sua tela',
      p1t: 'Navegador',
      p1x: 'Uma demo gratuita no celular ou no computador. Sem instalar nada.',
      p1b: 'Jogar agora',
      p2x: 'Grátis, com compras opcionais, no Google Play.',
      p3t: 'Windows e Linux',
      p3x: 'Uma edição paga sem compras dentro do jogo, no Steam e no itch.io.',
      pronto: 'Em breve',
      cierreT: 'Tesi espera você na primeira ilha',
      cierreX: 'Três passos de treino e você já está jogando.',
      pieFaq: 'Perguntas frequentes',
      piePriv: 'Política de privacidade',
      pieTerm: 'Termos de uso',
      pieContacto: 'Contato',
      altInicio: 'Tela inicial de Mosaic Isles',
      altMapa: 'O mapa da aventura',
      altJefe: 'Aparece um elite do bando',
      altTorneo: 'O torneio do dia',
      altLiga: 'A liga semanal',
      altFiestas: 'A tela de festas',
      altSinfin: 'Um chefe de festa',
      altTemas: 'A loja de temas',
      altNeon: 'O tema Neon',
    },
  };
  var IDIOMAS = ['en', 'es', 'pt'];
  var CLAVE = 'portada-idioma';

  // El inglés es el texto del propio HTML: se guarda la primera vez para poder volver a él.
  var ingles = { titulo: document.title };
  document.querySelectorAll('[data-t]').forEach(function (e) { ingles[e.dataset.t] = e.textContent; });
  document.querySelectorAll('[data-alt]').forEach(function (e) { ingles[e.dataset.alt] = e.alt; });
  TEXTOS.en = ingles;

  function elegido() {
    var q = new URLSearchParams(location.search).get('lang');
    var guardado = null;
    try { guardado = localStorage.getItem(CLAVE); } catch (e) { /* sin almacenamiento */ }
    var deNavegador = (navigator.languages || [navigator.language || 'en']).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    var candidatos = [q, guardado].concat(deNavegador);
    for (var i = 0; i < candidatos.length; i++) if (IDIOMAS.indexOf(candidatos[i]) >= 0) return candidatos[i];
    return 'en';
  }

  function poner(idioma) {
    var t = TEXTOS[idioma];
    document.documentElement.lang = idioma;
    document.title = t.titulo;
    document.querySelectorAll('[data-t]').forEach(function (e) { if (t[e.dataset.t]) e.textContent = t[e.dataset.t]; });
    document.querySelectorAll('[data-alt]').forEach(function (e) { if (t[e.dataset.alt]) e.alt = t[e.dataset.alt]; });
    // Capturas del juego en ese idioma.
    document.querySelectorAll('img[data-c]').forEach(function (e) { e.src = 'img/' + idioma + '/' + e.dataset.c + '.webp'; });
    // La guía existe en español y en inglés.
    var guia = idioma === 'es' ? 'wiki/' : 'wiki/en/';
    document.querySelectorAll('a[data-wiki]').forEach(function (e) { e.href = guia + e.dataset.wiki; });
    document.querySelectorAll('[data-idioma]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.idioma === idioma)); });
  }

  document.querySelectorAll('[data-idioma]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem(CLAVE, b.dataset.idioma); } catch (e) { /* sin almacenamiento */ }
      poner(b.dataset.idioma);
    });
  });
  poner(elegido());
})();
