const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/pages/IndexPage.vue') },
      { path: 'second', component: () => import('@/pages/SecondPage.vue') },
      { path: 'products', component: () => import('@/pages/ProductPage.vue') },
    ],
  },
  {
    path: '/signin',
    component: () => import('@/pages/SignInPage.vue'),
  },
  {
    path: '/signup',
    component: () => import('@/pages/SignUpPage.vue'),
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes
