import {useEffect, useState} from 'react'
import DraftEditor from "./components/DraftEditor"
import type {ChangeEvent} from "react";

import './App.css'
import {MESSAGE_DRAFT_KEY} from "./constants/storage";

function App() {

  const [textArea, setTextArea] = useState(() => {
    return localStorage.getItem(MESSAGE_DRAFT_KEY) || "";
  })

  useEffect(() => {
    if (textArea === "") {
      localStorage.removeItem(MESSAGE_DRAFT_KEY)
    } else {
    localStorage.setItem(MESSAGE_DRAFT_KEY, textArea)
    }
  },[textArea]);

  function handleTextChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTextArea(event.target.value);
  }

  function clearDraft() {
    setTextArea("");
  }




  return (

    <DraftEditor
        textArea={textArea}
        handleTextChange={handleTextChange}
        clearDraft={clearDraft}/>

  )

}


export default App
