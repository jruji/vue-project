<script>
import { RouterLink, RouterView } from 'vue-router'
import Swal from 'sweetalert2';
export default {
  name: 'app',
  data() {
    return {
      isLoggedIn: false,
      umail: '',
      upw: '',
      uid: []

    };
  },
  methods: {

    logout() {
      Swal.fire({
        text: "Confirm to log out?",
        showCancelButton: true,
        confirmButtonText: 'Log Out',
        confirmButtonColor: "#73a0e9"
      }).then((result) => {
        if (result.isConfirmed) {
          this.isLoggedIn = false;
          console.log("logged out");
          this.umail = '';
          this.upw = '';
          this.uid = [];
          this.$router.replace('/');
          sessionStorage.setItem('isLoggedIn', false);
          sessionStorage.setItem('umail', '');
          sessionStorage.setItem('upw', '');
          sessionStorage.setItem('uid', []);
        }
      });



    },
    login({ mail, pw, id }) {
      this.isLoggedIn = true;
      console.log("logged in");
      this.umail = mail;
      this.upw = pw;
      this.uid = id;
      sessionStorage.setItem('isLoggedIn', true);
      sessionStorage.setItem('umail', this.umail);
      sessionStorage.setItem('upw', this.upw);
      sessionStorage.setItem('uid', JSON.stringify(this.uid));
    },

  },
  mounted() {
    this.isLoggedIn = (sessionStorage.getItem('isLoggedIn')) === 'true';
    this.umail = sessionStorage.getItem('umail') || '';
    this.upw = sessionStorage.getItem('upw') || '';
    if (sessionStorage.getItem('uid'))
      this.uid = JSON.parse(sessionStorage.getItem('uid')) || [];
  }
}
</script>

<template>
  <div class="column">
    <header>
      <nav>
        <div>
          <RouterLink to="/" class="nav-button">Home</RouterLink>
          <RouterLink to="/homeSendRequest" class="nav-button">Requests</RouterLink>
          <RouterLink to="/deviceList" class="nav-button">Devices</RouterLink>
          <RouterLink to="/tokenPage" class="nav-button" v-if="isLoggedIn == true">Token</RouterLink>
          <RouterLink to="/login" class="nav-button" v-if="isLoggedIn == false">Log In</RouterLink>
          <RouterLink to="/signup" class="nav-button" v-if="isLoggedIn == false">Sign Up</RouterLink>
          <button class="nav-button" style="height:34px; padding-top:8px; border:0px black solid;" v-else @click="logout">Log Out</button>



        </div>
      </nav>

    </header>
    <div style="padding: 20px; width:100%; position:-1;">
      <RouterView @LoggedIn="login" :umail="this.umail" :upw="this.upw" :uid="this.uid" />
    </div>
  </div>
</template>
