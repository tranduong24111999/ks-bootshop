(() => {
  const key = 'wes-display-currency'
  const selectors = document.querySelectorAll('.wes-country-selector:has([data-wes-display])')
  if (!selectors.length) return

  function display(currency) {
    document.documentElement.dataset.wesDisplay = currency
    for (const selector of selectors) {
      const label = selector.querySelector('[data-wes-currency-label]')
      label.textContent = currency === 'USD' ? 'USD $' : 'KRW ₩'
      const summary = selector.querySelector('summary')
      const country = selector.querySelector('.wes-country-selector__name').textContent.trim()
      const summaryLabel = country + ' ' + label.textContent
      summary.setAttribute('aria-label', summaryLabel)
      summary.title = summaryLabel
      for (const button of selector.querySelectorAll('[data-wes-display]')) {
        button.setAttribute('aria-pressed', String(button.dataset.wesDisplay === currency))
      }
      selector.querySelector('.wes-display-options').hidden = false
    }
  }

  let preference
  try { preference = localStorage.getItem(key) } catch {}
  display(preference === 'USD' ? 'USD' : 'KRW')
  for (const selector of selectors) {
    selector.addEventListener('click', event => {
      const button = event.target.closest('[data-wes-display]')
      if (!button) return
      display(button.dataset.wesDisplay)
      try { localStorage.setItem(key, button.dataset.wesDisplay) } catch {}
      selector.open = false
      selector.querySelector('summary').focus()
    })
  }
})()
