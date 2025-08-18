import { useMemo, useState } from "react";
import { Alert, Button, Container, LinearProgress, Typography } from "@mui/material";
import { useAccountState } from "../../atoms/accountAtom";
import { useBroadcastStream } from "../../hooks/useBroadcastStream";
import Swal from "sweetalert2";
import CurLotWidget from "../AUC3010/CurLotWidget";
import StreamIcon from '@mui/icons-material/RunCircle';

/**
 * 競標出價
 */
export default function AUC1010_AppForm() {
  const account = useAccountState()
  const [liveSt, setLiveStatus] = useState<ILiveAuctionStatus>();
  const [f_starting, f_streaming] = useBroadcastStream(setLiveStatus);

  const f_disabled = useMemo(() => {
    return f_starting || !(liveSt?.isLocked ?? false)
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
        <StreamIcon color={f_streaming ? 'primary' : 'disabled'} />
      </Typography>
      {f_starting && <LinearProgress color='warning' />}

      <CurLotWidget lotNo={liveSt.curLotNo} />

      <Button onClick={handleBid} disabled={f_disabled} size='large' variant='contained' color='primary'>
        出價
      </Button>

      <pre>accountState:{JSON.stringify(account, null, '  ')}</pre>
      <pre>liveStatus:{JSON.stringify(liveSt, null, '  ')}</pre>
    </Container>
  )

  function handleBid() {
    Swal.fire('未實作！先要能開啟競標對象！');
  }
}
