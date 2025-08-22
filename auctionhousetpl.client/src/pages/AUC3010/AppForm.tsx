import { useEffect, useState } from "react";
import { Alert, Box, Container, Grid, LinearProgress, Typography } from "@mui/material";
import { toast } from "react-toastify";
import { useBiddingEventStream, useBiddingEventPump, useBroadcastStream } from "../../hooks/useBroadcastStream";
import CurLotWidget from "./CurLotWidget";
import StyledLockBadge from "./StyledLockBadge";
// icons
import BubbleIcon from '@mui/icons-material/Message';
import StreamIcon from '@mui/icons-material/RunCircle';
import CurLotBidWidget from "./CurLotBidWidget";

const emptyObject = {};

/**
 * 拍賣狀態總覽
 */
export default function AUC3010_AppForm() {
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream((v) => {
    setLiveStatus(v);
  });

  const [f_pumping, baseBiddingSn] = useBiddingEventPump((e: any) => {
    console.trace('useBiddingEventStream', e);
    toast.info(`${e.bidderNo}出價${e.bidPrice}元`);
  });

  //const [toggleBiddingEvent, f_starting2, f_streaming2] = useBiddingEventStream((e: any) => {
  //  console.log('useBiddingEventStream', e);
  //  toast.info(`${e.bidderNo}出價${e.bidPrice}元`);
  //}, emptyObject);
  //
  //useEffect(() => {
  //  setTimeout(() => {
  //    if (!f_starting2 && !f_starting2) {
  //      toggleBiddingEvent();
  //    }
  //  }, 1000);
  //}, [])

  if (!liveSt) {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      拍賣官未選取拍品。
    </Alert>
  }

  return (
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h3'>
        <span>拍賣狀態廣播</span>
        <StreamIcon color={f_streaming ? 'primary' : f_starting ? 'warning' : 'disabled'} titleAccess='拍品推送' />
        <BubbleIcon color={f_pumping ? 'primary' : 'disabled'} titleAccess='出價訊息' />

        <span>{baseBiddingSn}</span>

      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <Grid container>
        <Grid size={6}>
          <StyledLockBadge isLocked={liveSt.isLocked}>
            <CurLotWidget lotNo={liveSt.curLotNo} />
          </StyledLockBadge>
        </Grid>
        <Grid size={6}>
          <CurLotBidWidget lotNo={liveSt.curLotNo} lastUpdDtm={liveSt.lastBiddingEventUpdDtm}  />
        </Grid>
      </Grid>

      <Typography variant='h5' textAlign='center'>出價金額<small> + 出價增額</small></Typography>
      <Typography variant='h1' textAlign='center'>{liveSt.curBidPrice}<small> + {liveSt.bidIncrement}</small></Typography>

      {liveSt.isBidOpen && <Box typography='h2' textAlign='center' color='primary.main'>開始競標</Box>}

      <pre>info: {JSON.stringify(liveSt, null, 2)}</pre>
    </Container>
  )
}

