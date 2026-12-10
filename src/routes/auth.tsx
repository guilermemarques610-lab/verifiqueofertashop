import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { z } from 'zod';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { StoreShell } from '@/components/store/StoreShell';
import { pageHead } from '@/lib/metadata';
export const Route = createFileRoute('/auth')({ validateSearch: z.object({ recovery: z.string().optional() }), head: () => pageHead('Acesso ao painel', 'Entre com seu e-mail para acessar o painel da Lar Achadinhos.'), component: AuthPage });
function AuthPage() {
  const navigate = useNavigate();
  const { recovery } = Route.useSearch();
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>(recovery ? 'reset' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const submit = async (event: React.SubmitEvent) => {
    event.preventDefault(); setBusy(true); setMessage('');
    try {
      if (recovery) { const { error } = await supabase.auth.updateUser({ password }); if (error) throw error; setMessage('Senha atualizada. Você já pode entrar.'); }
      else if (mode === 'signup') { const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin + '/auth' } }); if (error) throw error; setMessage('Confirme seu e-mail no link que enviamos. Depois, entre com sua senha.'); }
      else if (mode === 'reset') { const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/auth?recovery=1' }); if (error) throw error; setMessage('Se o e-mail estiver cadastrado, você receberá um link para definir uma nova senha.'); }
      else { const { error } = await supabase.auth.signInWithPassword({ email, password }); if (error) throw error; await navigate({ to: '/admin' }); }
    } catch (error) { const text = error instanceof Error ? error.message : 'Não foi possível continuar.'; setMessage(text.includes('Invalid login') ? 'E-mail ou senha incorretos.' : text); }
    finally { setBusy(false); }
  };
  return <StoreShell title="Painel da loja"><form onSubmit={submit} className="space-y-4 px-6 py-8"><h2 className="text-lg font-semibold">{recovery ? 'Definir nova senha' : mode === 'signup' ? 'Criar sua conta' : mode === 'reset' ? 'Recuperar acesso' : 'Entrar'}</h2>{!recovery && <label className="block text-sm">E-mail<input type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3" /></label>}{(mode !== 'reset' || recovery) && <label className="block text-sm">Senha<input type="password" minLength={8} autoComplete={mode === 'signup' || recovery ? 'new-password' : 'current-password'} required value={password} onChange={event => setPassword(event.target.value)} className="mt-1 h-11 w-full rounded-md border border-input bg-background px-3" /></label>}<Button type="submit" disabled={busy} className="w-full">{busy ? 'Aguarde…' : recovery ? 'Salvar senha' : mode === 'signup' ? 'Criar conta' : mode === 'reset' ? 'Enviar link' : 'Entrar'}</Button>{message && <p role="status" className="text-sm leading-relaxed text-muted-foreground">{message}</p>}{!recovery && <div className="flex flex-wrap justify-between gap-2"><Button variant="link" size="sm" onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setMessage(''); }}>{mode === 'login' ? 'Criar conta' : 'Já tenho uma conta'}</Button><Button variant="link" size="sm" onClick={() => { setMode('reset'); setMessage(''); }}>Esqueci minha senha</Button></div>}</form></StoreShell>;
}
