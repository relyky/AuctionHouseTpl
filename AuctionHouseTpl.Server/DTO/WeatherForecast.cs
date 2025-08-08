namespace AuctionHouseTpl.Server.DTO;

public record WeatherForecast
{
  public DateOnly Date { get; set; }

  public int TemperatureC { get; set; }

  public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);

  public string? Summary { get; set; }
}

public record LotProfile
{
  public required string LotNum { get; set; }
  public required string LotTitle { get; set; }
}