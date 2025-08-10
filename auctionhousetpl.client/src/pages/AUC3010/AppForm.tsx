import { useReducer, useState } from "react";
import { Alert, Container, LinearProgress, Paper, Typography } from "@mui/material";
import { toast } from "react-toastify";
import CurLotWidget from "./CurLotWidget";
import useBroadcastStream from "./useBroadcastStream";
import Swal from "sweetalert2";

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const [info, setInfo] = useState<ILiveAuctionStatus>();
  const [refreshCounter, tickRefreshCount] = useReducer((c) => c + 1, 0);
  const [f_starting, f_streaming] = useBroadcastStream((v) => {
    setInfo(v);
    tickRefreshCount();
  });

  if (!info) {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      拍賣官未選取拍品。
    </Alert>
  }

  return (
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h3'>AUC3010 拍賣狀態廣播 <small>({refreshCounter})</small></Typography>
      {f_starting && <LinearProgress color='warning' />}
      {f_streaming && <LinearProgress color='info' />}

      <CurLotWidget lotNum={info.curLotNnm} />

      <pre>info: {JSON.stringify(info, null, 2)}</pre>
    </Container>
  )
}

