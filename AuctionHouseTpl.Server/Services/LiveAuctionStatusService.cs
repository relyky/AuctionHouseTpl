using AuctionHouseTpl.Server.DTO;
using System.Collections.Immutable;
using Vista.DB.Schema;

namespace AuctionHouseTpl.Server.Services;

/// <summary>
/// 拍賣現在狀態資訊暫存庫。
/// 必需註冊成 singleton。
/// </summary>
public class LiveAuctionStatusService(ILogger<LiveAuctionStatusService> _logger)
{
  /// <summary>
  /// 資源：Rowversion 累進種子。
  /// </summary>
  static uint _rowversionCounter = 0;

  static int _bidOpenSnCounter = 0;

  /// <summary>
  /// 資源：鎖定物件。
  /// </summary>
  readonly object _lock = new();

  readonly LiveAuctionStatus _empty = new()
  {
    CurLotNo = string.Empty,
    CurBidPrice = 0,
    BidIncrement = 0,
    ThisBidOpenTime = null,
    ThisBidCloseTime = null,
    IsLocked = false,
  };

  /// <summary>
  /// 拍賣現在狀態資訊。
  /// </summary>
  LiveAuctionStatus? _status = null;

  /// <summary>
  /// 這一輪競價訊息。
  /// 來自競標人投出的出價。先記入資料庫再更新到這裡。
  /// </summary>
  List<BiddingEvent> biddingEventList = [];

  public LiveAuctionStatus LiveStatus => _status ?? _empty;

  /// <summary>
  /// 選取拍品以開始競價。
  /// </summary>
  public void SelectLotForBidding(string lotNo)
  {
    lock (_lock)
    {
      if (_status?.IsLocked ?? false) return;

      _status = new LiveAuctionStatus
      {
        CurLotNo = lotNo,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };
    }
  }

  /// <summary>
  /// 鎖住拍品才可開始競標。
  /// </summary>
  public string LockLotForBidding()
  {
    lock (_lock)
    {
      if (_status is null)
        return "非預期狀態不可執行！";

      // GO
      _status = _status with
      {
        IsLocked = true,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };

      return "SUCCESS";
    }
  }

  public string UnlockLot()
  {
    lock (_lock)
    {
      if (_status is null)
        return "非預期狀態不可執行！";

      // GO
      _status = _status with
      {
        IsLocked = false,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };

      return "SUCCESS";
    }
  }

  /// <summary>
  /// 設定出價增額/一刀增額。
  /// </summary>
  public string SetBidIncrement(decimal bidInc)
  {
    lock (_lock)
    {
      if (_status is null)
        return "非預期狀態不可執行！";

      // GO
      _status = _status with
      {
        BidIncrement = bidInc,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };

      return "SUCCESS";
    }
  }

  public string StartBidding()
  {
    lock (_lock)
    {
      if (_status is null)
        return "非預期狀態不可執行！";

      // GO
      _status = _status with
      {
        IsBidOpen = true, // 開啟競標。
        BidOpenSn = Interlocked.Increment(ref _bidOpenSnCounter), // 產生一個新的競標開啟序號。
        ThisBidOpenTime = DateTime.Now,
        ThisBidCloseTime = null,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };

      return "SUCCESS";
    }
  }

  public string StopBidding()
  {
    lock (_lock)
    {
      if (_status is null)
        return "非預期狀態不可執行！";

      // GO
      _status = _status with
      {
        IsBidOpen = false, // 開啟競標。
        ThisBidCloseTime = DateTime.Now,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };

      return "SUCCESS";
    }
  }

  public void PushBiddingEvent(BiddingEvent bidEvent)
  {
    lock (_lock)
    {
      biddingEventList.Add(bidEvent);
    }
  }

  public ImmutableList<BiddingEvent> PopBiddingEventBubble(int biddingSn)
  {
    lock (_lock)
    {
      return biddingEventList.Where(c => c.BiddingSn > biddingSn)
                      .OrderByDescending(be => be.BidTimestamp)
                      .ToImmutableList();
    }
  }

}

