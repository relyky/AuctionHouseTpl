using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Text.Json.Serialization;

namespace AuctionHouseTpl.Server.Schema;

/// <summary>
/// 拍賣品註冊
/// </summary>
[Table("Lot")]
public partial class Lot
{
  /// <summary>
  /// 拍品編號:L000
  /// </summary>
  [Key]
  [StringLength(4)]
  [Unicode(false)]
  public string LotNo { get; set; } = null!;

  [StringLength(50)]
  public string LotTitle { get; set; } = null!;

  /// <summary>
  /// 拍品描述
  /// </summary>
  [StringLength(500)]
  public string LotDesc { get; set; } = null!;

  /// <summary>
  /// 圖錄: url
  /// </summary>
  [StringLength(500)]
  public string Catalog { get; set; } = null!;

  /// <summary>
  /// 估價高值:(專家預估的拍品價格區間)
  /// </summary>
  [Column(TypeName = "decimal(18, 0)")]
  public decimal HighEstimate { get; set; }

  /// <summary>
  /// 估價低值:(專家預估的拍品價格區間)
  /// </summary>
  [Column(TypeName = "decimal(18, 0)")]
  public decimal LowEstimate { get; set; }

  /// <summary>
  /// 保留價
  /// </summary>
  [Column(TypeName = "decimal(18, 0)")]
  public decimal ReservePrice { get; set; }

  /// <summary>
  /// 起拍價
  /// </summary>
  [Column(TypeName = "decimal(18, 0)")]
  public decimal StartPrice { get; set; }

  /// <summary>
  /// 拍品狀態: Disable.停用; Drafting.編輯; Checked.確定;
  /// </summary>
  [StringLength(50)]
  [Unicode(false)]
  public string Status { get; set; } = null!;

  //[NotMapped]
  [JsonIgnore]
  [InverseProperty("LotNoNavigation")]
  public virtual ICollection<BiddingEvent> BiddingEvents { get; set; } = new List<BiddingEvent>();

  //[NotMapped]
  [JsonIgnore]
  [InverseProperty("LotNoNavigation")]
  public virtual HammeredRecord? HammeredRecord { get; set; }
}
