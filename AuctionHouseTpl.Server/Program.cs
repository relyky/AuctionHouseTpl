using AuctionHouseTpl.Server.Services;

var builder = WebApplication.CreateBuilder(args);
IConfiguration config = builder.Configuration;

#region ”” Prefix system initialization -------------------------------------
////## 眔╰参嘿╰参膀セ把计
//string SystemId = config["SystemID"] ?? builder.Environment.ApplicationName;
//string LogFolder = config["LogFolder"] ?? "Log";

//“ ┪眔场戈畐硈絬舱篈
Vista.DB.DBHelper.Register(config);

#endregion

#region ”” Add services to the container. -----------------------------------

// Add services to the container.
builder.Services.AddSingleton<LiveAuctionStatusService>();

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

#endregion

var app = builder.Build();

#region ”” Configure the HTTP request pipeline. -----------------------------

app.UseDefaultFiles();
app.UseStaticFiles();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
  app.UseSwagger();
  app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

#endregion

app.Run();
