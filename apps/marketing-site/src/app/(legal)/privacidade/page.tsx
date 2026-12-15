import Link from 'next/link';
import { pageMetadata } from '../../../content/site';

export const metadata = pageMetadata(
  '/privacidade',
  'Política de privacidade',
  'Como o Postora trata dados de conta, canais conectados e publicações, e quais são seus direitos de privacidade.'
);

export default function PrivacyPage() {
  return (
    <article className="prose">
      <p className="eyebrow">Informações legais</p>
      <h1>Política de privacidade</h1>
      <p className="small muted">Em vigor desde 15 de dezembro de 2026.</p>
      <p>
        Esta política descreve o tratamento de dados no site postora.com.br e no
        aplicativo web app.postora.com.br. Leia também os{' '}
        <Link href="/termos">Termos de uso</Link>.
      </p>

      <h2 id="responsavel">1. Responsável pelo tratamento</h2>
      <p>
        O Postora é operado por HYGGE SOLUTIONS LTDA, CNPJ 63.340.076/0001-86,
        com endereço na Rua Demétrio Ribeiro, 106, Florianópolis, SC, Brasil.
        Para dúvidas e solicitações sobre dados pessoais, escreva para{' '}
        <a href="mailto:suporte@postora.com.br">suporte@postora.com.br</a>. A
        HYGGE SOLUTIONS LTDA é responsável pelas decisões sobre o tratamento dos
        dados de cadastro, cobrança e atendimento do serviço.
      </p>
      <p>
        Quando uma organização gerencia dados de clientes ou de seu público pelo
        Postora, ela é responsável por suas finalidades e instruções de
        tratamento. O Postora atua como operador quando trata esses dados em
        nome da organização e conforme suas instruções.
      </p>

      <h2>2. Dados utilizados no serviço</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Conta e equipe: nome, e-mail, informações de autenticação,
          organização, convites e permissões de acesso.
        </li>
        <li>
          Canais conectados: identificadores de perfis e páginas, nome e foto do
          perfil, tokens de acesso e informações retornadas pelas redes dentro
          das permissões concedidas, como métricas de alcance e comentários.
        </li>
        <li>
          Publicações: textos, arquivos de mídia, rascunhos, horários,
          configurações de publicação e resultados das operações. As métricas
          disponíveis variam conforme a rede conectada.
        </li>
        <li>
          Assinatura: plano, situação da cobrança e referências de pagamento
          necessárias para administrar o acesso contratado.
        </li>
        <li>
          Atendimento e operação: informações enviadas em solicitações de
          suporte e registros técnicos necessários para investigar falhas e
          proteger o acesso ao serviço.
        </li>
      </ul>
      <p>
        Esses dados são fornecidos por você e pelos membros da sua organização,
        recebidos das plataformas autorizadas ou gerados durante o uso do
        Postora. Não envie dados de terceiros sem autorização ou outra base
        legal adequada.
      </p>

      <h2>3. Finalidades e bases legais</h2>
      <p>
        Criar a conta, executar agendamentos, disponibilizar o plano e atender
        solicitações são atividades relacionadas à execução do contrato ou a
        procedimentos solicitados antes da contratação. Registros fiscais e
        respostas a determinações legais podem ser necessários para cumprir
        obrigações legais ou regulatórias.
      </p>
      <p>
        A prevenção de fraude e a proteção do serviço podem se apoiar em
        legítimo interesse, após avaliação da necessidade e dos direitos das
        pessoas envolvidas. Quando o tratamento depender de consentimento, ele
        deve ser específico e pode ser revogado. A leitura desta política não
        equivale a consentimento para qualquer uso de dados.
      </p>

      <h2>4. Redes sociais, equipe e inteligência artificial</h2>
      <p>
        Ao conectar um canal e solicitar uma publicação, você permite o envio do
        conteúdo e das informações necessárias à rede escolhida. Os dados
        recebidos das redes são usados apenas para publicar, mostrar o resultado
        das publicações e exibir métricas no Postora. Eles não são vendidos nem
        usados para publicidade. Os membros da organização acessam os recursos
        conforme suas permissões. Cada rede também trata dados segundo sua
        própria política.
      </p>
      <p>
        Você pode revogar o acesso do Postora a qualquer momento: no Instagram,
        em Configurações, Apps e sites; no Facebook, em Configurações,
        Integrações comerciais; e no Google, nas{' '}
        <a href="https://security.google.com/settings/security/permissions">
          permissões da sua Conta Google
        </a>
        . Revogar uma conexão impede novos acessos autorizados por ela, mas não
        apaga publicações já enviadas à rede.
      </p>
      <p>
        Um agente conectado por MCP pode consultar informações e executar as
        ferramentas autorizadas pela chave da organização. As respostas chegam
        ao cliente de IA escolhido por você, como Claude Code, Codex ou Cursor,
        que não é contratado pelo Postora. Proteja essa chave e revise as ações
        antes de autorizá-las.
      </p>
      <p>
        No momento, o Postora não envia dados a provedores de inteligência
        artificial. Antes de ativar qualquer recurso de geração com IA, esta
        política será atualizada com o provedor utilizado e os dados enviados.
      </p>
      <p>
        A integração com YouTube utiliza os serviços de API do YouTube. Consulte
        a{' '}
        <a href="https://policies.google.com/privacy">
          Política de Privacidade do Google
        </a>{' '}
        e os{' '}
        <a href="https://www.youtube.com/t/terms">
          Termos de Serviço do YouTube
        </a>
        .
      </p>

      <h2>5. Cookies e armazenamento no navegador</h2>
      <p>
        O aplicativo utiliza apenas cookies e recursos do navegador necessários
        para autenticação, seleção da organização e preferências, como idioma e
        aparência. Bloqueá-los pode impedir o acesso ao aplicativo. O Postora
        não utiliza cookies de análise nem de publicidade, no site ou no
        aplicativo. Se isso mudar, esta política será atualizada antes.
      </p>

      <h2>6. Fornecedores e transferências internacionais</h2>
      <p>Os fornecedores utilizados na operação do Postora são:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>
          Hostinger: hospedagem do aplicativo e do banco de dados em servidor no
          Brasil.
        </li>
        <li>Cloudflare R2: armazenamento dos arquivos de mídia.</li>
        <li>
          Stripe: processamento de pagamentos e administração de assinaturas,
          quando houver cobrança.
        </li>
        <li>
          Redes sociais conectadas por você, como Instagram, Facebook, TikTok e
          YouTube: recebem o conteúdo e as informações necessárias para cada
          publicação.
        </li>
      </ul>
      <p>
        O compartilhamento se limita às informações necessárias à função de cada
        fornecedor. A Stripe processa os dados de pagamento; o Postora utiliza
        as referências e os resultados da cobrança para administrar a
        assinatura. Informações também podem ser fornecidas a autoridades quando
        houver obrigação legal aplicável.
      </p>
      <p>
        A Cloudflare, a Stripe e as redes sociais podem tratar dados fora do
        Brasil, inclusive nos Estados Unidos. Essas transferências se apoiam nas
        garantias previstas na LGPD, como cláusulas contratuais padrão, e são
        necessárias para executar o serviço que você solicita.
      </p>

      <h2 id="exclusao">7. Conservação e exclusão de dados</h2>
      <p>
        Os dados são mantidos enquanto a conta estiver ativa. Ao excluir um
        canal no Postora, os tokens de acesso dessa conexão são apagados e o
        Postora deixa de acessar a rede correspondente.
      </p>
      <p>Para pedir a exclusão dos seus dados:</p>
      <ol className="list-decimal space-y-2 pl-6">
        <li>
          Envie um e-mail para{' '}
          <a href="mailto:suporte@postora.com.br">suporte@postora.com.br</a> a
          partir do endereço cadastrado na sua conta, com o assunto
          &quot;Exclusão de dados&quot;.
        </li>
        <li>
          Informe se deseja excluir toda a conta ou apenas os dados de um canal
          conectado, como uma conta do Instagram ou uma página do Facebook.
        </li>
        <li>
          Em até 15 dias, excluímos a conta, a organização, os canais conectados
          e seus tokens, as publicações e os arquivos de mídia, e confirmamos a
          exclusão por e-mail.
        </li>
      </ol>
      <p>
        Registros que a lei obriga a guardar, como os fiscais, são mantidos pelo
        prazo legal e depois eliminados. Cópias de segurança são substituídas no
        ciclo regular de backups, e os dados excluídos deixam de existir nelas
        ao fim desse ciclo. A exclusão no Postora não apaga publicações já
        feitas nas redes; para removê-las, use a própria rede.
      </p>

      <h2>8. Segurança</h2>
      <p>
        O acesso ao aplicativo usa conexão criptografada (HTTPS). Tokens de
        acesso às redes ficam no banco de dados do servidor e não são exibidos a
        outros usuários. O acesso aos servidores é restrito à equipe responsável
        pela operação.
      </p>

      <h2>9. Seus direitos</h2>
      <p>
        Nos termos da LGPD, você pode solicitar confirmação do tratamento,
        acesso, correção e informações sobre compartilhamento. Também pode
        solicitar anonimização, bloqueio ou eliminação de dados desnecessários,
        excessivos ou tratados irregularmente; portabilidade conforme a
        regulamentação; e eliminação de dados tratados com consentimento,
        observadas as exceções legais.
      </p>
      <p>
        Você pode revogar consentimento, conhecer as consequências de não
        fornecê-lo, opor-se ao tratamento nas hipóteses legais e pedir revisão
        de decisões exclusivamente automatizadas que afetem seus interesses.
        Também pode apresentar petição à{' '}
        <a href="https://www.gov.br/anpd/pt-br">ANPD</a>.
      </p>
      <p>
        Respondemos em até 15 dias e podemos pedir confirmação proporcional de
        identidade para proteger seus dados. Envie a solicitação para{' '}
        <a href="mailto:suporte@postora.com.br">suporte@postora.com.br</a>,
        indicando a conta e o direito que deseja exercer. Não envie senhas nem
        chaves de acesso.
      </p>

      <h2>10. Atualizações</h2>
      <p>
        Mudanças nas finalidades ou práticas de tratamento serão publicadas
        nesta página, com nova data de vigência, e comunicadas por e-mail ou no
        aplicativo quando forem relevantes. Quando necessário, pediremos novo
        consentimento.
      </p>
    </article>
  );
}
