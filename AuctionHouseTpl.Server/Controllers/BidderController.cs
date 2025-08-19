using AuctionHouseTpl.Server.Data;
using AuctionHouseTpl.Server.DTO;
using AuctionHouseTpl.Server.Schema;
using AuctionHouseTpl.Server.Services;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

namespace AuctionHouseTpl.Server.Controllers;

/// <summary>
/// 競標者Biz
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class BidderController(
  ILogger<BidderController> _logger,
  LiveAuctionStatusService _liveSvc,
  AuctionDbContext _dbctx
  ) : ControllerBase
{
  [HttpPost("[action]/{id}")]
  public ActionResult<Bidder> GetBidder(string id)
  {
    var bidder = _dbctx.Bidders.Find(id);
    if (bidder == null)
    {
      //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
      return BadRequest("查無資料。");
    }
    return Ok(bidder);
  }

  [HttpPost("[action]")]
  public ActionResult<LiveAuctionStatus> GetLiveAuctionStatus()
  {
    return _liveSvc.LiveStatus;
  }

  [HttpPost("[action]")]
  public ActionResult<string> SubmitBid(BidMsg bid)
  {
    return BadRequest($"{nameof(SubmitBid)}未實作。");
    return Ok("SUCCESS");
  }


}
