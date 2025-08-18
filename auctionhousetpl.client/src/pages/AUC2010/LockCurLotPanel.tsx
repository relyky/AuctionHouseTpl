import { Button, Paper } from "@mui/material";
import axios from "axios";

export default function LockCurLotPanel(props: {
  liveSt?: ILiveAuctionStatus
}) {
  const { liveSt } = props

  if (!liveSt) {
    return;
  }

  return (
    <Paper sx={{ p: 2 }}>
      <Button onClick={handleLockCurLot} disabled={liveSt.isLocked}>鎖住拍品</Button>
    </Paper>
  );

  async function handleLockCurLot() {
    // 有選到拍品才送出去。
    await axios.post(`/api/Auction/LockLotForBidding/`)
  }
}
