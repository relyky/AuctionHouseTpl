import Swal from "sweetalert2";
import { useAtom } from 'jotai';
import { counterAtom } from '../../atoms/metaAtom';

export default function Home_AppForm() {
  const [count, setCount] = useAtom(counterAtom);

  return (
    <div>
      <h1>這是首頁</h1>
      <button onClick={() => Swal.fire('go')}>Call Swal</button>

      <h1>{count}</h1>
      <button onClick={handleClick}>Click</button>
    </div>
  )

  function handleClick() {
    setCount(prev => prev + 1)
  }
}
