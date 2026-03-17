import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'

gsap.registerPlugin(ScrollTrigger)


const App = () => {
  return (
    <main>
        <div>
            <h1 className='text-3xl font-bold bg-red-200'>Hello World123</h1>
        </div>
    </main>
  )
}

export default App