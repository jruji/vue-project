<template>
  <div>
    <div class="form-side">
      <h2 style="padding-top:20px;">Create Account</h2>
      <br>
      <!-- Email -->
      <form @submit.prevent="signUp"> <!-- this calls login method-->

        <div class="input-group">
          <label>Email</label>
          <input type="email" placeholder="Email" v-model="formData.umail" required />
        </div>

        <!-- Password -->
        <div class="input-group">
          <label>Password</label>
          <input type="password" placeholder="Password" v-model="formData.upw" required />
        </div>

        <!-- Confirm Password -->
        <div class="input-group">
          <input type="password" placeholder="Confirm Password" v-model="formData.confirmPassword" required />
        </div>

<br>

        <button class="login-button" type="submit">Sign Up</button>
      </form>
      <div>
        <p>Already have an account? <router-link to="/login">Log In</router-link></p>
      </div>

      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'signup',
  props: {
    umail: '',
    upw: '',
    uid: []
  },
  data() {
    return {
      formData: {
        umail: '',
        upw: '',
        confirmPassword: '',
      },
      errorMessage: '',
      uid: '',
      owner_atk: '',
    };
  },
  methods: {
    async signUp() {

      // Validate Password Match
      if (this.formData.upw !== this.formData.confirmPassword) {
        this.errorMessage = "Passwords do not match";
        return;
      }


      try {
        this.request = this.$url + '/mgmt/uid_show?umail=' + this.formData.umail + '&upw=' + this.formData.upw;
        const response1 = await axios.get(this.request);
        if (response1.status == '200') {
          const error = new Error("This email is already registered");
          error.code = "ERROR";
          throw error;
        }
        //signup create uid
        this.request = this.$url + '/mgmt/uid_create?umail=' + this.formData.umail + '&upw=' + this.formData.upw;
        const response = await axios.post(this.request);

        this.uid = response.data;
        console.log('uid submitted successfully:', this.uid);

        //owner atk
        this.request = this.$url + '/mgmt/owner_atk_create?uid=' + this.uid + '&upw=' + this.formData.upw;
        const response2 = await axios.post(this.request);

        this.owner_atk = response2.data;
        console.log('owner_atk submitted successfully:', this.owner_atk);



        this.$emit('LoggedIn');

        this.$router.replace('/deviceList');

      } catch (error) {
        console.error("Signup Error:", error);
        this.errorMessage = error.code + '\n' + error.message;
      }
    },
    onEnter: function () {
      this.signUp();
    }
  }
};
</script>