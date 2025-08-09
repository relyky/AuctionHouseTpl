import { useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import Swal from "sweetalert2";
import PickCurLotPanel from "./PickCurLotPanel";
import CurLotPannel from "./CurLotPannel";

/**
 * 拍賣面板
 * 畫面部局方法：
 *  1) 所以部件全部包裝成 panel。再下層是 widgets。 以 Grid layout 畫面。
 *  2) panel 用 atom 交換訊息。 widgets 不用 atom。
 */
export default function AUC2010_AppForm() {

  return (
    <Container component="main" maxWidth={false} sx={{ outline: 'dashed 1px red' }}>
      <Typography variant='h4'>AUC2010 拍賣面板</Typography>
      <Box color='warning.main'>*應該加入鎖住現在拍賣中拍品機制。</Box>
      <Box display='grid' gap={1}>
        <PickCurLotPanel />
        <CurLotPannel />
      </Box>
    </Container>

  )
}
