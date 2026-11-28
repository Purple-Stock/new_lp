import Link from "next/link";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import {
  ACCOUNT_DELETION_PAGE_TITLE,
  ACCOUNT_DELETION_PATH,
  getLegalControllerLine,
  PRIVACY_PATH,
  PRIVACY_PAGE_TITLE,
} from "@/lib/legal-pages";
import { buildPageMetadata } from "@/lib/metadata";
import { SITE_CONTACT } from "@/lib/site";

export const metadata = buildPageMetadata({
  title: ACCOUNT_DELETION_PAGE_TITLE,
  description:
    "Como solicitar a exclusão da conta Purple Stock e dos dados associados ao seu time, incluindo o que é apagado e o que é retido por obrigação legal.",
  path: ACCOUNT_DELETION_PATH,
});

export default function ExclusaoDeContaPage() {
  return (
    <div className="ps-landing-canvas min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
        <h1 className="text-3xl font-bold text-slate-900">
          {ACCOUNT_DELETION_PAGE_TITLE}
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600">
          Esta página explica como pedir a exclusão da sua conta no Purple Stock
          e dos dados associados a ela. Controlador: {getLegalControllerLine()}
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          Como solicitar a exclusão
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-slate-600">
          <li>
            Envie um e-mail para{" "}
            <a
              className="text-violet-700 hover:underline"
              href={`mailto:${SITE_CONTACT.email}?subject=Exclus%C3%A3o%20de%20conta%20Purple%20Stock`}
            >
              {SITE_CONTACT.email}
            </a>{" "}
            com o assunto{" "}
            <strong className="font-semibold text-slate-900">
              Exclusão de conta Purple Stock
            </strong>
            .
          </li>
          <li>
            No corpo do e-mail, informe o endereço de e-mail usado para entrar
            no Purple Stock e o nome do time (empresa) ao qual a conta pertence.
          </li>
          <li>
            Respondemos confirmando o recebimento do pedido em até 5 dias úteis
            e concluímos a exclusão em até 30 dias corridos.
          </li>
        </ol>
        <p className="mt-4 leading-relaxed text-slate-600">
          A exclusão também pode ser solicitada dentro do próprio app, na área
          de configurações do time, enquanto a conta estiver ativa.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          O que é excluído
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-600">
          <li>
            Seu cadastro de usuário: nome, e-mail e senha (armazenada com hash).
          </li>
          <li>
            Os dados do time que você administra, quando não houver outro
            administrador: itens, localizações, saldos por local, movimentações
            de estoque, etiquetas e QR codes gerados.
          </li>
          <li>
            Fotos de itens enviadas por você e armazenadas no nosso storage.
          </li>
          <li>Tokens de sessão e preferências de interface.</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          O que é retido
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          Mantemos registros fiscais e financeiros ligados a assinaturas pelo
          prazo exigido pela legislação brasileira, mesmo após a exclusão da
          conta. Esses registros são limitados ao necessário para cumprir a
          obrigação legal e não são usados para outras finalidades. Nenhum dado
          de estoque ou de item permanece após a exclusão.
        </p>

        <h2 className="mt-8 text-xl font-semibold text-slate-900">
          Exclusão parcial
        </h2>
        <p className="mt-3 leading-relaxed text-slate-600">
          Se você quer apagar apenas parte dos dados, sem encerrar a conta — por
          exemplo, remover itens ou uma localização específica —, faça isso
          diretamente no app. Se preferir, escreva para o mesmo e-mail
          descrevendo o que deve ser apagado.
        </p>

        <p className="mt-6 text-sm text-slate-500">
          Também leia a{" "}
          <Link href={PRIVACY_PATH} className="text-violet-700 hover:underline">
            {PRIVACY_PAGE_TITLE}
          </Link>
          .
        </p>
      </main>
      <Footer />
    </div>
  );
}
