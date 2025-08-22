import { useCallback, useMemo } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function AUC2010_Handler() {

  const qryBiddingEvent = useCallback(async (liveSt: ILiveAuctionStatus) => {
    try {
      const resp = await axios.post(`/api/Auction/QryBiddingEventList/${liveSt.bidOpenSn}`)
      return resp.data as IBiddingEvent[];
    } catch (err) {
      console.error('qryBiddingEvent FAIL!', { err });
      Swal.fire('執行失敗', (err as Error).message, 'error');
      return [];
    }
  }, []);

  const toggleBiddingEventValid = useCallback(async (bidOpenSn: number, biddingSn: number) => {
    try {
      const resp = await axios.post(`/api/Auction/ToggleBiddingEventValid/${bidOpenSn}/${biddingSn}`)
      return resp.data as IBiddingEvent;
    } catch (err) {
      console.error('qryBiddingEvent FAIL!', { err });
      Swal.fire('執行失敗', (err as Error).message, 'error');
      return null;
    }
  }, []);

  // 回傳 handlers
  return useMemo(() =>
    ({ qryBiddingEvent, toggleBiddingEventValid }),
    [qryBiddingEvent, toggleBiddingEventValid]
  );
}