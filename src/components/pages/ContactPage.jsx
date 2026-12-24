import { useState } from 'react'
import { featuredEvent } from '../../data/events.js'
import { Callout } from '../ui/Callout.jsx'
import { Container } from '../ui/Container.jsx'
import { Icon } from '../ui/Icon.jsx'
import { PageIntro } from '../ui/PageIntro.jsx'
import { findPhoto } from '../../data/media.js'
import './ContactPage.css'

const introPhoto = findPhoto('fbn-community-photo-105.webp')

function ContactPage() {
  const [messageReady, setMessageReady] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const text = `Hello FBNI, my name is ${name}. My email is ${email}. ${message}`
    const whatsappUrl = `https://wa.me/2347033049333?text=${encodeURIComponent(text)}`
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setMessageReady(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <PageIntro
        eyebrow="We would love to hear from you"
        title={<>Let&apos;s start<br />a conversation.</>}
        copy="Enquire about FBNI programmes, the Super Star Camp or upcoming gatherings. Our team would be glad to hear from you."
        image={introPhoto?.src}
      />
      <section className="contact-content">
        <Container className="contact-layout">
          <div className="contact-details">
            <p className="section-eyebrow">Reach the FBNI team</p>
            <h2>Good things begin<br />with a conversation.</h2>
            <p>For event enquiries and general questions, call or message us directly.</p>
            <div className="contact-number-list">
              {featuredEvent.phoneNumbers.map((phone) => (
                <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} key={phone}>
                  <Icon name="phone" size={17} /> {phone}
                </a>
              ))}
            </div>
            <a className="contact-whatsapp" href="https://wa.me/2347033049333" target="_blank" rel="noreferrer">
              Open WhatsApp <Icon name="external" size={15} />
            </a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="How should we address you?" required />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            <label htmlFor="contact-message">How can we help?</label>
            <textarea id="contact-message" name="message" rows="5" placeholder="Write your message here..." required />
            <button className="button button-green" type="submit">Continue to WhatsApp <Icon name="external" size={15} /></button>
            {messageReady && <p className="contact-status" role="status">Your message is ready in WhatsApp. Review and send it there to reach FBNI.</p>}
            <p className="contact-disclaimer">Your message opens in WhatsApp so you can review it before sending.</p>
          </form>
        </Container>
      </section>
      <Callout />
    </>
  )
}

export default ContactPage
