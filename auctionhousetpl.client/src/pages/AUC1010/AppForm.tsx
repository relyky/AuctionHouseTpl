import { Alert, Button, Container, Typography } from "@mui/material";
import { useAccountState } from "../../atoms/accountAtom";
import Swal from "sweetalert2";

/**
 * 競標出價
 */
export default function AUC1010_AppForm() {
  const account = useAccountState()

  if (account.bidderNum === 'B000') {
    return <Alert severity='warning' sx={{ mx: 3, my: 6 }}>
      請先註冊。
    </Alert>
  }

  return (
    <Container component="main" maxWidth='xs' sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h4'>AUC1010 競標出價</Typography>

      <Button onClick={handleBid} size='large' variant='contained' color='primary'>
        出價
      </Button>

      <pre>accountState:{JSON.stringify(account, null, '  ')}</pre>
    </Container>
  )

  function handleBid() {
    Swal.fire('未實作！先要能開啟競標對象！');
  }
}
