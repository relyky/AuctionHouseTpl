import { useState } from "react";
import { Box, Container, Grid, LinearProgress, Paper, Typography } from "@mui/material";
import { useBroadcastStream } from "../../hooks/useBroadcastStream";
import Swal from "sweetalert2";
import PickCurLotPanel from "./PickCurLotPanel";
import LockCurLotPanel from "./LockCurLotPanel";
import CurLotPannel from "./CurLotPannel";
import StreamIcon from '@mui/icons-material/RunCircle';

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
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h4'>
        <span>AUC2010 拍賣面板</span>
        <StreamIcon color={f_streaming ? 'primary' : 'disabled'} titleAccess='拍品推送' />
      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <Box display='grid' sx={{ gridAutoFlow: 'column', gap: 1, gridTemplateRows: 'repeat(3, auto)' }}>
        <PickCurLotPanel liveSt={liveSt} />
        <CurLotPannel liveSt={liveSt} />
        <LockCurLotPanel liveSt={liveSt} />
        <Box>
          <h1>bidding events</h1>
        </Box>
      </Box>

      <pre>liveStatus:{JSON.stringify(liveSt, null, '  ')}</pre>
    </Container>

  )
}
