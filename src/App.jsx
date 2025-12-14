import './App.css'

import LanguageSwitcher from "./components/LanguageSwitcher/LanguageSwitcher"
import TextParagraph from "./components/Text/Text"
import LanguageProvider from "./provider/LanguageProvider"

function App() {


  return (
    <>
      <LanguageProvider>
        <div className="container">
        <TextParagraph/>
          <LanguageSwitcher />
          </div>
    </LanguageProvider>
    </>
  )
}

export default App
