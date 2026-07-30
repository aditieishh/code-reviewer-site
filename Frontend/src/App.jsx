import { useState, useEffect } from 'react'
import "prismjs/themes/prism-tomorrow.css"
//import Editor from "react-simple-code-editor"
import EditorModule from "react-simple-code-editor";
const Editor = EditorModule.default;
import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
import './App.css'
console.log(Editor)

function App() {
  console.log("API URL:", import.meta.env.VITE_API_URL);
  const [ count, setCount ] = useState(0)
  const [ code, setCode ] = useState(` function sum() {
  return 1 + 1
}`)

  const [ review, setReview ] = useState(``)
const [loading, setLoading] = useState(false);

  useEffect(() => {
    prism.highlightAll()
  }, [])

  async function reviewCode() {
  try {
    setLoading(true);

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}/ai/get-review`,
      {
        code: code,
      }
    );

    setReview(response.data);
  } catch (err) {
    console.error(err);
    setReview("Failed to review code. Please try again.");
  } finally {
    setLoading(false);
  }
}
  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
            onClick={reviewCode}
            className="review">Review</div>
        </div>
        <div className="right">
            {loading ? (
              <div className="loader">
                <div className="spinner"></div>
                <h2>🤖 Reviewing your code...</h2>
              </div>
              ) : (
          <Markdown rehypePlugins={[rehypeHighlight]}>
              {review}
          </Markdown>
           )}
        </div>
      </main>
    </>
  )
}



export default App