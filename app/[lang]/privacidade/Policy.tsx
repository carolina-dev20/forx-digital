import Link from "next/link";

import s from "@/app/components/scenes/scenes.module.css";
import WhatsAppLink from "@/app/components/WhatsAppLink";
import { localizePath, type Locale } from "@/app/i18n";
import { INSTAGRAM } from "@/app/seo";
import ManageCookiesButton from "./ManageCookiesButton";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Texto da política em português (versão que prevalece). */
function PolicyPt() {
  return (
    <>
      <p className={s.legalUpdated}>Última atualização: 11 de dezembro de 2026</p>

      <h2>1. Quem somos</h2>
      <p>
        A FORX Digital (&ldquo;FORX&rdquo;, &ldquo;nós&rdquo;) é responsável pelo site{" "}
        <strong>www.forxdigital.com.br</strong> e pelas decisões sobre o tratamento dos dados
        pessoais descritos nesta política, nos termos da Lei Geral de Proteção de Dados (Lei nº
        13.709/2018 – LGPD).
      </p>

      <h2>2. Quais dados tratamos e por quê</h2>

      <h3>Dados de navegação e de anúncios (Google Analytics e Google Ads)</h3>
      <p>
        Usamos o Google Analytics para entender como o site é usado (páginas visitadas, tempo de
        visita, tipo de dispositivo e navegador, cidade aproximada, origem do acesso e cliques nos
        botões de WhatsApp) e para medir o resultado dos nossos anúncios no Google Ads. Esses dados
        são usados de forma agregada e não para identificar você.
      </p>
      <p>
        O Google Analytics funciona no &ldquo;modo de consentimento&rdquo; do Google:
      </p>
      <ul>
        <li>
          <strong>Se você aceitar os cookies de análise e publicidade</strong>, o Google pode gravar
          cookies no seu navegador para reconhecer visitas e medir anúncios. Base legal:
          consentimento (art. 7º, I, da LGPD).
        </li>
        <li>
          <strong>Se você recusar (ou ainda não tiver escolhido)</strong>, nenhum cookie de análise ou
          de publicidade é gravado. O Google recebe apenas sinais básicos, sem cookies e sem
          identificadores de publicidade (por exemplo, que uma página foi aberta ou um botão foi
          clicado), usados para estatísticas agregadas. Base legal: legítimo interesse (art. 7º, IX,
          da LGPD), para medir o funcionamento do site e dos anúncios.
        </li>
      </ul>

      <h3>Pixel da Meta, Google Ads e Microsoft Clarity</h3>
      <p>
        <strong>Somente se você aceitar os cookies de análise e publicidade</strong>, também usamos:
      </p>
      <ul>
        <li>
          <strong>Pixel da Meta</strong> (Facebook e Instagram): para saber quais anúncios trouxeram
          visitas e contatos e para mostrar anúncios a quem já visitou o site;
        </li>
        <li>
          <strong>Google Ads</strong>: para medir quais anúncios do Google geraram contatos;
        </li>
        <li>
          <strong>Microsoft Clarity</strong>: para ver, de forma agregada, como as páginas são usadas
          (cliques, rolagem e mapas de calor), sem registrar o que você digita nos formulários.
        </li>
      </ul>
      <p>
        Também registramos a origem da sua visita (por exemplo, o anúncio ou a campanha pela qual você
        chegou) para entender quais canais trazem contatos. Base legal: consentimento (art. 7º, I, da
        LGPD) para as três ferramentas acima. Se você recusar, nenhuma delas é carregada.
      </p>

      <h3>Sua escolha sobre cookies</h3>
      <p>
        Guardamos no seu próprio navegador a escolha feita no aviso de cookies (aceitar ou recusar),
        para não perguntar de novo a cada visita. Essa informação não é enviada para nós.
      </p>
      <p>
        <strong>Base legal:</strong> necessário para cumprir a sua escolha e para o funcionamento do
        site (legítimo interesse, art. 7º, IX).
      </p>

      <h3>Formulário de contato e WhatsApp</h3>
      <p>
        Quando você envia o formulário de contato, guardamos o seu nome, o seu WhatsApp, o tipo do seu
        negócio, o seu Instagram (se informado), o botão ou a página de onde você veio e a origem da
        visita (por exemplo, o anúncio ou a campanha). Em seguida, o WhatsApp abre com uma mensagem
        preenchida. Os botões de WhatsApp do site não guardam dados: só abrem a conversa, e a mensagem
        só chega até nós se você decidir enviá-la. Usamos essas informações para responder ao seu
        contato, preparar propostas e saber quais canais trazem clientes.
      </p>
      <p>
        <strong>Base legal:</strong> procedimentos preliminares a um contrato, a seu pedido (art. 7º,
        V), e legítimo interesse no atendimento (art. 7º, IX). A conversa também está sujeita aos
        termos e à política de privacidade do WhatsApp (Meta).
      </p>

      <h3>Registros técnicos da hospedagem</h3>
      <p>
        Como qualquer site, o servidor que hospeda a FORX (Vercel) registra dados técnicos de cada
        acesso, como endereço IP, data e hora, navegador e página solicitada, para segurança e
        funcionamento.
      </p>
      <p>
        <strong>Base legal:</strong> legítimo interesse em manter o site seguro e disponível (art.
        7º, IX) e o Marco Civil da Internet (Lei nº 12.965/2014).
      </p>

      <h2>3. Com quem compartilhamos</h2>
      <p>Não vendemos dados pessoais. Os dados podem ser tratados por:</p>
      <ul>
        <li>
          <strong>Google</strong> (Google Analytics e Google Ads), conforme descrito no item 2;
        </li>
        <li>
          <strong>Meta</strong> (Pixel da Meta) e <strong>Microsoft</strong> (Clarity), apenas com o
          seu consentimento;
        </li>
        <li>
          <strong>Vercel</strong>, empresa que hospeda o site;
        </li>
        <li>
          <strong>Supabase</strong>, onde ficam guardados os dados enviados pelo formulário de contato;
        </li>
        <li>
          <strong>Meta</strong> (WhatsApp), quando você escolhe falar conosco por lá;
        </li>
        <li>autoridades públicas, quando houver obrigação legal.</li>
      </ul>

      <h2>4. Transferência internacional</h2>
      <p>
        Google, Vercel e Meta podem armazenar dados em servidores fora do Brasil. Essas empresas
        adotam cláusulas contratuais e medidas de segurança compatíveis com a LGPD (art. 33).
      </p>

      <h2>5. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Dados do Google Analytics:</strong> pelo prazo de retenção configurado na
          ferramenta, de até 14 meses.
        </li>
        <li>
          <strong>Escolha de cookies:</strong> até você apagá-la ou clicar em &ldquo;Gerenciar
          cookies&rdquo; abaixo.
        </li>
        <li>
          <strong>Dados do formulário e conversas de contato:</strong> enquanto forem necessários para o
          atendimento e a relação comercial, ou pelo prazo exigido por lei.
        </li>
      </ul>

      <h2>6. Cookies</h2>
      <p>
        Usamos apenas cookies de análise e de publicidade do Google, da Meta e da Microsoft (como{" "}
        <code>_ga</code>, <code>_gcl_au</code>, <code>_fbp</code> e <code>_clck</code>), e somente depois
        do seu aceite. Você pode mudar sua escolha a qualquer
        momento:
      </p>
      <p>
        <ManageCookiesButton className={s.legalButton} />
      </p>
      <p>
        Ao clicar, apagamos sua escolha e os cookies de análise e publicidade deste site, e o aviso de
        cookies aparece de novo. Você também pode apagar cookies nas configurações do seu navegador.
      </p>

      <h2>7. Seus direitos</h2>
      <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>
          anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desacordo com a
          lei;
        </li>
        <li>portabilidade dos dados;</li>
        <li>informação sobre com quem compartilhamos seus dados;</li>
        <li>revogação do consentimento e eliminação dos dados tratados com base nele.</li>
      </ul>
      <p>
        Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>8. Segurança</h2>
      <p>
        O site funciona apenas com conexão segura (HTTPS) e adota proteções contra uso indevido no
        navegador. Nenhum sistema é totalmente invulnerável, mas trabalhamos para proteger as
        informações e corrigir rapidamente qualquer problema.
      </p>

      <h2>9. Crianças e adolescentes</h2>
      <p>
        Nossos serviços são voltados a empresas e profissionais. Não coletamos intencionalmente dados
        de menores de 18 anos.
      </p>

      <h2>10. Alterações nesta política</h2>
      <p>
        Podemos atualizar esta política quando o site ou a legislação mudar. A data da última
        atualização fica no início desta página.
      </p>

      <h2>11. Fale conosco</h2>
      <p>
        Para exercer seus direitos ou tirar dúvidas sobre privacidade, fale com a FORX Digital pelo{" "}
        <WhatsAppLink source="privacidade" message="">
          WhatsApp
        </WhatsAppLink>{" "}
        ou pelo{" "}
        <a href={INSTAGRAM} {...ext}>
          Instagram
        </a>
        .
      </p>
    </>
  );
}

