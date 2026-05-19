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
  return { title: dict.terms.title };
}

export default async function TermosPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale as Locale);

  return (
    <div className="pt-24 pb-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {dict.terms.title}
        </h1>
        <p className="text-sm text-muted-foreground mb-10">
          {dict.terms.lastUpdated}
        </p>

        <div className="prose prose-sm max-w-none text-muted-foreground space-y-8">
          <section>
            <h2 className="text-lg font-bold text-foreground">
              1. Aceitação dos termos
            </h2>
            <p>
              Ao acessar e utilizar este site, você concorda com estes Termos de
              Uso. Se não concordar, por favor não utilize o site.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              2. Condições de uso
            </h2>
            <p>
              Este site tem caráter informativo e comercial. As informações
              disponibilizadas são de responsabilidade de Laura Nobre (CNPJ:
              __CNPJ__) e podem ser alteradas sem aviso prévio.
            </p>
            <p>
              É vedado reproduzir, copiar ou distribuir o conteúdo deste site
              sem autorização expressa e por escrito.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              3. Propriedade intelectual
            </h2>
            <p>
              Todo o conteúdo exibido — incluindo textos, imagens, logos,
              identidades visuais, posts e apresentações — é de propriedade
              exclusiva de Laura Nobre ou de seus clientes, quando exibido com
              autorização. É protegido pela legislação de direitos autorais
              brasileira.
            </p>
            <p>
              Os trabalhos exibidos no portfólio foram criados pela designer e
              são de propriedade intelectual dela, salvo quando indicado
              explicitamente o contrário.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              4. Isenção de responsabilidade
            </h2>
            <p>
              Este site é fornecido &quot;como está&quot;, sem garantias de qualquer
              natureza. Laura Nobre não se responsabiliza por danos decorrentes
              do uso ou da impossibilidade de uso do site ou das informações
              nele contidas.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              5. Links externos
            </h2>
            <p>
              Este site pode conter links para sites de terceiros. Laura Nobre
              não tem controle sobre o conteúdo desses sites e não se
              responsabiliza por eles.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-foreground">
              6. Legislação aplicável
            </h2>
            <p>
              Estes termos são regidos pela legislação brasileira. Qualquer
              disputa será resolvida no foro da comarca da sede da empresa.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
