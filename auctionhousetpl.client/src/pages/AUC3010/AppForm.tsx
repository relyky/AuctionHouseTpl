import { useReducer, useState } from "react";
import { Alert, Box, Chip, Container, LinearProgress, Paper, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { useBroadcastStream, useBiddingEventStream } from "../../hooks/useBroadcastStream";
import CurLotWidget from "./CurLotWidget";
import StreamIcon from '@mui/icons-material/RunCircle';
import BubbleIcon from '@mui/icons-material/Message';

const emptyObject = {};

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const [info, setInfo] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream((v) => {
    setInfo(v);
  });

  const [f_starting2, f_streaming2] = useBiddingEventStream((e:any) => {
    console.log('useBiddingEventStream', e);
    toast.info(`${e.bidderNo}出價${e.bidPrice}元`);
  }, emptyObject);

  if (!info) {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      拍賣官未選取拍品。
    </Alert>
  }

  return (
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h3'>
        <span>AUC3010 拍賣狀態廣播</span>
        <StreamIcon color={f_streaming ? 'primary' : f_starting ? 'warning' : 'disabled'} titleAccess='拍品推送' />
        <BubbleIcon color={f_streaming2 ? 'primary' : f_starting2 ? 'warning' : 'disabled'} titleAccess='出價訊息' />
      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <CurLotWidget lotNo={info.curLotNo} />

      <Typography variant='h5' textAlign='center'>出價金額<small> + 出價增額</small></Typography>
      <Typography variant='h1' textAlign='center'>{info.curBidPrice}<small> + {info.bidIncrement}</small></Typography>
      
      {info.isLocked && <Box typography='h2' textAlign='center' color='primary.main'>拍品鎖住</Box>}
      {info.isBidOpen && <Box typography='h2' textAlign='center' color='primary.main'>開始競標</Box>}

      <pre>info: {JSON.stringify(info, null, 2)}</pre>
    </Container>
  )
}

