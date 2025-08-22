import { useState } from 'react';
import { Button, Paper, Toolbar, IconButton, Typography, Alert, List, ListItem, ListItemButton, ListItemText } from '@mui/material';
import useFormHand from './useFormHand';
import Swal from 'sweetalert2';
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
          <ListItem key={bid.biddingSn} disablePadding={true} secondaryAction={<BlankIcon /> } >
            <ListItemButton onClick={()=> Swal.fire('gogo')}>
              <ListItemText primary={`${bid.bidOpenSn}-${bid.biddingSn}-${bid.bidderNo}-${bid.bidPrice}`} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

    </Paper>
  )
}