import { useState } from "react";
import { useNavigate } from 'react-router';
import { Alert, Box, Button, Container, LinearProgress, Stack, Toolbar, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { useBiddingEventPump, useBroadcastStream } from "../../hooks/useBroadcastStream";
import CurLotBidWidget from "./CurLotBidWidget";
import CurLotHighestBidWidget from "./CurLotHighestBidWidget";
import CurLotPanel from "./CurLotPannel";
import CurLotHighestBidPanel from "./CurLotHighestBidPanel";
// icons
import BubbleIcon from '@mui/icons-material/Message';
import StreamIcon from '@mui/icons-material/RunCircle';

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const navigate = useNavigate();
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream((v) => {
    setLiveStatus(v);
  });

  const [f_pumping, baseBiddingSn, resetBaseState] = useBiddingEventPump((e: any) => {
    console.trace('useBiddingEventStream', e);
    toast.info(`${e.bidderNo}出價${e.bidPrice}元`);
  });

  if (!liveSt) {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      拍賣官未選取拍品。
    </Alert>
  }

  console.log('AUC3010_AppForm', { liveSt, f_starting, f_streaming, f_pumping, baseBiddingSn });
  return (
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Toolbar sx={{ gap: 2 }}>
        <Typography variant='h4'>拍賣現場狀態</Typography>
        <StreamIcon color={f_streaming ? 'primary' : f_starting ? 'warning' : 'disabled'} titleAccess='拍品推送' />
        <BubbleIcon color={f_pumping ? 'primary' : 'disabled'} titleAccess='出價訊息' />
        <Box flexGrow={1}></Box>
        <Button onClick={() => {
          resetBaseState()
          navigate(0) // reload current page.
          //window.location.reload(); // reload current page.
        }}>{baseBiddingSn}重設</Button>
      </Toolbar>

      {f_starting && <LinearProgress color='warning' />}

      <Box display='flex' gap={1}>
        <Stack gap={1}>
          <CurLotPanel liveSt={liveSt} />
        </Stack>
        <Stack gap={1}>
          <CurLotHighestBidPanel liveSt={liveSt} />

          <CurLotHighestBidWidget lotNo={liveSt.curLotNo} lastUpdDtm={liveSt.lastBiddingEventUpdDtm} />
          <CurLotBidWidget lotNo={liveSt.curLotNo} lastUpdDtm={liveSt.lastBiddingEventUpdDtm} />
        </Stack>
      </Box>

      <Typography variant='h5' textAlign='center'>出價金額<small> + 出價增額</small></Typography>
      <Typography variant='h1' textAlign='center'>{liveSt.curBidPrice}<small> + {liveSt.bidIncrement}</small></Typography>

      {liveSt.isBidOpen && <Box typography='h2' textAlign='center' color='primary.main'>開始競標</Box>}

      <pre>info: {JSON.stringify(liveSt, null, 2)}</pre>
    </Container>
  )
}

