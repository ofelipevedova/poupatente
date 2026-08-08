'use strict';

/*
 * Conteúdo compartilhado pelas páginas internas. A home já traz as duas
 * versões no HTML; nas demais páginas a tradução é aplicada a partir do
 * conteúdo original, mantendo o mesmo markup e as animações da página.
 */
const poupatenteTranslations = {
  'Quem somos': 'About us',
  'Somos o suporte de inovações': 'We support innovations',
  'que mudam o mundo...': 'that change the world...',
  'Somos o suporte de inovações\nque mudam o mundo...': 'We support innovations\nthat change the world...',
  'A Poupatente é uma agência especializada em patentear propriedade intelectual, com 25 anos de atuação no Brasil. Ajudamos inventores independentes, startups, indústrias já consolidadas e empresas estrangeiras a transformar inovação em direito reconhecido.': 'Poupatente is an intellectual property agency with 25 years of experience in Brazil. We help independent inventors, startups, established industries, and foreign companies turn innovation into recognised rights.',
  'O que guia o nosso trabalho': 'What guides our work',
  'Rigor técnico': 'Technical rigour',
  'Não nos contentamos com a primeira resposta. Aprofundamos cada busca de anterioridade e questionamos exigências do INPI sempre que isso favorece o cliente.': 'We do not settle for the first answer. We deepen every prior-art search and challenge INPI requirements whenever that benefits the client.',
  'Atendimento a dois públicos': 'Serving two audiences',
  'Falamos a língua do inventor brasileiro e a língua da empresa estrangeira que chega ao Brasil, com o mesmo padrão técnico para os dois.': 'We speak the language of Brazilian inventors and of foreign companies arriving in Brazil, with the same technical standard for both.',
  'Escuta antes da estratégia': 'Listening before strategy',
  'Entendemos o negócio antes de definir o que e como proteger. Cada estratégia de proteção nasce de uma conversa, não de um modelo pronto.': 'We understand the business before defining what and how to protect. Every protection strategy starts with a conversation, not a ready-made template.',
  'Por que a Poupatente?': 'Why Poupatente?',
  'Agência de patentes especializada. Simplificamos o complexo sem perder o rigor técnico, com suporte ponta a ponta em cada fase do ciclo de vida da patente, do início ao fim.': 'A specialist patent agency. We simplify complexity without losing technical rigour, providing end-to-end support throughout every stage of a patent’s life cycle.',
  'anos de trajetória em propriedade intelectual.': 'years of experience in intellectual property.',
  'Agente da propriedade industrial registrado': 'Registered industrial property agent',
  'Equipe com formação técnica e jurídica.': 'A team with technical and legal training.',
  'pedidos depositados no Brasil e no exterior.': 'applications filed in Brazil and abroad.',
  'Experiência em fase nacional de PCT e nos sistemas de Haia e Madri.': 'Experience with PCT national phase entries and the Hague and Madrid systems.',
  'Honorários transparentes, combinados antes de cada etapa.': 'Transparent fees, agreed before each stage.',
  'Fundador': 'Founder',
  'Conheça o fundador': 'Meet the founder',
  'Com 25 anos dedicados à propriedade intelectual, Marcelo lidera a Poupatente com a mesma pergunta que guia cada projeto da agência: o que essa inovação realmente precisa para virar um direito protegido? Essa pergunta orienta cada busca de anterioridade, cada estratégia de depósito e cada decisão da equipe.': 'With 25 years dedicated to intellectual property, Marcelo leads Poupatente with the same question that guides every agency project: what does this innovation truly need to become a protected right? That question informs every prior-art search, filing strategy, and team decision.',
  'Pronto para proteger a sua inovação?': 'Ready to protect your innovation?',
  'Comece com uma avaliação inicial gratuita. Sem compromisso.': 'Start with a free initial assessment. No commitment required.',
  'Nosso alcance é global.': 'Our reach is global.',
  'Nossa casa é São Paulo.': 'Our home is São Paulo.',
  'Colaboração e crescimento, vamos nos conectar?': 'Collaboration and growth—let’s connect?',
  'Nome': 'First name',
  'Sobrenome': 'Last name',
  'Assunto': 'Subject',
  'Enviar': 'Send',
  'Mensagem enviada com sucesso!': 'Message sent successfully!',
  'Primeiro nome': 'First name',
  'Conte nos sobre o que precisa...': 'Tell us what you need...',
  'Por favor, insira um email válido.': 'Please enter a valid email address.',
  'Este campo é obrigatório.': 'This field is required.',
  'Patentes de Invenção': 'Invention Patents',
  'Transforme sua solução técnica': 'Turn your technical solution',
  'em direito exclusivo.': 'into an exclusive right.',
  'Transforme sua solução técnica\nem direito exclusivo.': 'Turn your technical solution\ninto an exclusive right.',
  'Se você desenvolveu um produto, processo ou tecnologia que resolve um problema técnico de forma nova, uma Patente de Invenção pode protegê-lo por até 20 anos no Brasil.': 'If you have developed a product, process, or technology that solves a technical problem in a new way, an Invention Patent can protect it in Brazil for up to 20 years.',
  'Falar com um especialista': 'Talk to a specialist',
  'Ver como funciona': 'See how it works',
  'O que é uma Patente de Invenção.': 'What is an Invention Patent?',
  'É o direito de exclusividade sobre uma solução técnica nova, válido por até 20 anos a partir da data de depósito no INPI. Protege tanto produtos (compostos, dispositivos, aparelhos) quanto processos (métodos, formas de fabricação). Na prática: enquanto a patente estiver vigente, ninguém mais pode fabricar, usar ou vender essa solução sem sua autorização.': 'It is an exclusive right over a new technical solution, valid for up to 20 years from the filing date with INPI. It protects both products (compounds, devices, equipment) and processes (methods and manufacturing techniques). In practice, while the patent is in force, no one else may make, use, or sell that solution without your authorisation.',
  'Proteção para a forma que diferencia o seu produto.': 'Protection for the form that sets your product apart.',
  'Patentes de desenho industrial.': 'Industrial design patents.',
  'O registro de desenho industrial protege a aparência ornamental do seu produto: a forma, o padrão ou a combinação de ambos que o tornam reconhecível no mercado. Cuidamos de todo o processo junto ao INPI,\ndo depósito à concessão.': 'Industrial design registration protects your product’s ornamental appearance: its shape, pattern, or combination of both that makes it recognisable in the market. We handle the entire process with INPI,\nfrom filing to grant.',
  'Orientação técnica, linguagem simples e\nacompanhamento de ponta a ponta.': 'Technical guidance, plain language, and\nend-to-end support.',
  'Registro de marcas': 'Trademark registration',
  'Sua marca merece': 'Your trademark deserves',
  'ser reconhecida como sua.': 'to be recognised as yours.',
  'Sua marca merece\nser reconhecida como sua.': 'Your trademark deserves\nto be recognised as yours.',
  'Marca é o sinal que diferencia o seu negócio no mercado. O registro no INPI transforma esse reconhecimento em um direito de uso exclusivo no Brasil.': 'A trademark is the sign that distinguishes your business in the market. Registration with INPI turns that recognition into an exclusive right of use in Brazil.',
  'Ter um CNPJ não significa ter a marca protegida.': 'Having a company registration number does not mean your trademark is protected.',
  'Solicitar avaliação': 'Request an assessment',
  'Solicitar avaliação inicial': 'Request an initial assessment',
  'Falar pelo WhatsApp': 'Talk on WhatsApp',
  'Voltar ao topo': 'Back to top',
  'Somos uma agência de patentes especializada, com 25 anos de trajetória. Procuramos simplificar o complexo sem perder rigor técnico, oferecendo suporte ponta a ponta para cada fase do ciclo da vida da patente do início ao fim.': 'We are a specialist patent agency with 25 years of experience. We simplify complexity without losing technical rigour, providing end-to-end support throughout every stage of a patent’s life cycle.',
  'Fale com a Poupatente': 'Talk to Poupatente',
  'Contato': 'Contact',
  'Abrir no mapa': 'Open in Maps',
  'Menu': 'Menu',
  'Nós': 'About us',
  'Patente de invenção': 'Invention patent',
  'Patente de desenho': 'Design patent',
  'Marcas': 'Trademarks',
  'Soluções': 'Solutions',
  'Invenção': 'Invention',
  'Modelo de utilidade': 'Utility model',
  'Desenho industrial': 'Industrial design',
  'Proteção internacional PTC': 'International PCT protection',
  'Registro de Marca': 'Trademark registration',
  'Todos os direitos reservados.': 'All rights reserved.'
};

