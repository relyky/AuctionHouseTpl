import { useMemo, useRef, useState, useReducer } from "react";
import { Alert, Box, Button, Collapse, Container, LinearProgress, Typography, useEventCallback } from "@mui/material";
import { useAccountState } from "../../atoms/accountAtom";
import { useBroadcastStream } from "../../hooks/useBroadcastStream";
import type { SnackbarWidgetHandle } from "../../widgets/SnackbarWidget";
import SnackbarWidget from "../../widgets/SnackbarWidget";
import axios from 'axios';
import Swal from 'sweetalert2';
import CurLotPanel from '../AUC3010/CurLotPannel'
import BidPriceInputWidget from './BidPriceInputWidget';
// icons
import StreamIcon from '@mui/icons-material/RunCircle';

/**
 * 競標出價
 */
export default function AUC1010_AppForm() {
  const [f_debug, toggleDebug] = useReducer(f => !f, false);
  const snackbarRef = useRef<SnackbarWidgetHandle>(null);
  const account = useAccountState()
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream(setLiveStatus);

  const userBidPriceRef = useRef<number>(0)

  const f_disabled = useMemo(() => {
    return f_starting || !(liveSt?.isBidOpen ?? false)
  }, [f_starting, liveSt]);

  const handleBid = useEventCallback(async () => {
    if (!liveSt) {
      Swal.fire('無拍品資訊無法執行！');
      return
    }

    if (!account) {
      Swal.fire('無登入者資訊無法執行！');
      return
    }

    const bidMsg: IBidMsg = {
      lotNo: liveSt.curLotNo,
      bidderNo: account.bidderNo,
      bidPrice: userBidPriceRef.current, // liveSt.curBidPrice + liveSt.bidIncrement,
      bidOpenSn: liveSt.bidOpenSn,
    }

    const response = await axios.post<string>(`/api/Bidder/SubmitBid`, bidMsg)
    //console.debug('registerAsync', response)
    if (response.status === 200 && response.data === 'SUCCESS') {
      snackbarRef.current?.ShowToast('已送出出價', 'success');
    } else {
      Swal.fire('出價失敗！', response.data, 'error');
    }
  })

  // go render
  if (account.bidderNo === 'B000') {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      請先註冊。
    </Alert>
  }

  if (!liveSt) {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      拍賣官未選取拍品。
    </Alert>
  }

  return (
    <Container component="main" maxWidth='xs' sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h4'>
        <span>AUC1010 競標出價</span>
        <StreamIcon color={f_streaming ? 'primary' : 'disabled'} titleAccess='拍品推送' />
      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <CurLotPanel liveSt={liveSt} />

      <Typography variant='subtitle1' textAlign='center'>出價金額<small> + 一刀增額</small></Typography>
      <Typography variant='h5' textAlign='center'>{liveSt.curBidPrice}<small> + {liveSt.bidIncrement}</small></Typography>

      {liveSt && <BidPriceInputWidget liveSt={liveSt} disabled={f_disabled} onChange={(v) => userBidPriceRef.current = v} />}

      <Box sx={{ textAlign: 'center' }}>
        <Button size='large' variant='contained' color='primary'
          onClick={handleBid} disabled={f_disabled}>
          出價
        </Button>
      </Box>

      <Button size='small' onClick={toggleDebug}>for debug</Button>
      <Collapse in={f_debug}>
        <pre>accountState:{JSON.stringify(account, null, 2)}</pre>
        <pre>liveSt:{JSON.stringify(liveSt, null, 2)}</pre>
      </Collapse>

      <SnackbarWidget ref={snackbarRef} />
    </Container>
  )
}
