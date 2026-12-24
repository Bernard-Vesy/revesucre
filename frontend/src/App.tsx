import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { z } from 'zod'
import './App.css'

function localDateString() {
  const date = new Date()
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset())
  return date.toISOString().slice(0, 10)
}

const inquirySchema = z.object({
  first_name: z.string().trim().min(1, 'Indiquez votre prénom.').max(80),
  last_name: z.string().trim().min(1, 'Indiquez votre nom.').max(80),
  email: z.email('Saisissez une adresse e-mail valide.'),
  phone: z.string().trim().min(7, 'Indiquez un numéro de téléphone valide.').max(30),
  event_type: z.enum(['wedding', 'corporate', 'birthday', 'family', 'other'], {
    error: 'Choisissez le type de votre événement.',
  }),
  event_date: z.string().min(1, 'Indiquez la date de votre événement.')
    .refine((value) => !value || value >= localDateString(), 'Choisissez une date à venir.'),
  portions: z.number({ error: 'Indiquez le nombre de portions.' }).int().min(1).max(10000),
  location: z.string().trim().min(2, 'Indiquez le lieu de votre événement.').max(200),
  description: z.string().trim().min(20, 'Décrivez votre projet en quelques mots.').max(3000),
  budget: z.string().trim().min(1, 'Indiquez votre budget ou précisez qu’il reste à définir.').max(120),
  preferred_contact: z.enum(['email', 'phone'], {
    error: 'Choisissez votre mode de contact préféré.',
  }),
  company_name: z.string().trim().max(120),
  delivery_notes: z.string().trim().max(1000),
  privacy_consent: z.boolean().refine(Boolean, 'Votre accord est nécessaire pour envoyer votre demande.'),
  website: z.string().max(0).optional(),
})

type InquiryValues = z.infer<typeof inquirySchema>
const copyrightYear = new Date().getFullYear()

const initialValues: InquiryValues = {
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  event_type: 'wedding',
  event_date: '',
  portions: 1,
  location: '',
  description: '',
  budget: '',
  preferred_contact: 'email',
  company_name: '',
  delivery_notes: '',
  privacy_consent: false,
  website: '',
}

