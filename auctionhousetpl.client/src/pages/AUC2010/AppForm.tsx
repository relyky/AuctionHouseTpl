import { useState } from "react";
import { Box, Container, Grid, LinearProgress, Paper, Stack, Typography } from "@mui/material";
import { useBroadcastStream } from "../../hooks/useBroadcastStream";
import PickCurLotPanel from "./PickCurLotPanel";
import LockCurLotPanel from "./LockCurLotPanel";
import CurLotPannel from "./CurLotPannel";
import DetermineValidBid from "./DetermineValidBid";
import CurLotBidWidget from "../AUC3010/CurLotBidWidget";
import Swal from "sweetalert2";
// icons
import StreamIcon from '@mui/icons-material/RunCircle';
import CurLotLastBidWidget from "./CurLotLastBidWidget";
import CommandPanel from "./CommandPanel";

/**
 * 拍賣面板
 * 畫面部局方法：
 *  1) 所以部件全部包裝成 panel。再下層是 widgets。 以 Grid layout 畫面。
 *  2) panel 用 atom 交換訊息。 widgets 不用 atom。
 */
export default function AUC2010_AppForm() {
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream(setLiveStatus);

  return (
    <Container component="main" maxWidth='xl' sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h4'>
        <span>AUC2010 拍賣面板</span>
        <StreamIcon color={f_streaming ? 'primary' : 'disabled'} titleAccess='拍品推送' />
      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <CommandPanel liveSt={liveSt} />

      <Grid container spacing={1} sx={{ mb: 1 }}>
        <Grid size={4} >
          <PickCurLotPanel liveSt={liveSt} />
        </Grid>
        <Grid size={8} >
          <LockCurLotPanel liveSt={liveSt} />
        </Grid>
      </Grid>

      <Box display='flex' gap={1}>
        <Stack gap={1}>
          <CurLotPannel liveSt={liveSt} />

          {/* 拍品最高出價 */}
          {liveSt && <CurLotLastBidWidget
            lotNo={liveSt.curLotNo}
            lastUpdDtm={liveSt.lastBiddingEventUpdDtm} />}

          {/* 拍品有效出價 */}
          {liveSt && <CurLotBidWidget
            lotNo={liveSt.curLotNo}
            lastUpdDtm={liveSt.lastBiddingEventUpdDtm} />}
          
        </Stack>
        <Stack gap={1}>
          {/* 現在出價金額 */}
          <Paper sx={{ p: 2 }}>
            <Typography variant='subtitle1' textAlign='center'>出價金額 + 出價增額</Typography>
            <Typography variant='h4' textAlign='center'>{liveSt?.curBidPrice}<small> + {liveSt?.bidIncrement}</small></Typography>
          </Paper>

          <DetermineValidBid liveSt={liveSt} />
        </Stack>
      </Box>

      <pre>liveStatus:{JSON.stringify(liveSt, null, '  ')}</pre>
    </Container>

  )
}
