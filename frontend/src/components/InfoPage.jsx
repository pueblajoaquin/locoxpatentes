import { useEffect } from 'react'

import Faq from './Faq.jsx'
import HowToPlay from './HowToPlay.jsx'

// /info: "how to play" and the FAQ on one page. The browser can't scroll to the hash on its own
// because the view is rendered after the page loads, so do it once mounted.
export default function InfoPage () {
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <HowToPlay />
      <Faq />
    </>
  )
}
