import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const FORM_NAME = 'contacto';

const encode = (data) => new URLSearchParams(data).toString();

const inputClass =
  'w-full bg-deep-vacuum border border-ghost/10 rounded-2xl px-5 py-4 text-ghost placeholder:text-ghost/30 focus:outline-none focus:border-plasma transition-colors duration-300';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [fields, setFields] = useState({
    nombre: '',
    email: '',
    whatsapp: '',
    empresa: '',
    proceso: '',
    'bot-field': '',
  });

  const handleChange = (e) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': FORM_NAME, ...fields }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="py-32 w-full max-w-7xl mx-auto px-6 scroll-mt-24">
      <div className="text-center mb-16">
        <p className="font-mono text-plasma text-sm tracking-widest uppercase mb-4">
          [ 04. Contacto ]
        </p>
        <h2 className="text-4xl md:text-6xl font-sans font-bold text-ghost mb-6">
          Agenda tu diagnóstico
        </h2>
        <p className="text-xl md:text-2xl font-serif italic text-ghost/60 max-w-2xl mx-auto">
          Cuéntanos qué proceso te frena. Te respondemos en menos de 24 horas con un plan concreto.
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-graphite border border-ghost/5 rounded-[3rem] p-8 md:p-12">
        {status === 'sent' ? (
          <div className="flex flex-col items-center text-center py-12" role="status">
            <CheckCircle2 className="w-14 h-14 text-plasma mb-6" />
            <h3 className="text-3xl font-sans font-bold text-ghost mb-4">Solicitud recibida.</h3>
            <p className="text-xl font-serif italic text-ghost/60">
              Te escribimos en menos de 24 horas para coordinar la reunión.
            </p>
          </div>
        ) : (
          <form name={FORM_NAME} onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="hidden">
              <label>
                No completar: <input name="bot-field" value={fields['bot-field']} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ghost/50">Nombre</span>
              <input
                className={inputClass}
                type="text"
                name="nombre"
                value={fields.nombre}
                onChange={handleChange}
                autoComplete="name"
                required
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ghost/50">Email</span>
              <input
                className={inputClass}
                type="email"
                name="email"
                value={fields.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ghost/50">WhatsApp (opcional)</span>
              <input
                className={inputClass}
                type="tel"
                name="whatsapp"
                value={fields.whatsapp}
                onChange={handleChange}
                autoComplete="tel"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ghost/50">Empresa o web</span>
              <input
                className={inputClass}
                type="text"
                name="empresa"
                value={fields.empresa}
                onChange={handleChange}
                autoComplete="organization"
              />
            </label>

            <label className="flex flex-col gap-2 md:col-span-2">
              <span className="font-mono text-xs uppercase tracking-wider text-ghost/50">
                ¿Qué proceso te quita más tiempo hoy?
              </span>
              <textarea
                className={`${inputClass} min-h-32 resize-y`}
                name="proceso"
                value={fields.proceso}
                onChange={handleChange}
                required
              />
            </label>

            <div className="md:col-span-2 flex flex-col items-center gap-4 mt-2">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-magnetic px-10 py-5 text-lg w-full md:w-auto disabled:opacity-60 disabled:pointer-events-none"
              >
                <span className="label inline-flex items-center gap-3">
                  {status === 'sending' ? 'Enviando…' : 'Solicitar reunión'}
                  <ArrowRight className="w-5 h-5" />
                </span>
              </button>
              {status === 'error' && (
                <p className="font-mono text-sm text-red-400 text-center" role="alert">
                  No se pudo enviar la solicitud. Inténtalo de nuevo en unos segundos.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
