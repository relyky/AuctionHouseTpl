using AuctionHouseTpl.Server.DTO;
using AuctionHouseTpl.Server.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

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
        _logger.LogInformation("RequestLiveAuctionStream yield return at {Time:HH:mm:ss.fff}", DateTime.Now);
      }

      //# next round
      //await Task.Yield();
      await Task.Delay(103); // 稍等一段時間以免系統過載
      //await Task.Delay(1009); // 稍等一段時間以免系統過載
    }

    yield break; // 正常結束串流
  }
}
