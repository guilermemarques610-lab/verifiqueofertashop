import { maskTelefone } from "./checkout-shared";
import { maskCep } from "./checkout-shared";
import { maskCpfCnpj } from "./checkout-shared";
import { ttkInput } from "./checkout-shared";
import { Field } from "./checkout-shared";
import { FieldLabel } from "./checkout-shared";
import type { useCheckoutModel } from "./checkout-model";
type Model = ReturnType<typeof useCheckoutModel>;
export function CheckoutPart3({ model }: { model: Model }) {
  const { placed, saved, passo, setAddressOpen, avisoEndereco, addressOpen, setAvisoEndereco, form, errors, setField, blurField, lookupCep, cepMsg, salvarEndereco } = model;
  return (<>

      {/* AVISO FIXO: preencher endereço (não pode ser dispensado) */}
      {avisoEndereco && !saved && !placed && !addressOpen && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center bg-black/55 px-6">
          <div className="w-full max-w-sm rounded-2xl bg-background p-6 text-center shadow-2xl">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-teal-soft text-teal-strong">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h2 className="mt-4 text-[17px] font-bold leading-snug">
              Preencha agora as informações do seu endereço para receber a sua compra
            </h2>
            <p className="mt-2 text-[13px] text-muted-foreground">
              Leva menos de 1 minuto e é só preencher uma vez.
            </p>
            <button
              onClick={() => {
                setAvisoEndereco(false);
                passo("Etapa:aviso_endereco_clicado");
                passo("Etapa:endereco_aberto");
                setAddressOpen(true);
              }}
              className="mt-5 w-full rounded-full bg-success py-3.5 text-[15px] font-bold text-white shadow-lg"
            >
              Preencher endereço
            </button>
          </div>
        </div>
      )}

      {/* TELA DE ENDEREÇO */}
      {addressOpen && (
        <div role="dialog" aria-modal="true" aria-label="Endereço de envio" className="fixed inset-0 z-[300] bg-page">
          <div className="mx-auto flex h-full max-w-md flex-col">
            <div className="flex h-12 shrink-0 items-center border-b border-muted bg-background px-4">
              <button
                aria-label="Fechar"
                onClick={() => setAddressOpen(false)}
                className="py-2 pr-2"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <h2 className="mr-7 flex-1 text-center text-[15px] font-bold">
                Adicionar o novo endereço
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto pb-5">
              <div className="px-4 pb-1.5 pt-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Informações de contato
                </p>
              </div>
              <div className="bg-background">
                <Field
                  id="nome"
                  label="Nome completo"
                  placeholder="Ex.: Maria Silva"
                  value={form.nome}
                  error={errors.nome}
                  onChange={(v) => setField("nome", v)}
                  onBlur={() => blurField("nome")}
                />
                <div className="border-b border-muted px-4 py-3">
                  <FieldLabel htmlFor="telefone">Número de telefone (WhatsApp)</FieldLabel>
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 text-sm font-medium">BR +55</span>
                    <span className="h-5 w-px shrink-0 bg-border" />
                    <input
                      id="telefone"
                      type="tel"
                      inputMode="numeric"
                      placeholder="Ex.: (11) 98765-4321"
                      className="w-full border-0 bg-transparent p-0 py-2 text-[15px] outline-none placeholder:text-muted-foreground/80"
                      value={form.telefone}
                      onChange={(e) => setField("telefone", maskTelefone(e.target.value))}
                      onBlur={() => blurField("telefone")}
                    />
                  </div>
                  {errors.telefone && (
                    <small className="mt-1 block text-[11px] font-medium text-destructive">{errors.telefone}</small>
                  )}
                </div>
                <Field
                  id="email"
                  type="email"
                  label="E-mail"
                  placeholder="Ex.: maria@gmail.com"
                  value={form.email}
                  error={errors.email}
                  onChange={(v) => setField("email", v)}
                  onBlur={() => blurField("email")}
                  last
                />
              </div>

              <div className="px-4 pb-1.5 pt-3">
                <p className="text-xs font-medium text-muted-foreground">
                  Informações de endereço
                </p>
              </div>
              <div className="bg-background">
                <div className="border-b border-muted px-4 py-3">
                  <FieldLabel htmlFor="cep">CEP</FieldLabel>
                  <input
                    id="cep"
                    inputMode="numeric"
                    maxLength={9}
                    placeholder="Ex.: 01001-000"
                    className={ttkInput}
                    value={form.cep}
                    onChange={(e) => {
                      const masked = maskCep(e.target.value);
                      setField("cep", masked);
                      void lookupCep(masked);
                    }}
                    onBlur={() => {
                      blurField("cep");
                      void lookupCep(form.cep);
                    }}
                  />
                  {cepMsg && (
                    <small
                      className={`mt-1 block text-[11px] ${
                        cepMsg.kind === "ok"
                          ? "text-success"
                          : cepMsg.kind === "error"
                            ? "text-destructive"
                            : "text-muted-foreground"
                      }`}
                    >
                      {cepMsg.text}
                    </small>
                  )}
                  {errors.cep && (
                    <small className="mt-1 block text-[11px] font-medium text-destructive">{errors.cep}</small>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4 border-b border-muted px-4 py-3">
                  <div>
                    <FieldLabel htmlFor="estado">Estado / UF</FieldLabel>
                    <input
                      id="estado"
                      maxLength={2}
                      placeholder="Ex.: SP"
                      className={`${ttkInput} uppercase`}
                      value={form.estado}
                      onChange={(e) => setField("estado", e.target.value.toUpperCase())}
                      onBlur={() => blurField("estado")}
                    />
                    {errors.estado && (
                      <small className="block text-[11px] font-medium text-destructive">{errors.estado}</small>
                    )}
                  </div>
                  <div>
                    <FieldLabel htmlFor="cidade">Cidade</FieldLabel>
                    <input
                      id="cidade"
                      placeholder="Ex.: São Paulo"
                      className={ttkInput}
                      value={form.cidade}
                      onChange={(e) => setField("cidade", e.target.value)}
                      onBlur={() => blurField("cidade")}
                    />
                    {errors.cidade && (
                      <small className="block text-[11px] font-medium text-destructive">{errors.cidade}</small>
                    )}
                  </div>
                </div>
                <Field
                  id="bairro"
                  label="Bairro / Distrito"
                  placeholder="Ex.: Centro"
                  value={form.bairro}
                  error={errors.bairro}
                  onChange={(v) => setField("bairro", v)}
                  onBlur={() => blurField("bairro")}
                />
                <Field
                  id="endereco"
                  label="Endereço (rua, avenida...)"
                  placeholder="Ex.: Rua das Flores"
                  value={form.endereco}
                  error={errors.endereco}
                  onChange={(v) => setField("endereco", v)}
                  onBlur={() => blurField("endereco")}
                />
                <Field
                  id="numero"
                  label="Número da residência"
                  placeholder={'Ex.: 123 — escreva "s/n" se não tiver'}
                  value={form.numero}
                  error={errors.numero}
                  onChange={(v) => setField("numero", v)}
                  onBlur={() => blurField("numero")}
                />
                <Field
                  id="complemento"
                  label="Complemento (opcional)"
                  placeholder="Ex.: Apto 42, Bloco B"
                  value={form.complemento}
                  onChange={(v) => setField("complemento", v)}
                  last
                />
              </div>

              <div className="px-4 pb-1.5 pt-3">
                <p className="text-xs font-medium text-muted-foreground">Informações fiscais</p>
              </div>
              <div className="bg-background">
                <div className="border-b border-muted px-4 py-3">
                  <FieldLabel htmlFor="cpf">CPF / CNPJ</FieldLabel>
                  <input
                    id="cpf"
                    inputMode="numeric"
                    maxLength={18}
                    placeholder="Ex.: 123.456.789-09"
                    className={ttkInput}
                    value={form.cpf}
                    onChange={(e) => setField("cpf", maskCpfCnpj(e.target.value))}
                    onBlur={() => blurField("cpf")}
                  />
                  {errors.cpf && (
                    <small className="block text-[11px] font-medium text-destructive">{errors.cpf}</small>
                  )}
                </div>
                <div className="px-4 py-3">
                  <p className="text-xs text-muted-foreground">
                    Necessário para gerar o Pix.
                  </p>
                </div>
              </div>

              <p className="px-6 py-4 text-center text-xs leading-relaxed text-muted-foreground">
                Leia a <strong>Política de privacidade</strong> para saber mais sobre como usamos
                suas informações pessoais.
              </p>
            </div>

            <div className="shrink-0 bg-background px-4 pb-7 pt-3 shadow-[0_-2px_12px_rgba(0,0,0,.08)]">
              <button
                onClick={salvarEndereco}
                className="w-full rounded-full bg-brand py-4 text-base font-bold text-brand-foreground"
              >
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}</>);
}
