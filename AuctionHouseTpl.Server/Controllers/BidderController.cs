using AuctionHouseTpl.Server.Data;
using AuctionHouseTpl.Server.Schema;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class BidderController(ILogger<BidderController> _logger, AuctionDbContext _dbctx)
    : ControllerBase
  {
    [HttpPost("[action]/{id}")]
    public ActionResult<Bidder> GetBidder(string id)
    {
      var biderA = _dbctx.Bidders.FromSqlRaw("SELECT * FROM Bidder WHERE BidderNum = @Id", new SqlParameter("@Id", id))
        .FirstOrDefault();
      var biderB = _dbctx.Bidders.FromSql($"SELECT * FROM Bidder WHERE BidderNum = {id}")
        .FirstOrDefault();

      var bidderC = _dbctx.Database
          .SqlQuery<Bidder>($"SELECT * FROM [Bidder] WHERE BidderNum = {id}")
          .FirstOrDefault();

      var bidder = _dbctx.Bidders.Find(id);
      if (bidder == null)
      {
        //※ 錯誤一律以 400 BadRequest 傳回錯誤訊息。
        return BadRequest("查無資料。");
      }
      return Ok(bidder);
    }
  }
}