function PolicyEn() {
  return (
    <>
      <p className={s.legalUpdated}>Last updated: December 11, 2026</p>
      <p>
        <em>
          This is a translation of our{" "}
          <Link href={localizePath("pt", "/privacidade")}>Privacy Policy in Portuguese</Link>. If
          there is any discrepancy, the Portuguese version prevails.
        </em>
      </p>

      <h2>1. Who we are</h2>
      <p>
        FORX Digital (&ldquo;FORX&rdquo;, &ldquo;we&rdquo;) is responsible for the website{" "}
        <strong>www.forxdigital.com.br</strong> and for decisions about the processing of the
        personal data described in this policy, under Brazil&rsquo;s General Data Protection Law (Law
        No. 13,709/2018 – LGPD).
      </p>

      <h2>2. What data we process and why</h2>

      <h3>Browsing and advertising data (Google Analytics and Google Ads)</h3>
      <p>
        We use Google Analytics to understand how the website is used (pages visited, visit duration,
        device type and browser, approximate city, where the visit came from and clicks on WhatsApp
        buttons) and to measure the results of our Google Ads campaigns. This data is used in
        aggregate and not to identify you.
      </p>
      <p>Google Analytics runs in Google&rsquo;s &ldquo;consent mode&rdquo;:</p>
      <ul>
        <li>
          <strong>If you accept analytics and advertising cookies</strong>, Google may store cookies in
          your browser to recognize visits and measure ads. Legal basis: consent (art. 7, I, LGPD).
        </li>
        <li>
          <strong>If you decline (or have not chosen yet)</strong>, no analytics or advertising cookies
          are stored. Google only receives basic signals, without cookies or advertising identifiers
          (for example, that a page was opened or a button was clicked), used for aggregate
          statistics. Legal basis: legitimate interest (art. 7, IX, LGPD), to measure how the website
          and ads perform.
        </li>
      </ul>

      <h3>Meta Pixel, Google Ads and Microsoft Clarity</h3>
      <p>
        <strong>Only if you accept analytics and advertising cookies</strong>, we also use:
      </p>
      <ul>
        <li>
          <strong>Meta Pixel</strong> (Facebook and Instagram): to know which ads brought visits and
          contacts, and to show ads to people who have visited the website;
        </li>
        <li>
          <strong>Google Ads</strong>: to measure which Google ads generated contacts;
        </li>
        <li>
          <strong>Microsoft Clarity</strong>: to see, in aggregate, how pages are used (clicks,
          scrolling and heatmaps), without recording what you type in forms.
        </li>
      </ul>
      <p>
        We also record where your visit came from (for example, the ad or campaign that brought you)
        to understand which channels bring contacts. Legal basis: consent (art. 7, I, LGPD) for the
        three tools above. If you decline, none of them is loaded.
      </p>

      <h3>Your cookie choice</h3>
      <p>
        We store the choice you made in the cookie notice (accept or decline) in your own browser, so
        we don&rsquo;t ask again on every visit. This information is not sent to us.
      </p>
      <p>
        <strong>Legal basis:</strong> necessary to respect your choice and for the website to work
        (legitimate interest, art. 7, IX).
      </p>

      <h3>Contact form and WhatsApp</h3>
      <p>
        When you send the contact form, we store your name, your WhatsApp number, your type of
        business, your Instagram (if provided), the button or page you came from and where your visit
        came from (for example, the ad or campaign). WhatsApp then opens with a pre-filled message.
        The website&rsquo;s WhatsApp buttons do not store any data: they only open the conversation,
        and the message only reaches us if you decide to send it. We use this information to reply to
        you, prepare proposals and learn which channels bring customers.
      </p>
      <p>
        <strong>Legal basis:</strong> pre-contractual steps at your request (art. 7, V) and
        legitimate interest in serving you (art. 7, IX). The conversation is also subject to
        WhatsApp&rsquo;s (Meta) terms and privacy policy.
      </p>

      <h3>Hosting technical logs</h3>
      <p>
        Like any website, the server that hosts FORX (Vercel) records technical data for each visit,
        such as IP address, date and time, browser and requested page, for security and operation.
      </p>
      <p>
        <strong>Legal basis:</strong> legitimate interest in keeping the website secure and available
        (art. 7, IX) and Brazil&rsquo;s Internet Civil Framework (Law No. 12,965/2014).
      </p>

      <h2>3. Who we share data with</h2>
      <p>We do not sell personal data. Data may be processed by:</p>
      <ul>
        <li>
          <strong>Google</strong> (Google Analytics and Google Ads), as described in section 2;
        </li>
        <li>
          <strong>Meta</strong> (Meta Pixel) and <strong>Microsoft</strong> (Clarity), only with your
          consent;
        </li>
        <li>
          <strong>Vercel</strong>, the company that hosts the website;
        </li>
        <li>
          <strong>Supabase</strong>, where the data sent through the contact form is stored;
        </li>
        <li>
          <strong>Meta</strong> (WhatsApp), when you choose to talk to us there;
        </li>
        <li>public authorities, when required by law.</li>
      </ul>

      <h2>4. International transfer</h2>
      <p>
        Google, Vercel and Meta may store data on servers outside Brazil. These companies adopt
        contractual clauses and security measures compatible with the LGPD (art. 33).
      </p>

      <h2>5. How long we keep data</h2>
      <ul>
        <li>
          <strong>Google Analytics data:</strong> for the retention period set in the tool, up to 14
          months.
        </li>
        <li>
          <strong>Cookie choice:</strong> until you delete it or click &ldquo;Manage cookies&rdquo;
          below.
        </li>
        <li>
          <strong>Contact form data and conversations:</strong> for as long as they are needed for
          service and the business relationship, or for the period required by law.
        </li>
      </ul>

      <h2>6. Cookies</h2>
      <p>
        We only use analytics and advertising cookies from Google, Meta and Microsoft (such as{" "}
        <code>_ga</code>, <code>_gcl_au</code>, <code>_fbp</code> and <code>_clck</code>), and only after
        you accept them. You can change your choice at any time:
      </p>
      <p>
        <ManageCookiesButton className={s.legalButton} />
      </p>
      <p>
        When you click, we delete your choice and this website&rsquo;s analytics and advertising
        cookies, and the cookie notice appears again. You can also delete cookies in your browser settings.
      </p>

      <h2>7. Your rights</h2>
      <p>Under the LGPD (art. 18), you may request at any time:</p>
      <ul>
        <li>confirmation that we process your data and access to it;</li>
        <li>correction of incomplete, inaccurate or outdated data;</li>
        <li>
          anonymization, blocking or deletion of unnecessary data or data processed in breach of the
          law;
        </li>
        <li>data portability;</li>
        <li>information about who we share your data with;</li>
        <li>withdrawal of consent and deletion of data processed based on it.</li>
      </ul>
      <p>
        You may also file a complaint with Brazil&rsquo;s National Data Protection Authority (ANPD).
      </p>

      <h2>8. Security</h2>
      <p>
        The website only works over a secure connection (HTTPS) and uses browser protections against
        misuse. No system is completely invulnerable, but we work to protect information and fix any
        problem quickly.
      </p>

      <h2>9. Children and adolescents</h2>
      <p>
        Our services are aimed at businesses and professionals. We do not knowingly collect data from
        anyone under 18.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy when the website or the law changes. The date of the last update is
        shown at the top of this page.
      </p>

      <h2>11. Contact us</h2>
      <p>
        To exercise your rights or ask questions about privacy, contact FORX Digital on{" "}
        <WhatsAppLink source="privacidade" message="">
          WhatsApp
        </WhatsAppLink>{" "}
        or{" "}
        <a href={INSTAGRAM} {...ext}>
          Instagram
        </a>
        .
      </p>
    </>
  );
}