const poupatenteOriginalText = new WeakMap();
const poupatenteOriginalAttributes = new WeakMap();

function poupatenteTranslationKey(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function poupatentePreserveWhitespace(original, translated) {
  const prefix = original.match(/^\s*/)[0];
  const suffix = original.match(/\s*$/)[0];
  return `${prefix}${translated}${suffix}`;
}

function applyPoupatenteTranslations(lang) {
  const isEnglish = lang === 'en';
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      return parent && !parent.closest('script, style, .lang-pt, .lang-en')
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    }
  });

  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    if (!poupatenteOriginalText.has(node)) poupatenteOriginalText.set(node, node.nodeValue);
    const original = poupatenteOriginalText.get(node);
    const translated = poupatenteTranslations[poupatenteTranslationKey(original)];
    node.nodeValue = isEnglish && translated
      ? poupatentePreserveWhitespace(original, translated)
      : original;
  });

  document.querySelectorAll('[placeholder], [title], [aria-label], [alt]').forEach((element) => {
    if (!poupatenteOriginalAttributes.has(element)) {
      poupatenteOriginalAttributes.set(element, Array.from(element.attributes)
        .filter((attribute) => ['placeholder', 'title', 'aria-label', 'alt'].includes(attribute.name))
        .map((attribute) => [attribute.name, attribute.value]));
    }

    poupatenteOriginalAttributes.get(element).forEach(([name, original]) => {
      const translated = poupatenteTranslations[poupatenteTranslationKey(original)];
      element.setAttribute(name, isEnglish && translated ? translated : original);
    });
  });

  document.title = isEnglish
    ? document.title.replace('Contato', 'Contact').replace('Sobre nós', 'About us').replace('Patentes de Invenção', 'Invention Patents').replace('Patentes de Desenho', 'Industrial Design Patents').replace('Registro de Marcas', 'Trademark Registration')
    : document.title.replace('Contact', 'Contato').replace('About us', 'Sobre nós').replace('Invention Patents', 'Patentes de Invenção').replace('Industrial Design Patents', 'Patentes de Desenho').replace('Trademark Registration', 'Registro de Marcas');
}

window.applyPoupatenteTranslations = applyPoupatenteTranslations;
