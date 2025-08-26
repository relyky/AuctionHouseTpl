import { useEffect, useState } from "react";
import { useLocation, useNavigate } from 'react-router';
import { Alert, Box, Button, Container, Grid, LinearProgress, Stack, Toolbar, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { useBiddingEventPump, useBroadcastStream } from "../../hooks/useBroadcastStream";
import CurLotWidget from "./CurLotWidget";
import StyledLockBadge from "./StyledLockBadge";
import CurLotHighestBidWidget from "./CurLotHighestBidWidget";
import CurLotBidWidget from "./CurLotBidWidget";
// icons
import BubbleIcon from '@mui/icons-material/Message';
import StreamIcon from '@mui/icons-material/RunCircle';

const emptyObject = {};

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const location = useLocation();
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
          <StyledLockBadge isLocked={liveSt.isLocked}>
            <CurLotWidget lotNo={liveSt.curLotNo} />
          </StyledLockBadge>
        </Stack>
        <Stack gap={1}>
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

