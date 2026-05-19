import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales, type Locale } from "@/lib/locale";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);
  return { title: dict.privacy.title };
}

export default async function PrivacidadePage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {dict.privacy.title}
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          {dict.privacy.lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none text-muted-foreground space-y-8">
          <section>
            <h2 className="text-lg font-bold text-foreground">
              1. Dados coletados e finalidade
            </h2>
            <p>
              Coletamos as seguintes informações quando você preenche nosso
              formulário de contato: <strong>nome completo</strong>,{" "}
              <strong>WhatsApp</strong>, <strong>e-mail</strong>,{" "}
              <strong>serviço de interesse</strong> e{" "}
              <strong>mensagem opcional</strong>. Também coletamos dados de
              navegação (cookies, parâmetros UTM) para fins de análise e
              otimização de marketing.
            </p>
            <p>
              A finalidade é exclusivamente o retorno de contato comercial e a
              melhoria da experiência no site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">2. Base legal</h2>
            <p>
              O tratamento dos seus dados pessoais se baseia no{" "}
              <strong>consentimento</strong> (Art. 7º, I, LGPD), obtido
              expressamente ao marcar o checkbox de aceite no formulário, e no{" "}
              <strong>legítimo interesse</strong> (Art. 7º, IX, LGPD) para fins
              analíticos de tráfego, respeitando sempre os direitos do titular.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              3. Compartilhamento com terceiros
            </h2>
            <p>Seus dados podem ser compartilhados com:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>
                <strong>Meta (Facebook/Instagram Ads)</strong> — para
                mensuração de campanhas e retargeting, via Pixel e Conversions
                API, somente com consentimento.
              </li>
              <li>
                <strong>Google Analytics 4</strong> — para análise de
                comportamento no site, somente com consentimento.
              </li>
              <li>
                <strong>N8N</strong> — plataforma de automação utilizada para
                processar e encaminhar os dados do formulário internamente.
              </li>
              <li>
                <strong>ClickUp</strong> — ferramenta de gestão de tarefas onde
                o lead é registrado para acompanhamento comercial.
              </li>
            </ul>
            <p>
              Nenhum dado é vendido ou compartilhado com terceiros para fins
              publicitários além dos indicados acima.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              4. Direitos do titular
            </h2>
            <p>Você tem direito a:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Confirmar a existência do tratamento</li>
              <li>Acessar seus dados</li>
              <li>Corrigir dados incompletos, inexatos ou desatualizados</li>
              <li>
                Solicitar a anonimização, bloqueio ou eliminação dos dados
              </li>
              <li>Portabilidade dos dados</li>
              <li>Revogar o consentimento a qualquer momento</li>
            </ul>
            <p>
              Para exercer qualquer direito, entre em contato pelo e-mail
              indicado abaixo.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              5. Retenção e descarte
            </h2>
            <p>
              Os dados são mantidos pelo tempo necessário para a finalidade
              declarada ou conforme exigido por lei. Após esse período, são
              descartados de forma segura.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              6. Responsável pelo tratamento
            </h2>
            <p>
              <strong>Laura Nobre</strong>
              <br />
              CNPJ: <strong>__CNPJ__</strong>
              <br />
              Contato: contato via formulário no site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">7. Cookies</h2>
            <p>
              Utilizamos cookies essenciais para o funcionamento do site e
              cookies analíticos/de marketing (Google Analytics, Meta Pixel)
              apenas após consentimento explícito via banner de cookies.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
