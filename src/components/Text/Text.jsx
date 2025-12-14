import { useContext } from "react"
import LanguageContext from "../../context/LanguageContext"
import style from './Text.module.css'

const langText = {
    ru: {
        text: 'Сейчас выбран русский язык'
        },
    en: {
        text: "English language was choosen"
    }
}

const TextParagraph = () => {
    const { language } = useContext(LanguageContext)
    
    return <p className={style.paragraph}>{ langText[language].text }</p>
}

export default TextParagraph