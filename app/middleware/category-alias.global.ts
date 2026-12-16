export default defineNuxtRouteMiddleware((to) => {
  if (to.path === '/categories/technology') {
    return navigateTo({ path: '/categories/tech-and-innovation', query: to.query, hash: to.hash }, { redirectCode: 301 })
  }
})
