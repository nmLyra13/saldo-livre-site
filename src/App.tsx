import { Heroi3D } from "./Heroi3D";
import { PainelExemplo } from "./PainelExemplo";
import { Simulador } from "./Simulador";
import { LINK_GOOGLE_PLAY, PUBLICADO } from "./config";
import {
  IcAlvo, IcBaixar, IcBalanca, IcCadeado, IcCalendario, IcCarteira, IcCartao, IcDigital, IcEscudo, IcGrafico,
  IcOlho, IcParcelas, IcSemBanco,
} from "./Icones";

const KPIS = [
  { rotulo: "Em conta", valor: "R$ 10.814,60", cor: "#2563EB", Icone: IcCarteira },
  { rotulo: "Faturas a pagar", valor: "R$ 1.210,00", cor: "#EF4444", Icone: IcCalendario },
  { rotulo: "Parcelas futuras", valor: "R$ 1.950,00", cor: "#F97316", Icone: IcParcelas },
  { rotulo: "Saldo livre", valor: "R$ 9.604,60", cor: "#10B981", Icone: IcAlvo },
];

const RECURSOS = [
  { titulo: "Cartão de crédito", texto: "Lance a compra uma vez e o app divide as parcelas nas faturas certas, pelo fechamento e pelo vencimento do seu cartão.", cor: "#7C4DDA", Icone: IcCartao },
  { titulo: "Saldo livre de verdade", texto: "O dinheiro em conta menos as faturas a pagar, e quanto das próximas já está comprometido.", cor: "#10B981", Icone: IcAlvo },
  { titulo: "Equilíbrio do mês", texto: "A renda dividida entre Essenciais, Estilo de vida e Futuro. Vem pronto e você ajusta os percentuais.", cor: "#2563EB", Icone: IcBalanca },
  { titulo: "Gráficos e metas", texto: "Faturas mês a mês, uso do limite, gastos por categoria e metas que mostram em que mês você chega lá.", cor: "#F97316", Icone: IcGrafico },
];

const SEGURANCA = [
  { t: "Não pedimos", d: "CPF, dados bancários, número completo, validade ou código do cartão. Do cartão, só um apelido e, se quiser, os 4 últimos dígitos.", cor: "#10B981", Icone: IcOlho },
  { t: "Sem acesso ao banco", d: "Os lançamentos são feitos por você. O app não se conecta a banco nenhum e não movimenta dinheiro.", cor: "#F5B301", Icone: IcSemBanco },
  { t: "Senha protegida", d: "Guardada com Argon2id, que não pode ser revertido. Depois de 5 senhas erradas, o login daquele e-mail trava por 1 hora.", cor: "#EF4444", Icone: IcCadeado },
  { t: "Cada um vê só o seu", d: "E-mail criptografado e banco de dados que isola as contas: uma pessoa nunca enxerga os dados de outra.", cor: "#2563EB", Icone: IcEscudo },
  { t: "No celular", d: "Entrada com biometria e telas protegidas contra capturas e gravações.", cor: "#8B5CF6", Icone: IcDigital },
  { t: "Seus dados, suas regras", d: "Baixe tudo o que está guardado ou exclua a conta quando quiser, direto no app.", cor: "#EC4899", Icone: IcBaixar },
];

const PLATAFORMAS = [
  { t: "Android", d: "Kotlin e Jetpack Compose", cor: "#10B981" },
  { t: "Servidor", d: "Python e FastAPI no Fly.io, em São Paulo", cor: "#2563EB" },
  { t: "Banco de dados", d: "PostgreSQL no Neon, em São Paulo, com isolamento por conta", cor: "#8B5CF6" },
  { t: "Proteção", d: "Redis no Upstash para limitar tentativas de login", cor: "#EF4444" },
  { t: "Conexão", d: "Só HTTPS, certificado renovado sozinho", cor: "#F5B301" },
  { t: "Qualidade", d: "Testes automáticos no GitHub a cada mudança", cor: "#F97316" },
];

const PERGUNTAS = [
  ["É gratuito?", "Sim, e sem anúncios. Tudo o que está nesta página é gratuito."],
  ["Tem para iPhone?", "Por enquanto, só Android."],
  ["Preciso informar meu banco ou o número do cartão?", "Não. Você cria um apelido para cada cartão e informa o limite e os dias de fechamento e vencimento. O final do número é opcional."],
  PUBLICADO
    ? ["Onde baixo?", "No Google Play, pelo botão no topo desta página. Procure por Saldo Livre."]
    : ["Quando chega ao Google Play?", "O app está em teste fechado com um grupo de testadores. Depois do teste, ele é publicado para todos."],
  ["O app dá dicas de investimento?", "Não. O Saldo Livre organiza o que você lança. Não oferece empréstimos, investimentos nem recomendações financeiras."],
];

export default function App() {
  return (
    <>
      <header className="topo">
        <div className="faixa topo-faixa">
          <a className="marca" href="#inicio"><span className="marca-icone" aria-hidden="true"><span /></span>Saldo Livre</a>
          <nav aria-label="Seções">
            <a href="#painel">Recursos</a>
            <a href="#parcelas">Parcelas</a>
            <a href="#seguranca">Segurança</a>
            <a href="#perguntas">Dúvidas</a>
          </nav>
        </div>
      </header>

      <main id="inicio">
        <section className="heroi-banda">
          <div className="faixa heroi">
            <div className="heroi-texto">
              <p className="selo">{PUBLICADO ? "App Android · grátis no Google Play" : "App Android · em teste fechado no Google Play"}</p>
              <h1>Agora é você quem controla o seu <span className="destaque">cartão de crédito</span>.</h1>
              <p className="lead">
                O Saldo Livre junta a sua conta e as faturas do cartão numa conta só. Você vê hoje o que já está
                comprometido nos próximos meses, e a fatura deixa de ser surpresa.
              </p>
              <div className="acoes">
                {PUBLICADO ? (
                  <a className="botao" href={LINK_GOOGLE_PLAY} target="_blank" rel="noreferrer">Baixar no Google Play</a>
                ) : (
                  <a className="botao" href="#painel">Ver o app por dentro</a>
                )}
                <a className="botao botao-claro" href="#parcelas">Simular parcelas</a>
              </div>
              <p className="pequeno-claro">Gratuito · sem anúncios · sem acesso ao seu banco</p>
            </div>
            <Heroi3D />
          </div>
        </section>

        <section className="faixa kpis" aria-label="Exemplo dos números que o app mostra">
          {KPIS.map(({ rotulo, valor, cor, Icone }) => (
            <div key={rotulo} className="kpi">
              <span className="kpi-icone" style={{ background: cor }}><Icone tamanho={30} /></span>
              <span className="kpi-texto"><span>{rotulo}</span><strong>{valor}</strong></span>
            </div>
          ))}
          <p className="kpi-nota">Exemplo com valores fictícios. Saldo livre = em conta − faturas a pagar.</p>
        </section>

        <section id="painel" className="faixa bloco">
          <div className="titulo-bloco">
            <h2>Tudo num olhar</h2>
            <p className="intro">Os mesmos gráficos que você encontra no app, com uma cor para cada coisa.</p>
          </div>
          <PainelExemplo />
          <div className="recursos">
            {RECURSOS.map(({ titulo, texto, cor, Icone }) => (
              <article key={titulo} className="recurso">
                <span className="recurso-icone" style={{ background: cor }}><Icone tamanho={24} /></span>
                <h3>{titulo}</h3>
                <p>{texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="parcelas" className="banda">
          <div className="faixa bloco">
            <div className="titulo-bloco">
              <h2>Em qual fatura cai cada parcela</h2>
              <p className="intro">
                Mude a data, as parcelas e os dias do seu cartão. A conta é a mesma que o app faz: compra até a véspera do
                fechamento entra na fatura do mês; a partir do dia do fechamento, vai para a seguinte.
              </p>
            </div>
            <Simulador />
          </div>
        </section>

        <section className="faixa bloco duas-colunas" aria-labelledby="t-quem">
          <div>
            <h2 id="t-quem">Para quem é</h2>
            <ul className="lista-check">
              <li>Para quem usa cartão de crédito e quer parar de se assustar com a fatura.</li>
              <li>Para quem parcela compras e perde a conta do que já está comprometido.</li>
              <li>Para quem prefere anotar os gastos por conta própria, sem dar acesso ao banco.</li>
              <li>Para quem quer uma divisão simples da renda, sem planilha e sem configurar nada.</li>
            </ul>
          </div>
          <div className="quadro-nota">
            <p className="quadro-titulo">Pronto em 3 passos</p>
            <ol className="passos">
              <li><b>Crie a conta</b> com e-mail e senha.</li>
              <li><b>Cadastre o cartão:</b> apelido, limite e os dias de fechamento e vencimento.</li>
              <li><b>Lance a primeira compra.</b> Categorias e Equilíbrio do mês já vêm prontos.</li>
            </ol>
          </div>
        </section>

        <section id="seguranca" className="banda banda-escura">
          <div className="faixa bloco">
            <div className="titulo-bloco">
              <h2>Segurança e privacidade</h2>
              <p className="intro">Um app de finanças precisa de confiança. Ele pede o mínimo e protege o que guarda.</p>
            </div>
            <div className="seguranca">
              {SEGURANCA.map(({ t, d, cor, Icone }) => (
                <div key={t} className="seg-item">
                  <span className="seg-icone" style={{ color: cor, background: `${cor}22` }}><Icone tamanho={24} /></span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="faixa bloco" aria-labelledby="t-plataformas">
          <div className="titulo-bloco">
            <h2 id="t-plataformas">Como é feito</h2>
            <p className="intro">Servidores no Brasil, código testado a cada mudança e conexão sempre criptografada.</p>
          </div>
          <div className="plataformas">
            {PLATAFORMAS.map(({ t, d, cor }) => (
              <div key={t} className="plataforma" style={{ ["--cor" as string]: cor }}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="perguntas" className="faixa bloco" aria-labelledby="t-perguntas">
          <h2 id="t-perguntas">Dúvidas comuns</h2>
          <div className="perguntas">
            {PERGUNTAS.map(([p, r], i) => (
              <details key={p} open={i === 0}>
                <summary>{p}</summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="faixa rodape-faixa">
          <p className="marca-rodape">Saldo Livre</p>
          <ul>
            <li><a href="https://api.saldolivre.app.br/legal/privacidade" target="_blank" rel="noreferrer">Política de Privacidade</a></li>
            <li><a href="https://api.saldolivre.app.br/legal/termos" target="_blank" rel="noreferrer">Termos de Uso</a></li>
            <li><a href="https://api.saldolivre.app.br/legal/excluir-conta" target="_blank" rel="noreferrer">Excluir minha conta</a></li>
          </ul>
          <p>Contato: <span className="selecionavel">saldolivre.app@gmail.com</span></p>
          <p className="pequeno">Ferramenta de organização financeira pessoal. Não oferece empréstimos, investimentos nem recomendações financeiras.</p>
        </div>
      </footer>
    </>
  );
}
