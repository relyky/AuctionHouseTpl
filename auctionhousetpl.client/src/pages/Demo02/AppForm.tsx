import { Container, Typography } from "@mui/material";
//import QrCodeScanWidget from "../../widgets/QrCodeScanWidget";
import QrCodeScan2Widget from "../../widgets/QrCodeScna2Widget";

export default function Demo02_AppForm() {


  return (
    <Container component="main" maxWidth='xs' sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h3'>Demo02 測試手機體驗</Typography>

      <QrCodeScan2Widget />

      {/*<QrCodeScanWidget
        qrCodeSuccessCallback={onNewScanResult}
      />*/}

      <pre>v6</pre>
    </Container>
  )
}