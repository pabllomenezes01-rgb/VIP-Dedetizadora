# VIP Dedetizadora — Landing Page

Site estático (HTML/CSS/JS puro, sem build necessário). Basta abrir `index.html`
em um navegador ou publicar a pasta em qualquer hospedagem estática.

## Estrutura
- `index.html` — marcação e conteúdo das seções.
- `css/styles.css` — identidade visual, layout e animações.
- `js/config.js` — **único arquivo** com telefone, WhatsApp, endereço, redes
  sociais e região de atendimento. Edite aqui, o site inteiro usa esses dados.
- `js/main.js` — renderização dos serviços, FAQ, depoimentos e animações de
  scroll (Intersection Observer).

## Antes de publicar
1. Em `js/config.js`, substitua todos os valores `"<PREENCHER_...>"` pelos
   dados reais da empresa (WhatsApp é obrigatório para os botões funcionarem).
2. Substitua os blocos `.photo-placeholder` por fotografias reais: troque a
   `<div class="photo">...</div>` por `<img src="..." alt="...">` mantendo a
   classe `photo` para preservar o recorte (`object-fit: cover`).
3. Em `js/main.js`, substitua os depoimentos de exemplo (array
   `TESTIMONIAL_PLACEHOLDERS`) por depoimentos reais de clientes quando
   disponíveis.
4. Preencha redes sociais em `js/config.js` (`redesSociais`) para que os
   ícones apareçam no rodapé automaticamente.
