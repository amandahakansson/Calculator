import { useState } from 'react'
import { calculate } from './math'
import Display from './components/Display/Display.jsx'
import ButtonPanel from './components/ButtonPanel/ButtonPanel.jsx'
import './Index.css'

function App() {
  const [input, setInput] = useState('')
  const [firstNum, setFirstNum] = useState(null)
  const [operator, setOperator] = useState(null)
  const [expression, setExpression] = useState('')

  const handleClick = (label) => {
    if (!isNaN(label)) {
        
      setInput(prev => prev + label)

    } else if (label === '.') {
      if (!input.includes('.')) setInput(prev => prev + label)

    } else if (['+', '-', '*', '/'].includes(label)) {
      if (input === '') return
      setFirstNum(parseFloat(input))
      setOperator(label)
      setExpression(`${input} ${label}`)
      setInput('')

    } else if (label === '=') {
      if (firstNum === null || operator === null || input === '') return
      const result = calculate(firstNum, operator, parseFloat(input))
      setExpression(`${firstNum} ${operator} ${input} = ${result}`)
      setInput(String(result))
      setFirstNum(null)
      setOperator(null)

    } else if (label === 'C') {
      setInput('')
      setFirstNum(null)
      setOperator(null)
      setExpression('')

    } else if (label === '⌫') {
      setInput(prev => prev.slice(0, -1))
    }
  }

  return (
    <div className="Calculator">
      <Display value={input} expression={expression} />
      <ButtonPanel onButtonClick={handleClick} />
    </div>
  )
}

export default App
