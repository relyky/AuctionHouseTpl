using AuctionHouseTpl.Server.DTO;
using AuctionHouseTpl.Server.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Vista.DB.Schema;

namespace AuctionHouseTpl.Server.Controllers;

/// <summary>
/// 拍賣廣播Biz
/// 所有拍賣相關的廣播訊息都在這裡處理。
/// 所有訊息都必需來自 LiveAuctionStatusService。
/// </summary>
[Route("api/[controller]")]
[ApiController]
public class BroadcastController(
  ILogger<BroadcastController> _logger,
  LiveAuctionStatusService _liveSvc
  ) : ControllerBase
{

  /// <summary>
  /// 注意１：串流回應不要包裝成 Task。也不要用 ActionResult<T> 回應。
  /// 注意２：也需搭配 yield return 語法。
  /// 設定 ResponseCache 禁用快取（避免前端快取干擾串流）。
  /// </summary>
  [HttpPost("[action]")]
  [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
  public async IAsyncEnumerable<LiveAuctionStatus> RequestLiveAuctionStream()
  {
    uint lastRowversion = 0; // 上次回應版次

    while (!ControllerContext.HttpContext.RequestAborted.IsCancellationRequested)
    {
      // 狀態有變更時才回傳。
      if (_liveSvc.LiveStatus.Rowversion != lastRowversion)
      {
        yield return _liveSvc.LiveStatus; // 回傳目前狀態

        lastRowversion = _liveSvc.LiveStatus.Rowversion; // 更新版次
        _logger.LogTrace("RequestLiveAuctionStream yield return → {lastRowversion}", lastRowversion);
      }

      //# next round
      //await Task.Yield();
      //await Task.Delay(997); // 稍等一段時間以免系統過載
      await Task.Delay(97); // 稍等一段時間以免系統過載
    }

    yield break; // 正常結束串流
  }

  /// <summary>
  /// 注意１：串流回應不要包裝成 Task。也不要用 ActionResult<T> 回應。
  /// 注意２：也需搭配 yield return 語法。
  /// 設定 ResponseCache 禁用快取（避免前端快取干擾串流）。
  /// </summary>
  /// <param name="baseBiddingSn">上次回應序號</param>
  [HttpPost("[action]/{baseBiddingSn}")]
  [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
  public async IAsyncEnumerable<BiddingEvent> RequestBiddingEventStream(int baseBiddingSn)
  {
    while (!ControllerContext.HttpContext.RequestAborted.IsCancellationRequested)
    {
      foreach (var bidEvent in _liveSvc.PopBiddingEventBubble(baseBiddingSn))
      {
        yield return bidEvent; // 回傳目前狀態
        _logger.LogTrace("RequestBiddingEventStream yield return → {BidderNo}", bidEvent.BidderNo);

        if(bidEvent.BiddingSn > baseBiddingSn)
          baseBiddingSn = bidEvent.BiddingSn; // 更新版次
      }

      //# next round
      //await Task.Yield();
      //await Task.Delay(997); // 稍等一段時間以免系統過載
      await Task.Delay(97); // 稍等一段時間以免系統過載
    }

    yield break; // 正常結束串流
  }
}
