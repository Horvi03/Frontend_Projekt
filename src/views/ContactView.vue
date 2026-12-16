<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const subject = ref('')
const message = ref('')
const submitted = ref(false)

function sendMessage() {
  submitted.value = true

  name.value = ''
  email.value = ''
  subject.value = ''
  message.value = ''

  setTimeout(() => {
    submitted.value = false
  }, 3000)
}
</script>

<template>
  <main>
    <div class="contact-heading">
      <h1>Kontaktujte nás</h1>
      <p>Máte otázku alebo potrebujete pomoc? Radi vám pomôžeme.</p>
    </div>

    <div class="contact-layout">
      <section class="contact-info">
        <h2>Kontaktné informácie</h2>
        <p>Sme tu pre vás, aby bolo predávanie a kupovanie automobilov jednoduchšie.</p>

        <div class="info-item">
          <span class="info-icon">✉</span>
          <div>
            <strong>E-mail</strong>
            <p>info@autobazar.sk</p>
          </div>
        </div>

        <div class="info-item">
          <span class="info-icon">☎</span>
          <div>
            <strong>Telefón</strong>
            <p>+421 900 123 456</p>
          </div>
        </div>

        <div class="info-item">
          <span class="info-icon">⌖</span>
          <div>
            <strong>Adresa</strong>
            <p>Nitra, Slovensko</p>
          </div>
        </div>
      </section>

      <section class="contact-form-section">
        <h2>Napíšte nám</h2>

        <form @submit.prevent="sendMessage">
          <label for="name">Meno</label>
          <input id="name" v-model="name" type="text" placeholder="Vaše meno" required />

          <label for="email">E-mail</label>
          <input id="email" v-model="email" type="email" placeholder="vas@email.sk" required />

          <label for="subject">Predmet</label>
          <input id="subject" v-model="subject" type="text" placeholder="Predmet správy" required />

          <label for="message">Správa</label>
          <textarea
            id="message"
            v-model="message"
            rows="5"
            placeholder="Napíšte nám svoju správu..."
            required
          ></textarea>

          <button type="submit" :disabled="submitted">
            {{ submitted ? 'Správa odoslaná' : 'Odoslať správu' }}
          </button>

          <p v-if="submitted" class="success-message">Ďakujeme za vašu správu!</p>
        </form>
      </section>
    </div>
  </main>
</template>

<style scoped>
.contact-heading {
  text-align: center;
  margin-bottom: 40px;
}

.contact-heading h1 {
  margin-bottom: 10px;
}

.contact-heading p {
  color: #6b7280;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 30px;
  max-width: 1000px;
  margin: 0 auto;
}

.contact-info,
.contact-form-section {
  background: #ffffff;
  padding: 30px;
  border-radius: 16px;
  border: 1px solid #e5e7eb;
  box-shadow: 0 4px 15px rgba(17, 17, 17, 0.05);
}

.contact-info h2,
.contact-form-section h2 {
  margin-top: 0;
  margin-bottom: 20px;
}

.contact-info > p {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 25px 0;
}

.info-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  background: #e5fbff;
  color: #111111;
  border-radius: 10px;
  font-size: 22px;
}

.info-item strong {
  color: #111111;
}

.info-item p {
  margin: 5px 0 0;
  color: #6b7280;
}

.contact-form-section label {
  display: block;
  margin-bottom: 7px;
}

.contact-form-section input,
.contact-form-section textarea {
  margin-bottom: 18px;
}

.contact-form-section textarea {
  resize: vertical;
}

.contact-form-section button {
  width: 100%;
  padding: 14px;
}

.success-message {
  color: #16803c;
  text-align: center;
  font-weight: bold;
  margin-top: 18px;
}

@media (max-width: 750px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}
</style>
