using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;

namespace AuctionHouseTpl.Server.Schema;

/// <summary>
/// 競標人註冊時聯絡資料
/// </summary>
[Table("Bidder")]
public partial class Bidder
{
  /// <summary>
  /// 競標人編號: 臨時編號
  /// </summary>
  [Key]
  [StringLength(4)]
  [Unicode(false)]
  public string BidderNum { get; set; } = null!;

  /// <summary>
  /// 競標人名稱
  /// </summary>
  [StringLength(50)]
  public string BidderName { get; set; } = null!;

  /// <summary>
  /// 手機號碼: 可用於簡易識別。
  /// </summary>
  [StringLength(20)]
  [Unicode(false)]
  public string PhoneNum { get; set; } = null!;

  /// <summary>
  /// 電子信箱: 可用於註冊時驗證與寄送競拍資訊。
  /// </summary>
  [StringLength(100)]
  public string EmailAddr { get; set; } = null!;

  /// <summary>
  /// 啟用:Y/N
  /// </summary>
  [StringLength(1)]
  [Unicode(false)]
  public string Enable { get; set; } = null!;

  //[NotMapped]
  [JsonIgnore]
  [InverseProperty("BidderNumNavigation")]
  public virtual ICollection<BiddingEvent> BiddingEvents { get; set; } = new List<BiddingEvent>();

  //[NotMapped]
  [JsonIgnore]
  [InverseProperty("WinnerNumNavigation")]
  public virtual ICollection<HammeredRecord> HammeredRecords { get; set; } = new List<HammeredRecord>();
}
