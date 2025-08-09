import Swal from "sweetalert2";
import useBroadcastStream from "./useBroadcastStream";
import { toast } from "react-toastify";
import { LinearProgress, Paper, Typography } from "@mui/material";
import { useReducer, useState } from "react";

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const [info, setInfo] = useState<object>({});
  const [counter, tickCount] = useReducer((c) => c + 1, 0);
  const [f_starting, f_streaming] = useBroadcastStream((v) => {
    setInfo(v);
    tickCount();
  });

  return (
    <Paper sx={{p:2}}>
      <Typography variant='h3'>AUC3010 拍賣狀態廣播 <small>({counter})</small></Typography>
      {f_starting && <LinearProgress color='warning' />}
      {f_streaming && <LinearProgress color='info' />}

      <pre>info: {JSON.stringify(info, null, 2)}</pre>
    </Paper>
  )
}
