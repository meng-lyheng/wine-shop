import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import ProductsView from '../views/ProductsView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import SearchView from '../views/SearchView.vue'
import FeaturedView from '../views/FeaturedView.vue'
import NewArrivalsView from '../views/NewArrivalsView.vue'
import ContactView from '../views/ContactView.vue'
import ProfileView from '../views/ProfileView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import RegisterView from '../views/RegisterView.vue'
import LoginView from '../views/LoginView.vue'
import FeedbackView from '../views/FeedbackView.vue'
import PaymentMethodView from '../views/PaymentMethodView.vue'
import DemoCheckoutView from '../views/DemoCheckoutView.vue'

const routes = [
  // Authentication pages intentionally use a standalone layout (no website navigation/footer).
  { path: '/login', name: 'login', component: LoginView, meta: { guestOnly: true } },
  { path: '/register', name: 'register', component: RegisterView, meta: { guestOnly: true } },
  { path: '/payment-method', name: 'payment-method', component: PaymentMethodView, meta: { requiresAuth: true } },
  { path: '/demo-checkout/:id', name: 'demo-checkout', component: DemoCheckoutView, meta: { requiresAuth: true, requiresDemoPayment: true } },
  {
    path: '/', component: MainLayout,
    children: [
      { path: '', name: 'home', component: HomeView },
      { path: 'about', name: 'about', component: AboutView },
      { path: 'products', name: 'products', component: ProductsView },
      { path: 'products/:id', name: 'product-detail', component: ProductDetailView },
      { path: 'categories', name: 'categories', component: CategoriesView },
      { path: 'search', name: 'search', component: SearchView },
      { path: 'featured', name: 'featured', component: FeaturedView },
      { path: 'new-arrivals', name: 'new-arrivals', component: NewArrivalsView },
      { path: 'contact', name: 'contact', component: ContactView },
      { path: 'profile', name: 'profile', component: ProfileView },
      { path: 'feedback', name: 'feedback', component: FeedbackView },
      { path: ':pathMatch(.*)*', name: 'not-found', component: NotFoundView },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(), routes,
  scrollBehavior() { return { top: 0, behavior: 'smooth' } },
})

router.beforeEach((to) => {
  const user = JSON.parse(localStorage.getItem('ws_current_user') || 'null')
  const payment = JSON.parse(localStorage.getItem('ws_demo_payment_method') || 'null')
  if (to.meta.guestOnly && user) return { name: 'home' }
  if (to.meta.requiresAuth && !user) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.requiresDemoPayment && !payment) {
    return { name: 'payment-method', query: { redirect: to.fullPath } }
  }
})

export default router