const eventLabels: Record<string, string> = {
  wedding: 'Mariage',
  corporate: 'Événement d’entreprise',
  birthday: 'Anniversaire',
  family: 'Fête de famille',
  other: 'Autre occasion',
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <Link aria-label="Rêve Sucré, accueil" className="wordmark" to="/" onClick={closeMenu}>
        <span className="wordmark-mark" aria-hidden="true">r.</span>
        <span>Rêve Sucré<small>Créations pâtissières</small></span>
      </Link>
      <button
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        type="button"
      >
        <span />
        <span />
      </button>
      <nav aria-label="Navigation principale" className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
        <NavLink end onClick={closeMenu} to="/">Accueil</NavLink>
        <Link onClick={closeMenu} to="/#creations">Créations</Link>
        <Link onClick={closeMenu} to="/#demarche">Notre démarche</Link>
        <NavLink
          aria-current={location.pathname === '/contact' ? 'page' : undefined}
          className="nav-cta"
          onClick={closeMenu}
          to="/contact"
        >
          Parler de mon projet <span aria-hidden="true">↗</span>
        </NavLink>
      </nav>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link aria-label="Rêve Sucré, accueil" className="wordmark footer-mark" to="/">
        <span className="wordmark-mark" aria-hidden="true">r.</span>
        <span>Rêve Sucré<small>Créations pâtissières</small></span>
      </Link>
      <p>Des créations spectaculaires, aussi belles que délicieuses.</p>
      <div className="footer-links">
        <Link to="/confidentialite">Confidentialité</Link>
        <span>© {copyrightYear} Rêve Sucré</span>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span /> Pâtisserie créative · Lully, Fribourg</p>
            <h1>Un moment<br />qui <em>vous ressemble.</em></h1>
            <p className="hero-description">
              Des gâteaux imaginés autour de votre histoire, façonnés avec soin et
              pensés pour émerveiller autant que régaler.
            </p>
            <Link className="button button-dark" to="/contact">
              Imaginer mon gâteau <span aria-hidden="true">↗</span>
            </Link>
            <p className="hero-note">Chaque création commence par une conversation.</p>
          </div>
          <div aria-label="Illustration décorative d’un gâteau à étages" className="cake-art" role="img">
            <div className="cake-sun" />
            <div className="cake-sparkle sparkle-one">✳</div>
            <div className="cake-sparkle sparkle-two">✳</div>
            <div className="cake-topper">✧</div>
            <div className="cake-tier tier-top"><span className="tier-flower">✿</span><i /></div>
            <div className="cake-tier tier-middle"><span className="tier-flower">✿</span><i /><i /></div>
            <div className="cake-tier tier-bottom"><span className="tier-flower">✿</span><i /><i /><i /></div>
            <div className="cake-plate" />
            <span className="art-caption">Une pièce unique, créée pour vous</span>
          </div>
          <span aria-hidden="true" className="hero-index">01 — 03</span>
        </section>

        <section className="intro-section" id="creations">
          <div className="section-heading">
            <p className="eyebrow"><span /> Le beau, le bon, le vôtre</p>
            <h2>Pour les jours<br /><em>qui comptent.</em></h2>
          </div>
          <div className="intro-copy">
            <p>
              Mariage, célébration privée ou projet d’entreprise : chaque gâteau
              est une création sur mesure, conçue avec vous et réalisée en petite
              série pour porter une attention sincère aux détails.
            </p>
            <a className="text-link" href="#demarche">Découvrir notre démarche <span>↘</span></a>
          </div>
        </section>

        <section aria-label="Types de créations" className="creation-grid">
          <article className="creation-card creation-wedding">
            <span className="card-number">01</span>
            <span aria-hidden="true" className="card-illustration wedding-illustration">✿</span>
            <div><p className="eyebrow">Le grand jour</p><h3>Gâteaux de mariage</h3></div>
            <span aria-hidden="true" className="card-arrow">↗</span>
          </article>
          <article className="creation-card creation-event">
            <span className="card-number">02</span>
            <span aria-hidden="true" className="card-illustration event-illustration">✳</span>
            <div><p className="eyebrow">Vos beaux moments</p><h3>Fêtes & célébrations</h3></div>
            <span aria-hidden="true" className="card-arrow">↗</span>
          </article>
          <article className="creation-card creation-business">
            <span className="card-number">03</span>
            <span aria-hidden="true" className="card-illustration business-illustration">✧</span>
            <div><p className="eyebrow">Vos idées en grand</p><h3>Créations d’entreprise</h3></div>
            <span aria-hidden="true" className="card-arrow">↗</span>
          </article>
        </section>

        <section className="approach-section" id="demarche">
          <div className="approach-art">
            <span aria-hidden="true" className="approach-orbit orbit-one" />
            <span aria-hidden="true" className="approach-orbit orbit-two" />
            <span aria-hidden="true" className="approach-flower">✿</span>
            <p>La magie<br />est dans<br /><em>les détails.</em></p>
          </div>
          <div className="approach-copy">
            <p className="eyebrow"><span /> Une création à quatre mains</p>
            <h2>Vous racontez.<br /><em>Nous imaginons.</em></h2>
            <p>
              Une belle création naît d’une écoute attentive. Nous prenons le temps
              de comprendre votre occasion, vos envies et vos contraintes avant de
              parler de formes, de saveurs et de faisabilité.
            </p>
            <ol className="process-list">
              <li><span>01</span><div><strong>Vous nous écrivez</strong><small>Quelques détails sur votre événement et vos envies.</small></div></li>
              <li><span>02</span><div><strong>Nous échangeons</strong><small>Ensemble, nous explorons les possibilités du projet.</small></div></li>
              <li><span>03</span><div><strong>Nous donnons vie à l’idée</strong><small>Une proposition personnalisée, après étude de faisabilité.</small></div></li>
            </ol>
            <Link className="text-link" to="/contact">Parler de votre projet <span>↗</span></Link>
          </div>
        </section>

        <section className="portfolio-note">
          <div><p className="eyebrow"><span /> Galerie</p><h2>Des histoires<br /><em>à savourer.</em></h2></div>
          <div><p>Les créations seront bientôt réunies ici. En attendant, racontez-nous ce que vous imaginez.</p><Link className="button button-outline" to="/contact">Créer la vôtre <span aria-hidden="true">↗</span></Link></div>
          <div aria-hidden="true" className="portfolio-stamp">Rêve<br />Sucré<br /><span>✳</span></div>
        </section>

        <section className="closing-cta">
          <p className="eyebrow"><span /> Une date en tête ?</p>
          <h2>Commençons par<br /><em>en parler.</em></h2>
          <p>Chaque demande est étudiée avec attention. Un premier échange ne vaut pas confirmation de commande.</p>
          <Link className="button button-light" to="/contact">Présenter mon projet <span aria-hidden="true">↗</span></Link>
        </section>
      </main>
      <Footer />
    </>
  )
}

