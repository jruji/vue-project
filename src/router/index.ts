import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import logInView from '../views/LogInView.vue'
import signUpView from '../views/SignUpView.vue'
import forgetView from '../views/ForgetView.vue'

import mainView from '../views/MainView.vue'
import HomeSendRequest_ from '../components/HomeSendRequest.vue'
import TokenView from '../views/TokenView.vue'
import NewToken from '../views/NewToken.vue'
import AddDevice from '../views/AddDevice.vue'





const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    // {
    //   path: '/about',
    //   name: 'about',
    //   component: () => import('../views/AboutView.vue'),
    // },
      {
      path: '/signup',
      name: 'signup',
      component: signUpView,
    },
    {
      path: '/login',
      name: 'login',
      component: logInView,
    },
    {
      path: '/forgetPassword',
      name: 'forgetPassword',
      component: forgetView,
    },
    {
      path: '/deviceList',
      name: 'mainPage',
      component: mainView,
    },
    {
      path: '/homeSendRequest',
      name: 'homeSendRequest_',
      component: HomeSendRequest_,
    },
    {
      path: '/tokenPage',
      name: 'tokenPage',
      component: TokenView,
    },
    {
      path: '/newToken',
      name: 'newToken',
      component: NewToken,
    },
    {
      path: '/addDevice',
      name: 'addDevice',
      component: AddDevice,
    }
  ],
})

export default router
