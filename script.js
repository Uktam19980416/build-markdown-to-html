const markInput = document.getElementById('markdown-input')
const htmlOutput = document.getElementById('html-output')
const preview = document.getElementById('preview')
const convertMarkdown = () => {
  let text = markInput.value
  text = text.replace(/^\s*### (.*)$/gm, '<h3>$1</h3>')
  text = text.replace(/^\s*## (.*)$/gm, '<h2>$1</h2>')
  text = text.replace(/^\s*# (.*)$/gm, '<h1>$1</h1>')
  text = text.replace(/^\s*> (.*)$/gm, '<blockquote>$1</blockquote>')
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  text = text.replace(/__(.*?)__/g, '<strong>$1</strong>')
  text = text.replace(/\*(.*?)\*/g, '<em>$1</em>')
  text = text.replace(/_(.*?)_/g, '<em>$1</em>')
  text = text.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2">')
  text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>')
  return text
}

markInput.addEventListener('input', () => {
  const htmlCode = convertMarkdown()
  htmlOutput.textContent = htmlCode
  preview.innerHTML = htmlCode
})
