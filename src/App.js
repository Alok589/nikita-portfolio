import React, { useState } from "react";

// Nikita — Clinical Psychologist (RCI-approved) — One-page portfolio with warm palette
// Notes:
// - TailwindCSS classes used for styling
// - Replace placeholder links/images as needed
// - Booking form is client-side; wire it to your backend or a scheduling tool later
// - Includes JSON-LD SEO markup for a HealthProfessional / Psychologist

export default function NikitaClinicalPortfolio() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    language: "English",
    modality: "Online",
    service: "Therapy Session",
    concerns: "",
    day: "",
    time: "",
    payment: "UPI",
  });

  const times = [
    "09:00", "10:00", "11:00", "12:00",
    "14:00", "15:00", "16:00", "17:00",
  ];

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const services = [
    { title: "Individual Therapy", desc: "CBT • DBT • ACT • Schema • Grief Therapy", icon: "🧠" },
    { title: "Psychological Assessment", desc: "IQ • Personality • Neuropsychological", icon: "📊" },
    { title: "Guidance & Career Counselling", desc: "School • Career • Personal–Social", icon: "🎯" },
    { title: "Psychoeducation & Support", desc: "Coping skills • Mindfulness • Family consults", icon: "🌿" },
  ];

  const approaches = ["CBT", "DBT", "ACT", "Schema Therapy", "Mindfulness", "Supportive Psychotherapy"];

  const conditions = [
    "Anxiety", "Depression", "Stress & Burnout", "Grief", "Trauma-related concerns",
    "Dissociative symptoms", "Personality concerns", "Adolescent issues", "Relationship difficulties",
  ];

  const badges = ["RCI-approved", "Confidential", "Evidence-based", "Trauma-informed", "English • Hindi"];

  function update(k, v){ setForm({ ...form, [k]: v}); }

  function submit(e){
    e?.preventDefault();
    // For now, we log the form. Replace with API call or scheduling platform webhook.
    console.log("New appointment request", form);
    alert("Thank you! Your appointment request has been recorded. We'll contact you to confirm.");
    setOpen(false); setStep(1);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-rose-50 to-amber-100 text-stone-800">
      {/* SEO Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HealthProfessional",
          "name": "Nikita Tanwar",
          "description": "RCI-approved Clinical Psychologist providing evidence-based therapy (CBT, DBT, ACT, Schema) and psychological assessments.",
          "medicalSpecialty": ["ClinicalPsychology"],
          "areaServed": "India",
          "availableService": services.map(s => s.title),
          "availableLanguage": ["English", "Hindi"],
          "sameAs": [],
          "email": "mailto:nikitatanwar132000@gmail.com",
          "telephone": "+91-7976103678"
        })
      }} />

      {/* Nav */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-amber-200">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-rose-300/70 grid place-items-center text-white text-lg shadow">
              NT
            </div>
            <span className="font-semibold tracking-tight">Nikita Tanwar, M.Phil (Clinical Psychology)</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm">
            <a href="#services" className="hover:text-rose-600">Services</a>
            <a href="#approach" className="hover:text-rose-600">Approach</a>
            <a href="#about" className="hover:text-rose-600">About</a>
            <a href="#fees" className="hover:text-rose-600">Fees</a>
            <a href="#contact" className="hover:text-rose-600">Contact</a>
          </div>
          <button onClick={()=>setOpen(true)} className="rounded-2xl bg-rose-500 text-white px-4 py-2 shadow hover:bg-rose-600">Book a Session</button>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pt-12 pb-10 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <p className="text-xs uppercase tracking-wider text-rose-600 font-semibold">Warm • Confidential • Evidence-based</p>
          <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">
            Healing that feels <span className="text-rose-600">safe</span>, growth that feels <span className="underline decoration-amber-400">possible</span>.
          </h1>
          <p className="mt-4 text-stone-700 max-w-prose">
            I’m <span className="font-semibold">Nikita Tanwar</span>, an RCI-approved Clinical Psychologist supporting adolescents and adults
            through anxiety, depression, grief, trauma-related and personality concerns. I use CBT, DBT, ACT and Schema Therapy to help you build durable change.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {badges.map(b => (
              <span key={b} className="text-xs rounded-full bg-white/70 border border-amber-200 px-3 py-1 shadow-sm">{b}</span>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <button onClick={()=>setOpen(true)} className="rounded-xl bg-rose-500 text-white px-5 py-3 shadow hover:bg-rose-600">Start Therapy</button>
            <a href="#services" className="rounded-xl bg-white px-5 py-3 border border-stone-200 shadow hover:border-rose-300">Explore Services</a>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[4/3] rounded-3xl bg-gradient-to-tr from-rose-200 via-amber-200 to-rose-100 shadow-lg">
            {/* Replace with a portrait or calming illustration */}
            <div className="absolute inset-0 grid place-items-center text-stone-600">
              <div className="text-center">
                <div className="text-7xl">🌸</div>
                <p className="mt-2">Space to breathe, space to grow.</p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-white border border-amber-200 rounded-2xl px-4 py-3 shadow">
            <p className="text-sm">Available <span className="font-medium">Online</span> • English & Hindi</p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Services</h2>
        <p className="text-stone-600 mt-1">Tailored, evidence-based care for your unique needs.</p>
        <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl bg-white border border-amber-200 p-5 shadow-sm hover:shadow-md transition">
              <div className="text-3xl">{s.icon}</div>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="text-sm text-stone-600 mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Approach & Conditions */}
      <section id="approach" className="mx-auto max-w-6xl px-4 py-12 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Therapeutic Approach</h2>
          <p className="text-stone-600 mt-1">Collaborative, compassionate, and goal-oriented.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {approaches.map(a => (
              <span key={a} className="text-xs rounded-full bg-rose-100/70 px-3 py-1 border border-rose-200">{a}</span>
            ))}
          </div>
          <ul className="mt-4 list-disc pl-6 text-stone-700 space-y-1">
            <li>Structured assessments and clear case formulations</li>
            <li>Skills training for emotion regulation, mindfulness, and distress tolerance</li>
            <li>Homework and practice between sessions to grow real-life change</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold">What I Can Help With</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {conditions.map(c => (
              <div key={c} className="rounded-xl bg-white border border-amber-200 px-3 py-2 text-sm">{c}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessments */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-white border border-amber-200 p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Psychological Assessments</h2>
          <p className="text-stone-600 mt-1">IQ • Personality • Neuropsychological • MSE • Diagnostic formulation</p>
          <p className="mt-3 text-sm text-stone-700">You’ll receive a clear, clinically written report with interpretations and recommendations.</p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-4 py-12 grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold">About Nikita</h2>
          <p className="mt-2 text-stone-700 leading-relaxed">
            I’m an M.Phil. Clinical Psychology trainee at Mahatma Gandhi Hospital, Jaipur, with hands-on experience across OPD/IPD settings in assessments, therapy and case management. I’ve trained at SGT Hospital and Civil Hospital (Gurugram), and I bring a research-informed lens to therapy, including work on dissociative disorders.
          </p>
          <div className="mt-5 grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <h3 className="font-semibold">Education</h3>
              <ul className="mt-2 text-sm text-stone-700 space-y-1">
                <li>M.Phil. Clinical Psychology — Mahatma Gandhi Hospital (RCI-approved)</li>
                <li>PG Diploma — Guidance & Counselling, Jamia Millia Islamia</li>
                <li>M.Sc. Clinical Psychology — SGT University</li>
                <li>B.A. (Psychology) — Nightingale College for Girls</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <h3 className="font-semibold">Certifications & Research</h3>
              <ul className="mt-2 text-sm text-stone-700 space-y-1">
                <li>Psychological First Aid — Johns Hopkins (Coursera)</li>
                <li>Intro to Abnormal Psychology — Wesleyan (Coursera)</li>
                <li>Thesis: Distress Tolerance Skills Training in Dissociative Disorders</li>
                <li>Publication: Clothing Preference & Psychological Elements (2023)</li>
              </ul>
            </div>
          </div>
        </div>
        <aside className="lg:col-span-1">
          <div className="rounded-2xl bg-white border border-amber-200 p-5 shadow-sm">
            <h3 className="font-semibold">Quick Info</h3>
            <ul className="mt-2 text-sm text-stone-700 space-y-2">
              <li><span className="font-medium">RCI-approved</span> Clinical Psychologist</li>
              <li>Languages: English • Hindi</li>
              <li>Remote/Online available</li>
              <li>Contact: <a className="underline" href="mailto:nikitatanwar132000@gmail.com">nikitatanwar132000@gmail.com</a></li>
              <li>Phone: <a className="underline" href="tel:+917976103678">+91 7976103678</a></li>
            </ul>
            <button onClick={()=>setOpen(true)} className="mt-4 w-full rounded-xl bg-rose-500 text-white px-4 py-2 shadow hover:bg-rose-600">Book Now</button>
          </div>
        </aside>
      </section>

      {/* Fees & Payment */}
      <section id="fees" className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-white border border-amber-200 p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Fees & Payment</h2>
          <p className="text-stone-700 mt-2">Transparent, simple pricing. Sliding-scale slots may be available on request.</p>
          <div className="mt-4 grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-stone-200 p-5">
              <h3 className="font-semibold">Therapy Session</h3>
              <p className="text-sm text-stone-600">50 minutes • Individual</p>
              <p className="mt-2 text-2xl font-bold">₹ —</p>
              <button onClick={()=>setOpen(true)} className="mt-3 rounded-xl bg-rose-500 text-white px-4 py-2 w-full">Book</button>
            </div>
            <div className="rounded-2xl border border-stone-200 p-5">
              <h3 className="font-semibold">Assessment Package</h3>
              <p className="text-sm text-stone-600">Report + Feedback session</p>
              <p className="mt-2 text-2xl font-bold">₹ —</p>
              <button onClick={()=>setOpen(true)} className="mt-3 rounded-xl bg-rose-500 text-white px-4 py-2 w-full">Enquire</button>
            </div>
            <div className="rounded-2xl border border-stone-200 p-5">
              <h3 className="font-semibold">Guidance Counselling</h3>
              <p className="text-sm text-stone-600">School • Career • Personal-social</p>
              <p className="mt-2 text-2xl font-bold">₹ —</p>
              <button onClick={()=>setOpen(true)} className="mt-3 rounded-xl bg-rose-500 text-white px-4 py-2 w-full">Book</button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-stone-300 px-3 py-1 bg-stone-50">Pay via UPI</span>
            <span className="rounded-full border border-stone-300 px-3 py-1 bg-stone-50">Pay via PayPal</span>
          </div>
        </div>
      </section>

      {/* Testimonials (placeholder) */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl font-bold">Kind words</h2>
        <p className="text-stone-600 mt-1">To protect privacy, testimonials are anonymised.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="rounded-2xl bg-white border border-amber-200 p-5 shadow-sm">
              <p className="text-stone-700 italic">“I felt heard and supported from day one. The skills I learned are helping me every week.”</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="rounded-3xl bg-gradient-to-r from-rose-200 to-amber-200 p-8 text-center shadow">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to feel lighter and more in control?</h2>
          <p className="mt-2">Let’s take the first step together. Your story is safe here.</p>
          <button onClick={()=>setOpen(true)} className="mt-5 rounded-2xl bg-rose-600 text-white px-6 py-3 shadow hover:bg-rose-700">Book your first session</button>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="mt-6 border-t border-amber-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold">Contact</h3>
            <p className="text-sm mt-2">Email: <a className="underline" href="mailto:nikitatanwar132000@gmail.com">nikitatanwar132000@gmail.com</a></p>
            <p className="text-sm">Phone: <a className="underline" href="tel:+917976103678">+91 7976103678</a></p>
          </div>
          <div>
            <h3 className="font-semibold">Office Hours</h3>
            <p className="text-sm mt-2">Mon–Sat • By appointment</p>
            <p className="text-sm">Online therapy available</p>
          </div>
          <div>
            <h3 className="font-semibold">Emergency</h3>
            <p className="text-sm mt-2">This service is not for emergencies. If you’re in immediate danger, please contact your local emergency number or visit the nearest hospital.</p>
          </div>
        </div>
        <div className="text-center text-xs text-stone-500 pb-8">© {new Date().getFullYear()} Nikita Tanwar • All rights reserved</div>
      </footer>

      {/* Booking Modal */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/40 grid place-items-center p-4" onClick={()=>setOpen(false)}>
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-xl border border-amber-200 overflow-hidden" onClick={e=>e.stopPropagation()}>
            <div className="p-4 border-b border-stone-200 flex items-center justify-between">
              <h3 className="font-semibold">Book an Appointment</h3>
              <button onClick={()=>setOpen(false)} className="rounded-full px-3 py-1 text-stone-600 hover:bg-stone-100">✕</button>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-center gap-2 text-xs mb-4">
                {[1,2,3].map(n => (
                  <div key={n} className={`h-2 w-24 rounded-full ${step>=n ? 'bg-rose-500' : 'bg-stone-200'}`}></div>
                ))}
              </div>

              {step === 1 && (
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="Full Name" value={form.name} onChange={v=>update('name', v)} />
                  <Input label="Email" type="email" value={form.email} onChange={v=>update('email', v)} />
                  <Input label="Phone" value={form.phone} onChange={v=>update('phone', v)} />
                  <Select label="Preferred Language" value={form.language} onChange={v=>update('language', v)} options={["English","Hindi"]} />
                  <Select label="Modality" value={form.modality} onChange={v=>update('modality', v)} options={["Online","In-person (when available)"]} />
                  <Select label="Service" value={form.service} onChange={v=>update('service', v)} options={["Therapy Session","Assessment","Guidance & Career Counselling"]} />
                  <TextArea className="md:col-span-2" label="Primary concerns / goals" value={form.concerns} onChange={v=>update('concerns', v)} />
                  <div className="md:col-span-2 flex justify-end">
                    <button onClick={()=>setStep(2)} className="rounded-xl bg-rose-500 text-white px-5 py-2">Next</button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h4 className="font-medium">Choose a day</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {days.map(d => (
                      <button key={d} onClick={()=>update('day', d)} className={`px-3 py-1 rounded-full border ${form.day===d? 'bg-rose-500 text-white border-rose-500':'bg-white border-stone-300'}`}>{d}</button>
                    ))}
                  </div>
                  <h4 className="font-medium mt-4">Choose a time (IST)</h4>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {times.map(t => (
                      <button key={t} onClick={()=>update('time', t)} className={`px-3 py-1 rounded-full border ${form.time===t? 'bg-rose-500 text-white border-rose-500':'bg-white border-stone-300'}`}>{t}</button>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between">
                    <button onClick={()=>setStep(1)} className="rounded-xl border px-4 py-2">Back</button>
                    <button onClick={()=>setStep(3)} className="rounded-xl bg-rose-500 text-white px-5 py-2">Next</button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <form onSubmit={submit} className="space-y-4">
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-sm">
                    <p className="font-medium">Confirm details</p>
                    <ul className="mt-2 grid grid-cols-2 gap-2">
                      <li><span className="text-stone-500">Name:</span> {form.name||'—'}</li>
                      <li><span className="text-stone-500">Email:</span> {form.email||'—'}</li>
                      <li><span className="text-stone-500">Phone:</span> {form.phone||'—'}</li>
                      <li><span className="text-stone-500">Language:</span> {form.language}</li>
                      <li><span className="text-stone-500">Modality:</span> {form.modality}</li>
                      <li><span className="text-stone-500">Service:</span> {form.service}</li>
                      <li><span className="text-stone-500">Day:</span> {form.day||'—'}</li>
                      <li><span className="text-stone-500">Time:</span> {form.time||'—'} IST</li>
                    </ul>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Payment method</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["UPI","PayPal","Pay on Invoice"].map(p => (
                        <button key={p} type="button" onClick={()=>update('payment', p)} className={`px-3 py-1 rounded-full border ${form.payment===p? 'bg-rose-500 text-white border-rose-500':'bg-white border-stone-300'}`}>{p}</button>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-stone-500">Secure payment link will be shared upon confirmation.</p>
                  </div>
                  <div className="flex justify-between">
                    <button type="button" onClick={()=>setStep(2)} className="rounded-xl border px-4 py-2">Back</button>
                    <button type="submit" className="rounded-xl bg-rose-600 text-white px-5 py-2">Request Booking</button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Input({label, value, onChange, type='text'}){
  return (
    <label className="text-sm">
      <span className="block text-stone-700 mb-1">{label}</span>
      <input type={type} value={value} onChange={e=>onChange(e.target.value)}
        className="w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300" />
    </label>
  );
}

function Select({label, value, onChange, options}){
  return (
    <label className="text-sm">
      <span className="block text-stone-700 mb-1">{label}</span>
      <select value={value} onChange={e=>onChange(e.target.value)}
        className="w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white">
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function TextArea({label, value, onChange, className=''}){
  return (
    <label className={`text-sm ${className}`}>
      <span className="block text-stone-700 mb-1">{label}</span>
      <textarea value={value} onChange={e=>onChange(e.target.value)} rows={4}
        className="w-full rounded-xl border border-stone-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-300"></textarea>
    </label>
  );
}
