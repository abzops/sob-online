import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiCheckCircle, FiChevronLeft, FiChevronRight, FiLock, FiMessageCircle, FiSend } from 'react-icons/fi'
import ScrollReveal from '../components/ScrollReveal'
import { submitParticipant } from '../lib/supabase'

const stressLevels = ['1 - Very Low', '2 - Low', '3 - Moderate', '4 - High', '5 - Very High']
const sessionTypes = ['Online', 'Offline', 'Both']
const meditationOptions = ['Never', 'Beginner', 'Intermediate', 'Advanced']

const initialFormData = {
  name: '',
  whatsapp: '',
  email: '',
  age: '',
  city: '',
  occupation: '',
  stress_level: '',
  reason: '',
  meditation_experience: '',
  preferred_session: '',
}

const steps = [
  {
    title: 'Your details',
    eyebrow: 'Step 01',
    description: 'Tell us who is joining so we can contact you with the right session information.',
  },
  {
    title: 'Your intention',
    eyebrow: 'Step 02',
    description: 'A quick nervous-system snapshot helps us guide you with more care.',
  },
  {
    title: 'Personalise',
    eyebrow: 'Step 03',
    description: 'Optional context that helps us make the experience feel more relevant for you.',
  },
]

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function ParticipantForm() {
  const [formData, setFormData] = useState(initialFormData)
  const [currentStep, setCurrentStep] = useState(0)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const completion = useMemo(() => ((currentStep + 1) / steps.length) * 100, [currentStep])

  const updateField = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
    setSubmitError('')
  }

  const handleChange = (event) => {
    updateField(event.target.name, event.target.value)
  }

  const validateStep = (stepIndex = currentStep) => {
    const nextErrors = {}

    if (stepIndex === 0) {
      if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
      if (!formData.whatsapp.trim()) nextErrors.whatsapp = 'Please enter a WhatsApp number.'
      if (!formData.email.trim()) nextErrors.email = 'Please enter your email.'
      else if (!isValidEmail(formData.email)) nextErrors.email = 'Please enter a valid email address.'
    }

    if (stepIndex === 1) {
      if (!formData.stress_level) nextErrors.stress_level = 'Please choose your current stress level.'
      if (!formData.preferred_session) nextErrors.preferred_session = 'Please choose a preferred session type.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const validateAll = () => {
    for (let index = 0; index < steps.length; index += 1) {
      if (!validateStep(index)) {
        setCurrentStep(index)
        return false
      }
    }
    return true
  }

  const goNext = () => {
    if (!validateStep()) return
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1))
  }

  const goBack = () => {
    setErrors({})
    setCurrentStep((step) => Math.max(step - 1, 0))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    if (!validateAll()) return

    setIsSubmitting(true)
    try {
      const result = await submitParticipant(formData)
      if (result.success) setIsSubmitted(true)
    } catch (err) {
      console.error('Submit error:', err)
      setSubmitError('Something went wrong while submitting. Please try again or message us on WhatsApp.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderFieldError = (name) => errors[name] ? <p className="form-error">{errors[name]}</p> : null

  const renderStep = () => {
    if (currentStep === 0) {
      return (
        <motion.div
          key="step-details"
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -22 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="form-grid"
        >
          <div className="form-group md:col-span-2">
            <label className="form-label" htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="Your full name"
              aria-invalid={Boolean(errors.name)}
            />
            {renderFieldError('name')}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="whatsapp">WhatsApp number</label>
            <input
              id="whatsapp"
              name="whatsapp"
              type="tel"
              autoComplete="tel"
              value={formData.whatsapp}
              onChange={handleChange}
              className="form-input"
              placeholder="+91 XXXXXXXXXX"
              aria-invalid={Boolean(errors.whatsapp)}
            />
            {renderFieldError('whatsapp')}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              className="form-input"
              placeholder="you@email.com"
              aria-invalid={Boolean(errors.email)}
            />
            {renderFieldError('email')}
          </div>
        </motion.div>
      )
    }

    if (currentStep === 1) {
      return (
        <motion.div
          key="step-intention"
          initial={{ opacity: 0, x: 22 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -22 }}
          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="grid gap-7"
        >
          <div className="form-group">
            <label className="form-label" htmlFor="stress_level">Current stress level</label>
            <div className="pill-row" role="radiogroup" aria-label="Current stress level">
              {stressLevels.map((level) => (
                <button
                  key={level}
                  type="button"
                  className="pill-choice"
                  data-active={formData.stress_level === level}
                  onClick={() => updateField('stress_level', level)}
                  role="radio"
                  aria-checked={formData.stress_level === level}
                >
                  {level}
                </button>
              ))}
            </div>
            {renderFieldError('stress_level')}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="preferred_session">Preferred session type</label>
            <div className="pill-row" role="radiogroup" aria-label="Preferred session type">
              {sessionTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  className="pill-choice"
                  data-active={formData.preferred_session === type}
                  onClick={() => updateField('preferred_session', type)}
                  role="radio"
                  aria-checked={formData.preferred_session === type}
                >
                  {type}
                </button>
              ))}
            </div>
            {renderFieldError('preferred_session')}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="reason">
              What brings you here?
              <span className="form-hint">Optional</span>
            </label>
            <textarea
              id="reason"
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              className="form-input"
              placeholder="Anxiety, burnout, emotional release, sleep, clarity..."
            />
          </div>
        </motion.div>
      )
    }

    return (
      <motion.div
        key="step-personalise"
        initial={{ opacity: 0, x: 22 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -22 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="grid gap-7"
      >
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="age">Age <span className="form-hint">Optional</span></label>
            <input
              id="age"
              name="age"
              type="number"
              min="10"
              max="100"
              value={formData.age}
              onChange={handleChange}
              className="form-input"
              placeholder="Your age"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="city">City <span className="form-hint">Optional</span></label>
            <input
              id="city"
              name="city"
              type="text"
              autoComplete="address-level2"
              value={formData.city}
              onChange={handleChange}
              className="form-input"
              placeholder="Your city"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="occupation">Occupation <span className="form-hint">Optional</span></label>
            <input
              id="occupation"
              name="occupation"
              type="text"
              value={formData.occupation}
              onChange={handleChange}
              className="form-input"
              placeholder="Student, founder, homemaker..."
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="meditation_experience">Meditation experience</label>
            <select
              id="meditation_experience"
              name="meditation_experience"
              value={formData.meditation_experience}
              onChange={handleChange}
              className="form-input"
            >
              <option value="">Select experience</option>
              {meditationOptions.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </div>
        </div>

        <div className="rounded-[22px] p-5" style={{ background: 'rgba(212,175,55,0.055)', border: '1px solid rgba(212,175,55,0.16)' }}>
          <div className="flex items-start gap-3">
            <FiLock size={19} style={{ color: 'var(--gold-light)', marginTop: 2 }} />
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Your information is kept confidential and used only to help us guide your breathwork experience.
            </p>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <section id="participant-form" className="section-shell section-padding-lg" style={{ background: 'var(--bg-primary)' }}>
      <div className="absolute left-[-22%] top-10 h-[620px] w-[620px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.075), transparent 66%)' }} aria-hidden="true" />

      <div className="container-premium relative z-10">
        <ScrollReveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="section-kicker mx-auto">Registration</span>
            <h2 className="section-title section-title-sm mx-auto">
              Begin your <span className="text-gold-gradient">healing journey.</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A smoother form, clearer steps, and a calmer path from interest to confirmation.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
          <ScrollReveal delay={0.12} direction="right">
            <aside className="grid gap-5">
              {steps.map((step, index) => (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => {
                    if (index <= currentStep || validateStep()) setCurrentStep(index)
                  }}
                  className="interactive-card rounded-[22px] p-5 text-left"
                  style={{
                    cursor: 'pointer',
                    background: index === currentStep ? 'rgba(212,175,55,0.08)' : 'rgba(255,255,255,0.035)',
                    border: index === currentStep ? '1px solid rgba(212,175,55,0.28)' : '1px solid rgba(255,255,255,0.065)',
                  }}
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: index < currentStep ? 'var(--gold)' : 'rgba(255,255,255,0.045)', color: index < currentStep ? '#080706' : 'var(--gold-light)', border: '1px solid rgba(212,175,55,0.2)' }}>
                      {index < currentStep ? <FiCheckCircle size={18} /> : `0${index + 1}`}
                    </span>
                    <span>
                      <span className="font-inter text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--gold)' }}>{step.eyebrow}</span>
                      <span className="font-cinzel mt-1 block text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{step.title}</span>
                      <span className="mt-2 block text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{step.description}</span>
                    </span>
                  </div>
                </button>
              ))}

              <div className="premium-card p-6">
                <FiMessageCircle size={24} style={{ color: 'var(--gold-light)' }} />
                <h3 className="font-cinzel mt-4 text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>After you submit</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  We review your details and send timing, format, preparation notes, and payment details through WhatsApp.
                </p>
              </div>
            </aside>
          </ScrollReveal>

          <ScrollReveal delay={0.2} direction="left">
            <div className="glass-strong overflow-hidden p-6 md:p-9">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full" style={{ background: 'rgba(212,175,55,0.10)', border: '1px solid rgba(212,175,55,0.28)', boxShadow: '0 0 70px rgba(212,175,55,0.18)' }}>
                    <FiCheckCircle size={42} style={{ color: 'var(--gold-light)' }} />
                  </div>
                  <h3 className="font-cinzel mt-8 text-3xl font-semibold" style={{ color: 'var(--gold-light)' }}>Your journey begins</h3>
                  <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Thank you for taking this step. We will reach out on WhatsApp with your session details soon.
                  </p>
                  <button type="button" className="btn-secondary mx-auto mt-8" onClick={() => {
                    setIsSubmitted(false)
                    setFormData(initialFormData)
                    setCurrentStep(0)
                  }}>
                    <span>Submit another response</span>
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="mb-8">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="font-inter text-[11px] font-bold uppercase tracking-[0.24em]" style={{ color: 'var(--gold)' }}>{steps[currentStep].eyebrow}</p>
                        <h3 className="font-cinzel mt-2 text-3xl font-semibold" style={{ color: 'var(--text-primary)' }}>{steps[currentStep].title}</h3>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{currentStep + 1} of {steps.length}</p>
                    </div>
                    <div className="mt-5 h-2 overflow-hidden rounded-full" style={{ background: 'rgba(255,255,255,0.065)' }}>
                      <motion.div
                        className="h-full rounded-full"
                        animate={{ width: `${completion}%` }}
                        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                        style={{ background: 'linear-gradient(90deg, var(--gold), var(--gold-light))' }}
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

                  {submitError && <p className="form-error mt-6">{submitError}</p>}

                  <div className="mt-9 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                    <button type="button" onClick={goBack} className="btn-secondary" disabled={currentStep === 0} style={{ opacity: currentStep === 0 ? 0.45 : 1 }}>
                      <FiChevronLeft size={17} />
                      <span>Back</span>
                    </button>

                    {currentStep < steps.length - 1 ? (
                      <button type="button" onClick={goNext} className="btn-primary">
                        <span>Continue</span>
                        <FiChevronRight size={17} />
                      </button>
                    ) : (
                      <button type="submit" className="btn-primary" disabled={isSubmitting} id="form-submit" style={{ opacity: isSubmitting ? 0.7 : 1 }}>
                        <span>{isSubmitting ? 'Submitting...' : 'Submit Registration'}</span>
                        <FiSend size={16} />
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
