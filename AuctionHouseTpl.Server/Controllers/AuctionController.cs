using AuctionHouseTpl.Server.Data;
using AuctionHouseTpl.Server.DTO;
using AuctionHouseTpl.Server.Schema;
using AuctionHouseTpl.Server.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Controllers;

/// <summary>
/// 拍賣官Biz
/// </summary>
[Route("api/[controller]")]
[ApiController]
public class AuctionController(
  ILogger<BidderController> _logger,
  AuctionDbContext _dbctx,
  LiveAuctionStatusService _liveSvc
  ) : ControllerBase
{
  [HttpPost("[action]")]
  public ActionResult<IEnumerable<LotProfile>> QryLotProfileList()
  {
    var profileList = _dbctx.Database.SqlQuery<LotProfile>($"SELECT [LotNo],[LotTitle] FROM [Lot] WHERE [Status]='Checked' ");
    return Ok(profileList);
  }

  [HttpPost("[action]/{id}")]
  public ActionResult<Bidder> GetLot(string id)
  {
    var lot = _dbctx.Lots.Find(id);
    if (lot == null)
    {
      //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
      return BadRequest("查無資料。");
    }
    return Ok(lot);
  }

  [HttpPost("[action]/{id}")]
  public ActionResult SelectLotForBidding(string id)
  {
    _liveSvc.SelectLotForBidding(id);
    return Ok();
  }

  [HttpPost("[action]")]
  public ActionResult<string> LockLotForBidding()
  {
    string msg = _liveSvc.LockLotForBidding();

    //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
    if (msg != "SUCCESS") return BadRequest(msg);
    return Ok(msg);
  }

  [HttpPost("[action]")]
  public ActionResult<string> UnlockLot()
  {
    string msg = _liveSvc.UnlockLot();

    //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
    if (msg != "SUCCESS") return BadRequest(msg);
    return Ok(msg);
  }

  [HttpPost("[action]")]
  public ActionResult<string> SetBidIncrement([FromForm] decimal bidInc)
  {
    string msg = _liveSvc.SetBidIncrement(bidInc);

    //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
    if (msg != "SUCCESS") return BadRequest(msg);
    return Ok(msg);
  }

  [HttpPost("[action]")]
  public ActionResult<string> StartBidding()
  {
    string msg = _liveSvc.StartBidding();

    //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
    if (msg != "SUCCESS") return BadRequest(msg);
    return Ok(msg);
  }

  [HttpPost("[action]")]
  public ActionResult<string> StopBidding()
  {
    string msg = _liveSvc.StopBidding();

    //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
    if (msg != "SUCCESS") return BadRequest(msg);
    return Ok(msg);
  }

}
