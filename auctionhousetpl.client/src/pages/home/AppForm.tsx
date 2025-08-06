import Swal from "sweetalert2";

export default function Home_AppForm() {
  return (
    <div>
      <h1>這是首頁</h1>
      <button onClick={()=>Swal.fire('go')}>Call Swal</button>
    </div>
  )
}
