Cypress.on('uncaught:exception', (err) => {
  if (
    err.message.includes('astra is not defined') ||
    err.message.includes('jetpackCarouselStrings is not defined') ||
    err.message.includes('$scope.imagesLoaded is not a function')
  ) {
    return false
  }
})