function PolicyEs() {
  return (
    <>
      <p className={s.legalUpdated}>Última actualización: 11 de diciembre de 2026</p>
      <p>
        <em>
          Esta es una traducción de nuestra{" "}
          <Link href={localizePath("pt", "/privacidade")}>Política de Privacidad en portugués</Link>.
          En caso de discrepancia, prevalece la versión en portugués.
        </em>
      </p>

      <h2>1. Quiénes somos</h2>
      <p>
        FORX Digital (&ldquo;FORX&rdquo;, &ldquo;nosotros&rdquo;) es responsable del sitio{" "}
        <strong>www.forxdigital.com.br</strong> y de las decisiones sobre el tratamiento de los datos
        personales descritos en esta política, en los términos de la Ley General de Protección de
        Datos de Brasil (Ley nº 13.709/2018 – LGPD).
      </p>

      <h2>2. Qué datos tratamos y por qué</h2>

      <h3>Datos de navegación y de anuncios (Google Analytics y Google Ads)</h3>
      <p>
        Usamos Google Analytics para entender cómo se usa el sitio (páginas visitadas, tiempo de
        visita, tipo de dispositivo y navegador, ciudad aproximada, origen del acceso y clics en los
        botones de WhatsApp) y para medir el resultado de nuestros anuncios en Google Ads. Estos
        datos se usan de forma agregada y no para identificarte.
      </p>
      <p>Google Analytics funciona en el &ldquo;modo de consentimiento&rdquo; de Google:</p>
      <ul>
        <li>
          <strong>Si aceptas las cookies de análisis y publicidad</strong>, Google puede guardar
          cookies en tu navegador para reconocer visitas y medir anuncios. Base legal:
          consentimiento (art. 7, I, de la LGPD).
        </li>
        <li>
          <strong>Si las rechazas (o aún no has elegido)</strong>, no se guarda ninguna cookie de
          análisis ni de publicidad. Google recibe solo señales básicas, sin cookies ni
          identificadores publicitarios (por ejemplo, que se abrió una página o se hizo clic en un
          botón), usadas para estadísticas agregadas. Base legal: interés legítimo (art. 7, IX, de la
          LGPD), para medir el funcionamiento del sitio y de los anuncios.
        </li>
      </ul>

      <h3>Píxel de Meta, Google Ads y Microsoft Clarity</h3>
      <p>
        <strong>Solo si aceptas las cookies de análisis y publicidad</strong>, también usamos:
      </p>
      <ul>
        <li>
          <strong>Píxel de Meta</strong> (Facebook e Instagram): para saber qué anuncios trajeron
          visitas y contactos, y para mostrar anuncios a quienes ya visitaron el sitio;
        </li>
        <li>
          <strong>Google Ads</strong>: para medir qué anuncios de Google generaron contactos;
        </li>
        <li>
          <strong>Microsoft Clarity</strong>: para ver, de forma agregada, cómo se usan las páginas
          (clics, desplazamiento y mapas de calor), sin registrar lo que escribes en los formularios.
        </li>
      </ul>
      <p>
        También registramos el origen de tu visita (por ejemplo, el anuncio o la campaña por la que
        llegaste) para entender qué canales traen contactos. Base legal: consentimiento (art. 7, I, de
        la LGPD) para las tres herramientas anteriores. Si lo rechazas, ninguna se carga.
      </p>

      <h3>Tu elección sobre cookies</h3>
      <p>
        Guardamos en tu propio navegador la elección que hiciste en el aviso de cookies (aceptar o
        rechazar), para no volver a preguntar en cada visita. Esta información no se nos envía.
      </p>
      <p>
        <strong>Base legal:</strong> necesario para cumplir tu elección y para el funcionamiento del
        sitio (interés legítimo, art. 7, IX).
      </p>

      <h3>Formulario de contacto y WhatsApp</h3>
      <p>
        Cuando envías el formulario de contacto, guardamos tu nombre, tu WhatsApp, el tipo de tu
        negocio, tu Instagram (si lo indicas), el botón o la página de donde viniste y el origen de la
        visita (por ejemplo, el anuncio o la campaña). Luego, WhatsApp se abre con un mensaje
        completado. Los botones de WhatsApp del sitio no guardan datos: solo abren la conversación, y
        el mensaje solo nos llega si decides enviarlo. Usamos esta información para responder a tu
        contacto, preparar propuestas y saber qué canales traen clientes.
      </p>
      <p>
        <strong>Base legal:</strong> procedimientos preliminares a un contrato, a tu pedido (art. 7,
        V), e interés legítimo en la atención (art. 7, IX). La conversación también está sujeta a los
        términos y a la política de privacidad de WhatsApp (Meta).
      </p>

      <h3>Registros técnicos del alojamiento</h3>
      <p>
        Como cualquier sitio, el servidor que aloja FORX (Vercel) registra datos técnicos de cada
        acceso, como dirección IP, fecha y hora, navegador y página solicitada, por seguridad y
        funcionamiento.
      </p>
      <p>
        <strong>Base legal:</strong> interés legítimo en mantener el sitio seguro y disponible (art.
        7, IX) y el Marco Civil de Internet de Brasil (Ley nº 12.965/2014).
      </p>

      <h2>3. Con quién compartimos</h2>
      <p>No vendemos datos personales. Los datos pueden ser tratados por:</p>
      <ul>
        <li>
          <strong>Google</strong> (Google Analytics y Google Ads), según lo descrito en el punto 2;
        </li>
        <li>
          <strong>Meta</strong> (Píxel de Meta) y <strong>Microsoft</strong> (Clarity), solo con tu
          consentimiento;
        </li>
        <li>
          <strong>Vercel</strong>, empresa que aloja el sitio;
        </li>
        <li>
          <strong>Supabase</strong>, donde se guardan los datos enviados por el formulario de contacto;
        </li>
        <li>
          <strong>Meta</strong> (WhatsApp), cuando eliges hablar con nosotros por allí;
        </li>
        <li>autoridades públicas, cuando exista una obligación legal.</li>
      </ul>

      <h2>4. Transferencia internacional</h2>
      <p>
        Google, Vercel y Meta pueden almacenar datos en servidores fuera de Brasil. Estas empresas
        adoptan cláusulas contractuales y medidas de seguridad compatibles con la LGPD (art. 33).
      </p>

      <h2>5. Por cuánto tiempo guardamos</h2>
      <ul>
        <li>
          <strong>Datos de Google Analytics:</strong> durante el plazo de retención configurado en la
          herramienta, de hasta 14 meses.
        </li>
        <li>
          <strong>Elección de cookies:</strong> hasta que la borres o hagas clic en &ldquo;Gestionar
          cookies&rdquo; abajo.
        </li>
        <li>
          <strong>Datos del formulario y conversaciones de contacto:</strong> mientras sean necesarios
          para la atención y la relación comercial, o durante el plazo exigido por ley.
        </li>
      </ul>

      <h2>6. Cookies</h2>
      <p>
        Usamos solo cookies de análisis y de publicidad de Google, Meta y Microsoft (como{" "}
        <code>_ga</code>, <code>_gcl_au</code>, <code>_fbp</code> y <code>_clck</code>), y solo después
        de tu aceptación. Puedes cambiar tu elección en cualquier momento:
      </p>
      <p>
        <ManageCookiesButton className={s.legalButton} />
      </p>
      <p>
        Al hacer clic, borramos tu elección y las cookies de análisis y publicidad de este sitio, y el
        aviso de cookies vuelve a aparecer. También puedes borrar cookies en la configuración de tu navegador.
      </p>

      <h2>7. Tus derechos</h2>
      <p>Según la LGPD (art. 18), puedes solicitar en cualquier momento:</p>
      <ul>
        <li>confirmación de que tratamos tus datos y acceso a ellos;</li>
        <li>corrección de datos incompletos, inexactos o desactualizados;</li>
        <li>
          anonimización, bloqueo o eliminación de datos innecesarios o tratados en desacuerdo con la
          ley;
        </li>
        <li>portabilidad de los datos;</li>
        <li>información sobre con quién compartimos tus datos;</li>
        <li>revocación del consentimiento y eliminación de los datos tratados con base en él.</li>
      </ul>
      <p>
        También puedes presentar una reclamación ante la Autoridad Nacional de Protección de Datos de
        Brasil (ANPD).
      </p>

      <h2>8. Seguridad</h2>
      <p>
        El sitio funciona solo con conexión segura (HTTPS) y adopta protecciones contra el uso
        indebido en el navegador. Ningún sistema es totalmente invulnerable, pero trabajamos para
        proteger la información y corregir rápidamente cualquier problema.
      </p>

      <h2>9. Niños y adolescentes</h2>
      <p>
        Nuestros servicios están dirigidos a empresas y profesionales. No recopilamos
        intencionalmente datos de menores de 18 años.
      </p>

      <h2>10. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política cuando cambien el sitio o la legislación. La fecha de la
        última actualización aparece al inicio de esta página.
      </p>

      <h2>11. Contáctanos</h2>
      <p>
        Para ejercer tus derechos o resolver dudas sobre privacidad, habla con FORX Digital por{" "}
        <WhatsAppLink source="privacidade" message="">
          WhatsApp
        </WhatsAppLink>{" "}
        o por{" "}
        <a href={INSTAGRAM} {...ext}>
          Instagram
        </a>
        .
      </p>
    </>
  );
}

export default function Policy({ lang }: { lang: Locale }) {
  if (lang === "en") return <PolicyEn />;
  if (lang === "es") return <PolicyEs />;
  return <PolicyPt />;
}
