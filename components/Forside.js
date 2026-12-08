app.component('Forside', {
  emits: ['navigate'],
  props: ['isLoggedIn'],
    data() {
    return {
      username: sessionStorage.getItem('currentUsername') || ''
    };
  },
  methods: {
    openLogin() {
  document.getElementById('open-login-button')?.click();
},
  },
  template: /*html*/ `
  <main class="vt-home">
    <section class="vt-hero">
      <img class="vt-image" src="./images/forside.jpg" alt="Skål med friske grøntsager">
      <div class="vt-cta">
        <h1 class="vt-heading">Beregn dit måltid</h1>
        <button class="vt-btn" @click="$GoToPage('calculator.html')">Beregner</button>
      </div>
    </section>

    <section class="vt-info">
      <h4>Information om applikationen</h4>
      <p>Vælg en fødevare, læg den på vægten, og se kalorier og næringsindhold for dit måltid.</p>
    </section>

    <div class="vt-actions">
      <button v-if="!isLoggedIn" class="vt-btn vt-btn-large vt-btn-filled" @click="openLogin">Log ind</button>
      <button v-if="!isLoggedIn" class="vt-btn vt-btn-large" @click="$GoToPage('OpretProfil.html')">Opret bruger</button>
    </div>
  </main>
  `
})
