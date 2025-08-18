using AuctionHouseTpl.Server.Schema;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore.Query.Internal;
using System.Security.Cryptography;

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

      _status = new LiveAuctionStatus { 
        CurLotNo = lotNo,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };
    }
  }

  /// <summary>
  /// 鎖住拍品才可開始競標。
  /// </summary>
  public void LockLotForBidding()
  {
    lock(_lock)
    {
      if (_status is null) return;
      _status = _status with 
      {
        IsLocked = true,
        Rowversion = Interlocked.Increment(ref _rowversionCounter) // 加入版次判斷有否異動。
      };
    }
  }
}

/// <summary>
/// 俱 DTO 特徵。 
/// </summary>
public record LiveAuctionStatus
{
  /// <summary>
  /// 內部控版次。用來判斷資料是否已更新。
  /// ※因為本身不不支援 rowversion，故需手動更新版次。
  /// </summary>
  public uint Rowversion { get; init; }

  /// <summary>
  /// 現在拍賣中的拍品編號
  /// </summary>
  public required string CurLotNo { get; init; }

  /// <summary>
  /// 現在拍賣金額
  /// </summary>
  public decimal CurBidPrice { get; init; }

  /// <summary>
  /// 出價增額/一刀金額
  /// </summary>
  public decimal BidIncrement { get; init; }

  /// <summary>
  /// 這輪出價開始時間:自動
  /// </summary>
  public DateTime? ThisBidOpenTime { get; init; } = null;

  /// <summary>
  /// 這輪出價關閉時間:自動
  /// </summary>
  public DateTime? ThisBidCloseTime { get; init; } = null;

  /// <summary>
  /// 已鎖住
  /// </summary>
  public Boolean IsLocked { get; init; } = false;
}
