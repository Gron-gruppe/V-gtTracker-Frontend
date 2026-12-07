app.component('LoginLogout', {
  emits: ['login-success', 'logout'],

  data() {
    return {
      showLoginModal: false,
      email: '',
      password: '',
      errorMessage: '',
      isLoggedIn: !!sessionStorage.getItem('jwtToken')
    };
  },

  template: /*html*/ `
    <button
      id="open-login-button"
      v-if="!isLoggedIn"
      class="vt-btn"
      @click="showLoginModal = true"
    >
      Log ind
    </button>

    <button
      id="logout-button"
      v-else
      class="vt-btn"
      @click="Logout"
    >
      Log ud
    </button>

    <div
      id="login-modal"
      v-if="showLoginModal"
      class="modal-backdrop-custom"
      @click.self="showLoginModal = false"
    >
      <div class="modal-box login-modal">
        <button
          type="button"
          class="close-button"
          @click="showLoginModal = false"
        >
          ×
        </button>

        <h2>Log ind</h2>

        <form @submit.prevent="login">
          <label for="login-email">E-mail</label>
          <input
            id="login-email"
            v-model="email"
            type="email"
            required
          >

          <label for="login-password">Adgangskode</label>
          <input
            id="login-password"
            v-model="password"
            type="password"
            required
          >

          <p v-if="errorMessage">{{ errorMessage }}</p>

          <button id="login-submit" class="login-submit" type="submit">
            Log ind
          </button>
        </form>
      </div>
    </div>
  `,

  methods: {
    login() {
      axios.post('https://weightapplication-eqbtc9cmajh8dsdt.swedencentral-01.azurewebsites.net/api/Auth/login', {
        email: this.email,
        password: this.password
      })
      .then(response => {
        console.log('Login-svar fra API:', response.data);

        const token = response.data.token;
        const email = response.data.email || this.email;

        // Bruger API'ets username, hvis det findes; ellers vises e-mailen.
        const username =
          response.data.username ||
          response.data.userName ||
          email;

        sessionStorage.setItem('jwtToken', token);
        sessionStorage.setItem('currentUsername', username);
        sessionStorage.setItem('currentEmail', email);

        this.$emit('login-success', username);

        this.showLoginModal = false;
        this.errorMessage = '';
        this.isLoggedIn = true;
        this.email = '';
        this.password = '';
      })
      .catch(error => {
        console.error('Login-fejl:', error);
        this.errorMessage = 'Ugyldig e-mail eller adgangskode.';
      });
    },

    Logout() {
      sessionStorage.removeItem('jwtToken');
      sessionStorage.removeItem('currentUsername');
      sessionStorage.removeItem('currentEmail');

      this.isLoggedIn = false;
      this.email = '';
      this.password = '';

      this.$emit('logout');
      this.$GoToPage('index.html');
    }
  }
});