import { Button, Paper } from "@mui/material";
import axios from "axios";
import BidIncSetupWidget from "./BidIncSetupWidget";

export default function LockCurLotPanel(props: {
  liveSt?: ILiveAuctionStatus
}) {
  const { liveSt } = props

  if (!liveSt) {
    return;
  }

  return (
    <Paper sx={{ p: 2, display:'flex', flexWrap:'nowrap' }}>
      <Button onClick={handleLockCurLot} disabled={liveSt.isLocked}>鎖住拍品</Button>
      <Button onClick={handleUnlockCurLot} disabled={!liveSt.isLocked}>解鎖拍品</Button>

      <BidIncSetupWidget />

      <Button onClick={handleStartLotBidding} disabled={liveSt.isBidOpen}>開啟競價</Button>
      <Button onClick={handleStopLotBidding} disabled={!liveSt.isBidOpen}>停止競價</Button>
    </Paper>
  );

  async function handleLockCurLot() {
    // 有選到拍品才送出去。
    await axios.post(`/api/Auction/LockLotForBidding`)
  }

  async function handleUnlockCurLot() {
    // 解鎖後才可變更拍品。
    await axios.post(`/api/Auction/UnlockLot`)
  }

  async function handleStartLotBidding() {
    // 開始競價。
    await axios.post(`/api/Auction/StartBidding`, )
  }

  async function handleStopLotBidding() {
    // 停止競價。
    await axios.post(`/api/Auction/StopBidding`,)
  }
}
