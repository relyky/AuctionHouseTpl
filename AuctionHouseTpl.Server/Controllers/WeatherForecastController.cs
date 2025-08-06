using Microsoft.AspNetCore.Mvc;

namespace AuctionHouseTpl.Server.Controllers
{
  [ApiController]
  [Route("api/[controller]")]
  public class WeatherForecastController(ILogger<WeatherForecastController> _logger)
    : ControllerBase
  {
    private static readonly string[] Summaries = [
        "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    ];

    [HttpPost("[action]")]
    public ActionResult<IEnumerable<WeatherForecast>> QryDataList()
    {
      _logger.LogInformation("QryDataList called at {Time}", DateTime.Now);

      ////家览代刚ア毖
      //if (DateTime.Now.Second % 2 == 0)
      //  return BadRequest("家览代刚ア毖");

      var dataList = Enumerable.Range(1, 5).Select(index => new WeatherForecast
      {
        Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
        TemperatureC = Random.Shared.Next(-20, 55),
        Summary = Summaries[Random.Shared.Next(Summaries.Length)]
      })
      .ToArray();

      return Ok(dataList);
    }
  }
}