type FieldProps = {
  error?: string
  label: string
  name: keyof InquiryValues
  register: ReturnType<typeof useForm<InquiryValues>>['register']
  required?: boolean
  type?: string
}

function TextField({ error, label, name, register, required, type = 'text' }: FieldProps) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input aria-invalid={Boolean(error)} id={name} type={type} {...register(name)} />
      {error && <span className="field-error" role="alert">{error}</span>}
    </div>
  )
}

function InquiryPage() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [reference, setReference] = useState('')
  const {
    formState: { errors },
    handleSubmit,
    register,
    reset,
  } = useForm<InquiryValues>({
    defaultValues: initialValues,
    resolver: zodResolver(inquirySchema),
  })

  async function submitInquiry(values: InquiryValues) {
    setStatus('loading')
    try {
      const response = await fetch('/api/inquiries/', {
        body: JSON.stringify(values),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      })
      if (!response.ok) throw new Error('Inquiry could not be submitted')
      const result: { reference: string } = await response.json()
      setReference(result.reference)
      setStatus('success')
      reset(initialValues)
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <main className="contact-page">
        <div className="contact-intro">
          <p className="eyebrow"><span /> Votre projet, en quelques mots</p>
          <h1>Une idée à<br /><em>faire grandir ?</em></h1>
          <p>Parlez-nous de votre événement. Chaque demande est étudiée individuellement selon vos envies, le calendrier et la faisabilité.</p>
          <div className="contact-aside"><span>✳</span><p>Une demande ne constitue pas une confirmation de commande. Nous revenons vers vous après étude de votre projet.</p></div>
          <p className="contact-location">Basée à Lully, dans le canton de Fribourg<br />Zone desservie : environs de Fribourg et Suisse romande</p>
        </div>
        <div className="form-panel">
          {status === 'success' ? (
            <div aria-live="polite" className="form-success" role="status">
              <span className="success-icon">✓</span>
              <p className="eyebrow">Votre demande est bien arrivée</p>
              <h2>Merci, {reference}.</h2>
              <p>Nous étudierons votre projet avec attention et vous répondrons selon le mode de contact choisi. Cet accusé de réception ne confirme pas une commande.</p>
              <button className="text-link" onClick={() => setStatus('idle')} type="button">Envoyer une autre demande <span>↗</span></button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit(submitInquiry)}>
              <div className="form-heading"><span>01 — 03</span><h2>Parlons de votre projet</h2><p>Les champs marqués d’un astérisque sont obligatoires.</p></div>
              <div aria-hidden="true" className="honeypot"><label htmlFor="website">Site web</label><input autoComplete="off" id="website" tabIndex={-1} {...register('website')} /></div>
              <div className="form-row">
                <TextField error={errors.first_name?.message} label="Prénom" name="first_name" register={register} required />
                <TextField error={errors.last_name?.message} label="Nom" name="last_name" register={register} required />
              </div>
              <div className="form-row">
                <TextField error={errors.email?.message} label="E-mail" name="email" register={register} required type="email" />
                <TextField error={errors.phone?.message} label="Téléphone" name="phone" register={register} required type="tel" />
              </div>
              <TextField error={errors.company_name?.message} label="Entreprise (facultatif)" name="company_name" register={register} />
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="event_type">Type d’événement <span aria-hidden="true">*</span></label>
                  <select aria-invalid={Boolean(errors.event_type)} id="event_type" {...register('event_type')}>
                    {Object.entries(eventLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                  {errors.event_type && <span className="field-error" role="alert">{errors.event_type.message}</span>}
                </div>
                <TextField error={errors.event_date?.message} label="Date de l’événement" name="event_date" register={register} required type="date" />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="portions">Nombre de portions souhaité <span aria-hidden="true">*</span></label>
                  <input aria-invalid={Boolean(errors.portions)} id="portions" min="1" type="number" {...register('portions', { valueAsNumber: true })} />
                  {errors.portions && <span className="field-error" role="alert">Indiquez un nombre de portions valide.</span>}
                </div>
                <TextField error={errors.location?.message} label="Lieu de l’événement" name="location" register={register} required />
              </div>
              <div className="form-field">
                <label htmlFor="description">Votre projet <span aria-hidden="true">*</span></label>
                <textarea aria-invalid={Boolean(errors.description)} id="description" placeholder="L’occasion, l’ambiance, les saveurs ou les détails que vous imaginez…" rows={4} {...register('description')} />
                {errors.description && <span className="field-error" role="alert">{errors.description.message}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="budget">Budget envisagé <span aria-hidden="true">*</span></label>
                <input aria-invalid={Boolean(errors.budget)} id="budget" placeholder="Montant en CHF ou « à définir ensemble »" {...register('budget')} />
                {errors.budget && <span className="field-error" role="alert">{errors.budget.message}</span>}
              </div>
              <div className="form-field">
                <label htmlFor="delivery_notes">Livraison ou installation (facultatif)</label>
                <textarea id="delivery_notes" placeholder="Indiquez vos besoins éventuels…" rows={2} {...register('delivery_notes')} />
              </div>
              <fieldset className="contact-choice">
                <legend>Comment préférez-vous être contacté·e ? <span aria-hidden="true">*</span></legend>
                <label><input type="radio" value="email" {...register('preferred_contact')} /> Par e-mail</label>
                <label><input type="radio" value="phone" {...register('preferred_contact')} /> Par téléphone</label>
                {errors.preferred_contact && <span className="field-error" role="alert">{errors.preferred_contact.message}</span>}
              </fieldset>
              <label className="consent-row">
                <input aria-invalid={Boolean(errors.privacy_consent)} type="checkbox" {...register('privacy_consent')} />
                <span>J’accepte que les informations de ce formulaire soient utilisées pour traiter ma demande. <Link to="/confidentialite">En savoir plus</Link>. <strong>*</strong></span>
              </label>
              {errors.privacy_consent && <span className="field-error consent-error" role="alert">{errors.privacy_consent.message}</span>}
              {status === 'error' && <p className="form-error" role="alert">Votre demande n’a pas pu être envoyée. Vérifiez votre connexion et réessayez.</p>}
              <button className="button button-dark submit-button" disabled={status === 'loading'} type="submit">
                {status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'} <span aria-hidden="true">↗</span>
              </button>
              <p className="form-footnote">Vos informations sont utilisées uniquement pour donner suite à votre demande.</p>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}

function PrivacyPage() {
  return (
    <>
      <main className="legal-page">
        <p className="eyebrow"><span /> Vos données</p>
        <h1>Politique de<br /><em>confidentialité.</em></h1>
        <p>Les informations transmises via le formulaire sont utilisées uniquement pour examiner et traiter votre demande de projet. Elles ne sont pas utilisées à des fins publicitaires.</p>
        <p>Le responsable du traitement, les coordonnées de contact, la durée de conservation et les modalités d’exercice de vos droits doivent être complétés par l’entreprise avant la mise en ligne. Ces éléments nécessitent une vérification professionnelle au regard du droit suisse sur la protection des données.</p>
        <Link className="text-link" to="/contact">Retour au formulaire <span>↗</span></Link>
      </main>
      <Footer />
    </>
  )
}

function NotFoundPage() {
  return <main className="legal-page"><p className="eyebrow"><span /> Page introuvable</p><h1>Oh, cette page<br /><em>n’existe pas.</em></h1><Link className="text-link" to="/">Revenir à l’accueil <span>↗</span></Link></main>
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Aller au contenu</a>
      <Header />
      <div id="main">
        <Routes>
          <Route element={<HomePage />} path="/" />
          <Route element={<InquiryPage />} path="/contact" />
          <Route element={<PrivacyPage />} path="/confidentialite" />
          <Route element={<NotFoundPage />} path="*" />
        </Routes>
      </div>
    </>
  )
}
