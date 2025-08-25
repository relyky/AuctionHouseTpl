import { useCallback, useEffect, useMemo, useReducer } from "react";
import { Alert, List, ListItem, ListItemButton, ListItemText, Paper, Typography, Box, Collapse, Button } from "@mui/material";
import axios from "axios";
import useAxios from "axios-hooks";
import useFormHand from "./useFormHand";
// icons
import CheckIcon from '@mui/icons-material/Star';
import BlankIcon from '@mui/icons-material/StarBorder';

export default function CurLotValidBidWidget(props: {
  lotNo: string,
  lastUpdDtm?: string, // 上次變動時間。只是用來通知該刷新資料了
}) {
  const handler = useFormHand()
  const [f_debug, toggleDebug] = useReducer(f => !f, false);
  const [{ data: bid, loading, error }, refetch] = useAxios<IBiddingEvent>({
    url: `/api/Auction/GetLotLastValidBid/${props.lotNo}`,
    method: 'POST',
  });

  /** 最高出價格式化 */
  const formatBidPrice = useMemo(() => {
    if (!bid) return ''

    const formatted = new Intl.NumberFormat('zh-TW', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(bid.bidPrice); // "1,234,567.89"

    return formatted;
  }, [bid])

  const handleHammer = useCallback(async (act: 'sold' | 'unsold') => {
    if (!bid) return;
    await handler.hammerBiddingEvent(bid, act)
  }, [bid])

  useEffect(() => {
    refetch()
  }, [props.lastUpdDtm])

  if (!bid) {
    return <Alert sx={{ mx: 3, my: 6 }}>
      無資料。
    </Alert>
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Typography variant='subtitle1'>拍品最高出價</Typography>

      <Typography variant='h2' textAlign='center'>
        {formatBidPrice}
      </Typography>

      <Box display='flex' justifyContent='center' gap={1} >
        <Button size='large' variant='outlined' onClick={() => handleHammer('sold')}>落槌成交</Button>
        <Button size='large' variant='outlined' onClick={() => handleHammer('unsold')}>流標</Button>
      </Box>

      <Button size='small' onClick={toggleDebug}>for debug</Button>
      <Collapse in={f_debug}>
        <Typography variant='subtitle2' color='text.secondary'>lastUpdDtm: {props?.lastUpdDtm}</Typography>
        <pre>{JSON.stringify(bid, null, ' ')}</pre>
      </Collapse>
    </Paper>
  )
}
