import { useCallback, useMemo } from "react";
import axios from "axios";
import Swal from "sweetalert2";

export default function AUC2010_Handler() {

  const qryBiddingEvent = useCallback(async (liveSt: ILiveAuctionStatus) => {
    const resp = await axios.post(`/api/Auction/QryBiddingEventList/${liveSt.bidOpenSn}`)
    if (resp.status !== 200) {
      Swal.fire('刷新出價清單失敗', resp.data, 'error');
      return [];
    }

    return resp.data as IBiddingEvent[];
  }, []);

  // 回傳 handlers
  return useMemo(() =>
    ({ qryBiddingEvent }),
    [qryBiddingEvent]
  );
}