import React, { useState, useEffect } from 'react';
import { ShieldCheck, FileText, X, Scale, Lock } from 'lucide-react';

export const VERSAO_TERMOS = '1.0 - 2026';

interface ModalLegalProps {
  abaInicial?: 'termos' | 'privacidade';
  onClose: () => void;
}

export const ModalDocumentosLegais: React.FC<ModalLegalProps> = ({
  abaInicial = 'termos',
  onClose,
}) => {
  const [aba, setAba] = useState<'termos' | 'privacidade'>(abaInicial);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="bg-[#111C33] border border-[#E5C158]/40 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col text-slate-200 shadow-2xl">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700/80">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-[#E5C158]" />
            <h2 className="font-bold text-white text-base">
              Conformidade Legal, Termos e Privacidade (LGPD)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Abas */}
        <div className="flex border-b border-slate-700/80 px-5 pt-2 gap-4 text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setAba('termos')}
            className={`pb-2.5 font-semibold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              aba === 'termos'
                ? 'border-[#E5C158] text-[#E5C158]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            Termos de Uso
          </button>
          <button
            type="button"
            onClick={() => setAba('privacidade')}
            className={`pb-2.5 font-semibold border-b-2 transition cursor-pointer flex items-center gap-1.5 ${
              aba === 'privacidade'
                ? 'border-[#E5C158] text-[#E5C158]'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Política de Privacidade (LGPD)
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm leading-relaxed text-slate-300">
          {aba === 'termos' ? (
            <>
              <p className="text-[11px] text-slate-400">
                Versão vigente: <strong>{VERSAO_TERMOS}</strong>
              </p>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">1. Objeto e Natureza Educacional</h3>
                <p>
                  O <strong>Aprova Direito</strong> é uma plataforma privada de apoio aos estudos
                  para o Exame de Ordem e concursos jurídicos, oferecendo banco de questões
                  comentadas, simulados, cronogramas e tutoria assistida por Inteligência
                  Artificial. A plataforma <strong>não possui vínculo institucional</strong> com a
                  Ordem dos Advogados do Brasil (OAB) ou com a Fundação Getulio Vargas (FGV).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">2. Idade Mínima e Cadastro</h3>
                <p>
                  O uso desta plataforma e a contratação de planos pagos são destinados
                  exclusivamente a pessoas físicas com <strong>18 (dezoito) anos completos ou mais</strong>,
                  plenamente capazes nos termos do Código Civil Brasileiro. Ao se cadastrar, o
                  usuário declara sob as penas da lei preencher esse requisito etário e fornecer
                  dados verídicos.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">3. Uso de Inteligência Artificial e Limitação de Responsabilidade</h3>
                <p>
                  Parte dos comentários, questões inéditas e explicações da tutoria é gerada ou
                  revisada com auxílio de modelos de Inteligência Artificial com base na legislação
                  brasileira. O conteúdo possui finalidade estritamente pedagógica e{' '}
                  <strong>não substitui orientação jurídica profissional</strong> nem dispensa a
                  conferência do texto legal atualizado.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">4. Assinaturas, Cancelamento e Direito de Arrependimento (CDC)</h3>
                <p>
                  Os planos pagos são processados de forma segura pela instituição de pagamento{' '}
                  <strong>Asaas</strong>. Nos termos do art. 49 do Código de Defesa do Consumidor,
                  o assinante pode exercer o <strong>direito de arrependimento em até 7 (sete) dias corridos</strong>{' '}
                  após a contratação inicial, com reembolso integral. Após esse prazo, o
                  cancelamento da renovação automática pode ser solicitado a qualquer momento no
                  painel da conta ou pelo suporte, sem multa rescisória.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">5. Propriedade Intelectual e Proibição de Raspagem</h3>
                <p>
                  É proibida a reprodução comercial, revenda, compartilhamento de login ou extração
                  automatizada (scraping) do banco de questões e materiais da plataforma, sujeitando
                  o infrator ao bloqueio da conta e às medidas cabíveis na Lei de Direitos Autorais
                  (Lei nº 9.610/1998).
                </p>
              </section>
            </>
          ) : (
            <>
              <p className="text-[11px] text-slate-400">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD) | Versão{' '}
                <strong>{VERSAO_TERMOS}</strong>
              </p>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">1. Dados Coletados e Finalidade</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    <strong>Dados de cadastro:</strong> nome e e-mail (para autenticação,
                    sincronização de progresso e envio de comunicações de acesso).
                  </li>
                  <li>
                    <strong>Dados de faturamento:</strong> CPF/CNPJ e telefone (coletados apenas na
                    contratação de assinatura para emissão de cobrança e nota fiscal via Asaas).
                  </li>
                  <li>
                    <strong>Dados de desempenho:</strong> histórico de questões resolvidas,
                    simulados e cronograma (para gerar estatísticas personalizadas de estudo).
                  </li>
                </ul>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">2. Bases Legais (Art. 7º da LGPD)</h3>
                <p>
                  Tratamos seus dados com fundamento na <strong>execução de contrato</strong>{' '}
                  (fornecimento da plataforma e gestão da assinatura), no{' '}
                  <strong>cumprimento de obrigação legal/fiscal</strong> e no{' '}
                  <strong>consentimento livre e informado</strong> do titular (para comunicações
                  promocionais opcionais).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">3. Compartilhamento com Operadores</h3>
                <p>
                  Não vendemos nem alugamos dados pessoais. Seus dados são compartilhados apenas
                  com operadores essenciais à operação técnica: <strong>Google Firebase</strong>{' '}
                  (autenticação e banco de dados criptografado), <strong>Vercel</strong>{' '}
                  (hospedagem segura HTTPS) e <strong>Asaas Gestão Financeira S.A.</strong>{' '}
                  (processamento de pagamentos).
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-bold text-white">4. Direitos do Titular e Encarregado (DPO)</h3>
                <p>
                  Você pode, a qualquer momento, solicitar a confirmação de tratamento, acesso,
                  correção, portabilidade ou <strong>exclusão definitiva da sua conta e dados</strong>{' '}
                  diretamente pela área <em>Meu Perfil</em> ou enviando solicitação pelo canal de
                  Suporte do aplicativo.
                </p>
              </section>
            </>
          )}
        </div>

        {/* Rodapé */}
        <div className="px-5 py-3.5 border-t border-slate-700/80 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#E5C158] hover:opacity-90 text-[#111C33] font-bold text-xs sm:text-sm cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export const RodapeLegalLGPD: React.FC = () => {
  const [modalAberto, setModalAberto] = useState<'termos' | 'privacidade' | null>(null);
  const [avisoCookiesAceito, setAvisoCookiesAceito] = useState(true);

  useEffect(() => {
    const aceito = localStorage.getItem('aprova_direito_privacidade_ok');
    if (!aceito) setAvisoCookiesAceito(false);
  }, []);

  const aceitarAviso = () => {
    localStorage.setItem('aprova_direito_privacidade_ok', new Date().toISOString());
    setAvisoCookiesAceito(true);
  };

  return (
    <>
      <footer className="mt-16 border-t border-slate-800/90 bg-[#0B1324] py-6 px-4 text-xs text-slate-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Lock className="w-3.5 h-3.5 text-[#E5C158] shrink-0" />
            <span>
              © {new Date().getFullYear()} Aprova Direito — Uso exclusivo para maiores de 18 anos.
              Plataforma independente (sem vínculo oficial com OAB/FGV).
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setModalAberto('termos')}
              className="hover:text-[#E5C158] underline underline-offset-4 cursor-pointer"
            >
              Termos de Uso
            </button>
            <button
              type="button"
              onClick={() => setModalAberto('privacidade')}
              className="hover:text-[#E5C158] underline underline-offset-4 cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>
          </div>
        </div>
      </footer>

      {!avisoCookiesAceito && (
        <div className="fixed bottom-3 left-3 right-3 z-40 max-w-4xl mx-auto bg-[#111C33] border border-[#E5C158]/50 rounded-2xl p-4 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-200">
          <p className="leading-relaxed">
            Utilizamos armazenamento local e serviços essenciais (Firebase/Asaas) para manter sua
            sessão, salvar seu progresso de estudos e garantir segurança conforme a{' '}
            <button
              type="button"
              onClick={() => setModalAberto('privacidade')}
              className="text-[#E5C158] underline font-semibold cursor-pointer"
            >
              Política de Privacidade (LGPD)
            </button>
            . Uso destinado a maiores de 18 anos.
          </p>
          <button
            type="button"
            onClick={aceitarAviso}
            className="px-4 py-2 rounded-xl bg-[#E5C158] hover:opacity-90 text-[#111C33] font-bold shrink-0 cursor-pointer"
          >
            Ciente e Continuar
          </button>
        </div>
      )}

      {modalAberto && (
        <ModalDocumentosLegais
          abaInicial={modalAberto}
          onClose={() => setModalAberto(null)}
        />
      )}
    </>
  );
};
