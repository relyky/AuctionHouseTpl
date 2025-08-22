import { useState } from 'react';
import { Alert, Button, List, ListItem, ListItemButton, ListItemText, Paper, Toolbar } from '@mui/material';
import { parseISO, format } from 'date-fns';
import useFormHand from './useFormHand';
// icons
import CheckIcon from '@mui/icons-material/Star';
import BlankIcon from '@mui/icons-material/StarBorder';

export default function DetermineValidBid(props: {
  liveSt?: ILiveAuctionStatus
}) {
  const { liveSt } = props;
  const [bidList, setBidList] = useState<IBiddingEvent[]>([])
  const handler = useFormHand()

  if (!liveSt) {
    return <Alert>
      無拍賣狀態，請先選擇拍品。
    </Alert>
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Toolbar variant="regular">
        <Button onClick={async () => {
          const bidList = await handler.qryBiddingEvent(liveSt)
          setBidList(bidList)
        }} color="primary">
          刷新出價清單
        </Button>
      </Toolbar>
      <List dense={false}>
        {bidList.map((bid) => (
          <ListItem key={bid.biddingSn} disablePadding={true} secondaryAction={bid.isValid == 'Y' ? <CheckIcon color='primary' /> : <BlankIcon /> } >
            <ListItemButton onClick={async () => {
              const info = await handler.toggleBiddingEventValid(bid.bidOpenSn, bid.biddingSn)
              if (!info) return;
              setBidList(bidList.map(b => b.biddingSn === info.biddingSn ? info : b))
            }}>
              <ListItemText
                primary={`${bid.bidderNo} 出價 ${bid.bidPrice} 元`}
                secondary={`${bid.bidTimestamp} : ${bid.bidOpenSn}-${bid.biddingSn}`}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

    </Paper>
  )
}