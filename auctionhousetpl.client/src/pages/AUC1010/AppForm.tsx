import StreamIcon from '@mui/icons-material/RunCircle';
import { Alert, Box, Button, Container, LinearProgress, Typography } from "@mui/material";
import { useMemo, useRef, useState } from "react";
import { useAccountState } from "../../atoms/accountAtom";
import { useBroadcastStream } from "../../hooks/useBroadcastStream";
import type { SnackbarWidgetHandle } from "../../widgets/SnackbarWidget";
import CurLotWidget from "../AUC3010/CurLotWidget";
import StyledLockBadge from '../AUC3010/StyledLockBadge';
import SnackbarWidget from "../../widgets/SnackbarWidget";
import axios from 'axios';
import Swal from 'sweetalert2';

/**
 * 競標出價
 */
export default function AUC1010_AppForm() {
  const snackbarRef = useRef<SnackbarWidgetHandle>(null);
  const account = useAccountState()
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream(setLiveStatus);

  const f_disabled = useMemo(() => {
    return f_starting || !(liveSt?.isBidOpen ?? false)
  }, [f_starting, liveSt]);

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

      <StyledLockBadge isLocked={liveSt.isLocked}>
        <CurLotWidget lotNo={liveSt.curLotNo} />
      </StyledLockBadge>

      <Typography variant='h5' textAlign='center'>出價金額<small> + 出價增額</small></Typography>
      <Typography variant='h1' textAlign='center'>{liveSt.curBidPrice}<small> + {liveSt.bidIncrement}</small></Typography>

      <Box sx={{ textAlign: 'center' }}>
        <Button size='large' variant='contained' color='primary'
          onClick={handleBid} disabled={f_disabled}>
          出價
        </Button>
      </Box>

      <pre>accountState:{JSON.stringify(account, null, '  ')}</pre>
      <pre>liveStatus:{JSON.stringify(liveSt, null, '  ')}</pre>

      <SnackbarWidget ref={snackbarRef} />
    </Container>
  )

  async function handleBid() {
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
      bidPrice: liveSt.curBidPrice + liveSt.bidIncrement,
      bidOpenSn: liveSt.bidOpenSn,
    }

    const response = await axios.post<string>(`/api/Bidder/SubmitBid`, bidMsg)
    //console.debug('registerAsync', response)
    if (response.status === 200 && response.data === 'SUCCESS') {
      snackbarRef.current?.ShowToast('已送出出價', 'success');
    } else {
      Swal.fire('出價失敗！', response.data, 'error');
    }
  }
}
